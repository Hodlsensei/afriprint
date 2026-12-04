import { Router } from "express";
import rateLimit from "express-rate-limit";
import { OrderStatus, Prisma } from "@prisma/client";
import { z } from "zod";
import { ah, HttpError, parsePage } from "../lib/http";
import { prisma } from "../lib/prisma";
import { optionalAuth, requireAuth } from "../middleware/auth";
import {
  createOrder,
  customerSchema,
  findOrderForContact,
  lineSchema,
  orderInclude,
  quoteOrder,
  serializeOrder,
  shippingSchema,
} from "../services/orders";
import { initializePayment, newReference } from "../services/payments";

export const ordersRouter = Router();
export const trackingRouter = Router();

const checkoutLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 60,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many orders from this address. Please try again later." },
});

const checkoutSchema = z.object({
  customer: customerSchema,
  shipping: shippingSchema,
  paymentProvider: z.enum(["PAYSTACK", "FLUTTERWAVE"]).default("PAYSTACK"),
  promoCode: z.string().trim().max(40).optional(),
  notes: z.string().trim().max(1000).optional(),
  items: z.array(lineSchema).min(1).max(50),
});

/** Cart / checkout totals and promo validation. Nothing is created. */
ordersRouter.post(
  "/quote",
  optionalAuth,
  ah(async (req, res) => {
    const body = z
      .object({
        items: z.array(lineSchema).min(1).max(50),
        // Optional: GIG Logistics prices by destination, so the cart (no address yet) shows shipping as pending.
        shipping: z
          .object({
            state: z.string().trim().min(2).max(60),
            city: z.string().trim().min(2).max(80),
            line1: z.string().trim().max(200).optional(),
            line2: z.string().trim().max(200).optional(),
          })
          .optional(),
        promoCode: z.string().trim().max(40).optional(),
      })
      .parse(req.body);
    const q = await quoteOrder({ ...body, userId: req.user?.id });
    res.json({
      lines: q.lines.map((l) => ({
        productId: l.productId,
        name: l.name,
        color: l.color,
        size: l.size,
        unitPrice: l.unitPrice,
        quantity: l.quantity,
        lineTotal: l.unitPrice * l.quantity,
      })),
      subtotal: q.subtotal,
      shippingFee: q.shippingFee,
      shippingPending: q.shippingPending,
      deliveryEta: q.deliveryEta,
      shippingSource: q.shippingSource,
      discount: q.discount,
      total: q.total,
      promoCode: q.promoCode,
    });
  }),
);

/**
 * Checkout. Guests can order; prices are always recomputed on the server.
 * Returns the order plus a payment link (Paystack / Flutterwave).
 */
ordersRouter.post(
  "/",
  checkoutLimiter,
  optionalAuth,
  ah(async (req, res) => {
    const body = checkoutSchema.parse(req.body);
    const order = await createOrder({ ...body, userId: req.user?.id });

    let payment: { authorizationUrl: string; reference: string } | null = null;
    let paymentError: string | undefined;
    try {
      const reference = newReference(order.orderNumber);
      payment = await initializePayment(body.paymentProvider, order, reference);
      await prisma.order.update({ where: { id: order.id }, data: { paymentReference: reference } });
    } catch (err) {
      // The order exists; the customer can retry payment from /payments/initialize.
      paymentError = err instanceof HttpError ? err.message : "Could not start payment";
    }

    res.status(201).json({ order: serializeOrder(order), payment, paymentError });
  }),
);

/** My orders (Account page). */
ordersRouter.get(
  "/",
  requireAuth,
  ah(async (req, res) => {
    const { page, limit, skip } = parsePage(req.query, 20, 100);
    const status = z.nativeEnum(OrderStatus).optional().parse(
      typeof req.query.status === "string" ? req.query.status.toUpperCase() : undefined,
    );
    const where: Prisma.OrderWhereInput = { userId: req.user!.id, ...(status ? { status } : {}) };
    const [total, rows] = await Promise.all([
      prisma.order.count({ where }),
      prisma.order.findMany({ where, include: orderInclude, orderBy: { createdAt: "desc" }, skip, take: limit }),
    ]);
    res.json({ data: rows.map(serializeOrder), pagination: { page, limit, total } });
  }),
);

ordersRouter.get(
  "/:orderNumber",
  requireAuth,
  ah(async (req, res) => {
    const order = await prisma.order.findFirst({
      where: { orderNumber: req.params.orderNumber.toUpperCase(), userId: req.user!.id },
      include: orderInclude,
    });
    if (!order) throw new HttpError(404, "Order not found");
    res.json({ order: serializeOrder(order) });
  }),
);

/* ------------------------------ guest tracking ----------------------------- */

const trackingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many lookups. Please try again later." },
});

/** POST (not GET) so the email/phone never lands in URLs or logs. */
trackingRouter.post(
  "/",
  trackingLimiter,
  ah(async (req, res) => {
    const body = z
      .object({ orderNumber: z.string().trim().min(5).max(40), contact: z.string().trim().min(5).max(254) })
      .parse(req.body);
    const order = await findOrderForContact(body.orderNumber, body.contact);
    // Same message for "no such order" and "wrong contact" to prevent enumeration.
    if (!order) throw new HttpError(404, "We couldn't find an order matching those details");
    res.json({ order: serializeOrder(order) });
  }),
);
