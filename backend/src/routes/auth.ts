import { Router } from "express";
import rateLimit from "express-rate-limit";
import { Partner, Role, User } from "@prisma/client";
import { z } from "zod";
import { primaryClientUrl } from "../config/env";
import { ah, HttpError } from "../lib/http";
import { prisma } from "../lib/prisma";
import { hashPassword, randomToken, sha256, signToken, verifyPassword } from "../lib/security";
import { requireAuth } from "../middleware/auth";
import { sendMail } from "../services/mail";

export const authRouter = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many attempts. Please try again later." },
});

const email = z.string().trim().toLowerCase().email().max(254);
const password = z.string().min(8, "Password must be at least 8 characters").max(128);

const userDto = (u: User & { partner: Partner | null }) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  phone: u.phone,
  role: u.role,
  partner: u.partner
    ? { id: u.partner.id, status: u.partner.status, tier: u.partner.tier, businessName: u.partner.businessName }
    : null,
});

authRouter.post(
  "/register",
  authLimiter,
  ah(async (req, res) => {
    const body = z
      .object({
        name: z.string().trim().min(2).max(100),
        email,
        password,
        phone: z.string().trim().max(30).optional(),
        accountType: z.enum(["individual", "partner"]).default("individual"),
        businessName: z.string().trim().max(150).optional(),
      })
      .parse(req.body);

    if (await prisma.user.findUnique({ where: { email: body.email } })) {
      throw new HttpError(409, "An account with this email already exists");
    }

    const isPartner = body.accountType === "partner";
    const user = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        passwordHash: await hashPassword(body.password),
        role: isPartner ? Role.PARTNER : Role.CUSTOMER,
        ...(isPartner
          ? { partner: { create: { businessName: body.businessName, webhookSecret: `whsec_${randomToken(24)}` } } }
          : {}),
      },
      include: { partner: true },
    });

    res.status(201).json({ token: signToken(user.id), user: userDto(user) });
  }),
);

authRouter.post(
  "/login",
  authLimiter,
  ah(async (req, res) => {
    const body = z.object({ email, password: z.string().min(1).max(128) }).parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: body.email }, include: { partner: true } });
    const ok = await verifyPassword(body.password, user?.passwordHash);
    if (!user || !ok) throw new HttpError(401, "Invalid email or password");
    res.json({ token: signToken(user.id), user: userDto(user) });
  }),
);

authRouter.get(
  "/me",
  requireAuth,
  ah(async (req, res) => {
    const user = await prisma.user.findUniqueOrThrow({ where: { id: req.user!.id }, include: { partner: true } });
    res.json({ user: userDto(user) });
  }),
);

authRouter.patch(
  "/me",
  requireAuth,
  ah(async (req, res) => {
    const body = z
      .object({
        name: z.string().trim().min(2).max(100).optional(),
        phone: z.string().trim().max(30).nullable().optional(),
      })
      .parse(req.body);
    const user = await prisma.user.update({
      where: { id: req.user!.id },
      data: body,
      include: { partner: true },
    });
    res.json({ user: userDto(user) });
  }),
);

authRouter.post(
  "/change-password",
  requireAuth,
  authLimiter,
  ah(async (req, res) => {
    const body = z.object({ currentPassword: z.string().min(1).max(128), newPassword: password }).parse(req.body);
    const user = await prisma.user.findUniqueOrThrow({ where: { id: req.user!.id } });
    if (!(await verifyPassword(body.currentPassword, user.passwordHash))) {
      throw new HttpError(400, "Current password is incorrect");
    }
    await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(body.newPassword) } });
    res.json({ ok: true });
  }),
);

authRouter.post(
  "/forgot-password",
  authLimiter,
  ah(async (req, res) => {
    const body = z.object({ email }).parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: body.email } });
    if (user) {
      const token = randomToken(32);
      await prisma.$transaction([
        prisma.passwordResetToken.deleteMany({ where: { userId: user.id } }),
        prisma.passwordResetToken.create({
          data: { userId: user.id, tokenHash: sha256(token), expiresAt: new Date(Date.now() + 60 * 60 * 1000) },
        }),
      ]);
      void sendMail({
        to: user.email,
        subject: "Reset your AfrPrint password",
        text: `Hi ${user.name},\n\nUse this link to reset your password (valid for 1 hour):\n${primaryClientUrl}/reset-password?token=${token}\n\nIf you didn't ask for this, you can ignore this email.`,
      });
    }
    // Same response whether or not the account exists.
    res.json({ ok: true });
  }),
);

authRouter.post(
  "/reset-password",
  authLimiter,
  ah(async (req, res) => {
    const body = z.object({ token: z.string().min(10).max(200), password }).parse(req.body);
    const record = await prisma.passwordResetToken.findUnique({ where: { tokenHash: sha256(body.token) } });
    if (!record || record.expiresAt < new Date()) throw new HttpError(400, "Reset link is invalid or has expired");
    await prisma.$transaction([
      prisma.user.update({ where: { id: record.userId }, data: { passwordHash: await hashPassword(body.password) } }),
      prisma.passwordResetToken.deleteMany({ where: { userId: record.userId } }),
    ]);
    res.json({ ok: true });
  }),
);
