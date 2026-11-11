import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { env } from "../config/env";
import { ah } from "../lib/http";
import { prisma } from "../lib/prisma";
import { sendMail } from "../services/mail";

export const contactRouter = Router();
export const newsletterRouter = Router();

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many submissions. Please try again later." },
});

contactRouter.post(
  "/",
  limiter,
  ah(async (req, res) => {
    const body = z
      .object({
        name: z.string().trim().min(2).max(100),
        email: z.string().trim().toLowerCase().email().max(254),
        subject: z.string().trim().min(2).max(200),
        message: z.string().trim().min(5).max(5000),
      })
      .parse(req.body);

    await prisma.contactMessage.create({ data: body });
    void sendMail({
      to: env.CONTACT_INBOX,
      replyTo: body.email,
      subject: `[AfrPrint contact] ${body.subject.replace(/[\r\n]+/g, " ")}`,
      text: `From: ${body.name} <${body.email}>\n\n${body.message}`,
    });
    res.status(201).json({ ok: true });
  }),
);

newsletterRouter.post(
  "/",
  limiter,
  ah(async (req, res) => {
    const body = z.object({ email: z.string().trim().toLowerCase().email().max(254) }).parse(req.body);
    await prisma.subscriber.upsert({ where: { email: body.email }, update: {}, create: { email: body.email } });
    res.status(201).json({ ok: true });
  }),
);
