import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const hashPassword = (password: string) => bcrypt.hash(password, 12);

// Used to keep login timing similar when the email does not exist.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);
export const verifyPassword = (password: string, hash?: string | null) =>
  bcrypt.compare(password, hash ?? DUMMY_HASH).then((ok) => ok && !!hash);

export const signToken = (userId: string) =>
  jwt.sign({ sub: userId }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });

export const verifyToken = (token: string): { sub: string } | null => {
  try {
    const payload = jwt.verify(token, env.JWT_SECRET);
    if (typeof payload === "object" && typeof payload.sub === "string") return { sub: payload.sub };
    return null;
  } catch {
    return null;
  }
};

export const sha256 = (value: string) => crypto.createHash("sha256").update(value).digest("hex");
export const randomToken = (bytes = 32) => crypto.randomBytes(bytes).toString("hex");

export const safeEqual = (a: string, b: string) => {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
};

export const hmac = (algo: "sha256" | "sha512", secret: string, data: Buffer | string) =>
  crypto.createHmac(algo, secret).update(data).digest("hex");
