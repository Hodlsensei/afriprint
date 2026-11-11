import { NextFunction, Request, RequestHandler, Response } from "express";
import { Partner, PartnerStatus, Role } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { HttpError } from "../lib/http";
import { sha256, verifyToken } from "../lib/security";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: { id: string; role: Role };
      partner?: Partner;
      rawBody?: Buffer;
    }
  }
}

async function loadUser(req: Request) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return null;
  const payload = verifyToken(header.slice(7));
  if (!payload) return null;
  return prisma.user.findUnique({ where: { id: payload.sub }, select: { id: true, role: true } });
}

export const optionalAuth: RequestHandler = async (req, _res, next) => {
  try {
    const user = await loadUser(req);
    if (user) req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

export const requireAuth: RequestHandler = async (req, _res, next) => {
  try {
    const user = await loadUser(req);
    if (!user) throw new HttpError(401, "Authentication required");
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

export const requireRole = (...roles: Role[]): RequestHandler[] => [
  requireAuth,
  (req: Request, _res: Response, next: NextFunction) =>
    roles.includes(req.user!.role) ? next() : next(new HttpError(403, "You do not have access to this resource")),
];

/** Logged-in partner user. Loads req.partner (any approval status). */
export const requirePartner: RequestHandler[] = [
  ...requireRole(Role.PARTNER),
  async (req, _res, next) => {
    try {
      const partner = await prisma.partner.findUnique({ where: { userId: req.user!.id } });
      if (!partner) throw new HttpError(403, "No partner profile found");
      req.partner = partner;
      next();
    } catch (err) {
      next(err);
    }
  },
];

/** Public partner API: X-API-Key header. */
export const requireApiKey: RequestHandler = async (req, _res, next) => {
  try {
    const raw = req.header("x-api-key");
    if (!raw) throw new HttpError(401, "Missing X-API-Key header");
    const key = await prisma.apiKey.findUnique({
      where: { keyHash: sha256(raw) },
      include: { partner: true },
    });
    if (!key || key.revokedAt) throw new HttpError(401, "Invalid API key");
    if (key.partner.status !== PartnerStatus.APPROVED) throw new HttpError(403, "Partner account is not approved");
    req.partner = key.partner;
    prisma.apiKey.update({ where: { id: key.id }, data: { lastUsedAt: new Date() } }).catch(() => {});
    next();
  } catch (err) {
    next(err);
  }
};
