import { Router } from "express";
import rateLimit from "express-rate-limit";
import { OrderStatus, PaymentStatus } from "@prisma/client";
import { z } from "zod";
import { env } from "../config/env";
import { ah, HttpError } from "../lib/http";
import { prisma } from "../lib/prisma";
import { hmac, safeEqual } from "../lib/security";
import { findOrderForContact, markOrderPaid, orderInclude, serializeOrder } from "../services/orders";
import { initializePayment, newReference, verifyPayment } from "../services/payments";

export const paymentsRouter = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});

/** Retry / switch gateway for an unpaid order. Guests prove ownership with email or phone. */
paymentsRouter.post(
  "/initialize",
  limiter,
  ah(async (req, res) => {
    const body = z
      .object({
        orderNumber: z.string().trim().min(5).max(40),
        contact: z.string().trim().min(5).max(254),
        provider: z.enum(["PAYSTACK", "FLUTTERWAVE"]).default("PAYSTACK"),
      })
      .parse(req.body);

    const order = await findOrderForContact(body.orderNumber, body.contact);
    if (!order) throw new HttpError(404, "Order not found");
    if (order.paymentStatus === PaymentStatus.PAID) throw new HttpError(409, "Order is already paid");
    if (order.status === OrderStatus.CANCELLED) throw new HttpError(409, "Order was cancelled");

    const reference = newReference(order.orderNumber);
    const payment = await initializePayment(body.provider, order, reference);
    await prisma.order.update({
      where: { id: order.id },
      data: { paymentReference: reference, paymentProvider: body.provider },
    });
    res.json({ payment });
  }),
);

/**
 * Called by the frontend after the gateway redirects back (?reference=... or ?tx_ref=...).
 * We re-check with the gateway, so a forged reference cannot mark anything paid.
 */
paymentsRouter.get(
  "/verify",
  limiter,
  ah(async (req, res) => {
    const reference = z.string().trim().min(5).max(120).parse(req.query.reference);
    const order = await prisma.order.findUnique({ where: { paymentReference: reference }, include: orderInclude });
    if (!order || !order.paymentProvider) throw new HttpError(404, "Payment not found");

    if (order.paymentStatus !== PaymentStatus.PAID) {
      const result = await verifyPayment(order.paymentProvider, reference);
      if (result.success && result.currency === "NGN" && result.amount >= order.total) {
        await markOrderPaid(order.id, reference);
      } else if (!result.success) {
        return res.json({ paid: false, order: serializeOrder(order) });
      } else {
        console.error(`Amount/currency mismatch for ${order.orderNumber}`, result, order.total);
        throw new HttpError(409, "Payment amount did not match the order total. Please contact support.");
      }
    }
    const fresh = await prisma.order.findUniqueOrThrow({ where: { id: order.id }, include: orderInclude });
    res.json({ paid: fresh.paymentStatus === PaymentStatus.PAID, order: serializeOrder(fresh) });
  }),
);

/* -------------------------------- webhooks -------------------------------- */
// These need the raw request body; app.ts stores it in req.rawBody.

async function settle(provider: "PAYSTACK" | "FLUTTERWAVE", reference: string) {
  const order = await prisma.order.findUnique({ where: { paymentReference: reference } });
  if (!order) return;
  const result = await verifyPayment(provider, reference);
  if (result.success && result.currency === "NGN" && result.amount >= order.total) {
    await markOrderPaid(order.id, reference);
  } else if (result.success) {
    console.error(`Webhook amount/currency mismatch for ${order.orderNumber}`, result, order.total);
  }
}

paymentsRouter.post(
  "/webhook/paystack",
  ah(async (req, res) => {
    if (!env.PAYSTACK_SECRET_KEY || !req.rawBody) return res.sendStatus(503);
    const signature = String(req.header("x-paystack-signature") ?? "");
    if (!safeEqual(signature, hmac("sha512", env.PAYSTACK_SECRET_KEY, req.rawBody))) return res.sendStatus(401);

    const event = req.body as { event?: string; data?: { reference?: string } };
    if (event.event === "charge.success" && event.data?.reference) {
      await settle("PAYSTACK", event.data.reference);
    }
    res.sendStatus(200);
  }),
);

paymentsRouter.post(
  "/webhook/flutterwave",
  ah(async (req, res) => {
    if (!env.FLW_SECRET_HASH) return res.sendStatus(503);
    if (!safeEqual(String(req.header("verif-hash") ?? ""), env.FLW_SECRET_HASH)) return res.sendStatus(401);

    const event = req.body as { event?: string; data?: { tx_ref?: string } };
    if (event.event === "charge.completed" && event.data?.tx_ref) {
      await settle("FLUTTERWAVE", event.data.tx_ref);
    }
    res.sendStatus(200);
  }),
);
