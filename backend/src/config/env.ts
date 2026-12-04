import "dotenv/config";
import { z } from "zod";

const bool = z
  .enum(["true", "false"])
  .default("false")
  .transform((v) => v === "true");

const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CLIENT_URL: z.string().default("http://localhost:8080"),
  PUBLIC_URL: z.string().default("http://localhost:4000"),
  TRUST_PROXY: bool,

  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),

  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  JWT_EXPIRES_IN: z.string().default("7d"),

  ADMIN_EMAIL: z.string().optional(),
  ADMIN_PASSWORD: z.string().optional(),

  // GIG Logistics (delivery). Leave GIGL_EMAIL / GIGL_PASSWORD empty until GIG gives you API access.
  GIGL_BASE_URL: z.string().default("https://thirdpartynode.theagilitysystems.com"),
  GIGL_EMAIL: z.string().optional(),
  GIGL_PASSWORD: z.string().optional(),
  // Where parcels are picked up from.
  PICKUP_NAME: z.string().default("AfrPrint"),
  PICKUP_PHONE: z.string().default(""),
  PICKUP_ADDRESS: z.string().default("Ibadan, Oyo State"),
  PICKUP_STATE: z.string().default("Oyo"),
  PICKUP_CITY: z.string().default("Ibadan"),
  // Backup delivery fees (NGN) used ONLY when GIG Logistics cannot be reached. Replace with GIG's real prices.
  FALLBACK_SHIPPING_IBADAN: z.coerce.number().int().nonnegative().default(1500),
  FALLBACK_SHIPPING_INTERSTATE: z.coerce.number().int().nonnegative().default(3500),

  PAYSTACK_SECRET_KEY: z.string().optional(),
  PAYSTACK_BASE_URL: z.string().default("https://api.paystack.co"),
  FLW_SECRET_KEY: z.string().optional(),
  FLW_SECRET_HASH: z.string().optional(),
  FLW_BASE_URL: z.string().default("https://api.flutterwave.com/v3"),

  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().default(587),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  MAIL_FROM: z.string().default("AfrPrint <no-reply@afrprint.com>"),
  CONTACT_INBOX: z.string().default("afrprint@gmail.com"),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  console.error("Invalid environment configuration:");
  for (const issue of parsed.error.issues) {
    console.error(`  - ${issue.path.join(".")}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = parsed.data;
export const clientOrigins = env.CLIENT_URL.split(",").map((s) => s.trim().replace(/\/$/, ""));
export const primaryClientUrl = clientOrigins[0];
