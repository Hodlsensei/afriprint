import { PaymentProvider } from "@prisma/client";
import { env, primaryClientUrl } from "../config/env";
import { HttpError } from "../lib/http";
import { randomToken } from "../lib/security";

export interface InitResult {
  authorizationUrl: string;
  reference: string;
}

export interface VerifyResult {
  success: boolean;
  amount: number; // NGN (major units)
  currency: string;
}

interface PayableOrder {
  orderNumber: string;
  email: string;
  name: string;
  phone: string;
  total: number;
}

export const newReference = (orderNumber: string) => `${orderNumber}-${randomToken(4)}`;

async function gateway<T>(url: string, init: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, signal: AbortSignal.timeout(15000) });
  } catch (err) {
    console.error("Payment gateway unreachable:", (err as Error).message);
    throw new HttpError(502, "Payment provider is unavailable. Please try again.");
  }
  const json = (await res.json().catch(() => null)) as T | null;
  if (!res.ok || !json) {
    console.error("Payment gateway error", res.status, JSON.stringify(json));
    throw new HttpError(502, "Payment provider rejected the request.");
  }
  return json;
}

const redirectUrl = (orderNumber: string) =>
  `${primaryClientUrl}/order-confirmation?order=${encodeURIComponent(orderNumber)}`;

export async function initializePayment(
  provider: PaymentProvider,
  order: PayableOrder,
  reference: string,
): Promise<InitResult> {
  if (provider === "PAYSTACK") {
    if (!env.PAYSTACK_SECRET_KEY) throw new HttpError(503, "Paystack is not configured");
    const json = await gateway<{ data: { authorization_url: string } }>(
      `${env.PAYSTACK_BASE_URL}/transaction/initialize`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          email: order.email,
          amount: order.total * 100, // kobo
          currency: "NGN",
          reference,
          callback_url: redirectUrl(order.orderNumber),
          metadata: { orderNumber: order.orderNumber },
        }),
      },
    );
    return { authorizationUrl: json.data.authorization_url, reference };
  }

  if (!env.FLW_SECRET_KEY) throw new HttpError(503, "Flutterwave is not configured");
  const json = await gateway<{ data: { link: string } }>(`${env.FLW_BASE_URL}/payments`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.FLW_SECRET_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      tx_ref: reference,
      amount: order.total,
      currency: "NGN",
      redirect_url: redirectUrl(order.orderNumber),
      customer: { email: order.email, name: order.name, phonenumber: order.phone },
      customizations: { title: "AfrPrint", description: `Order ${order.orderNumber}` },
      meta: { orderNumber: order.orderNumber },
    }),
  });
  return { authorizationUrl: json.data.link, reference };
}

/** Always confirm with the gateway; never trust a redirect or webhook body on its own. */
export async function verifyPayment(provider: PaymentProvider, reference: string): Promise<VerifyResult> {
  if (provider === "PAYSTACK") {
    if (!env.PAYSTACK_SECRET_KEY) throw new HttpError(503, "Paystack is not configured");
    const json = await gateway<{ data: { status: string; amount: number; currency: string } }>(
      `${env.PAYSTACK_BASE_URL}/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}` } },
    );
    return {
      success: json.data.status === "success",
      amount: json.data.amount / 100,
      currency: json.data.currency,
    };
  }

  if (!env.FLW_SECRET_KEY) throw new HttpError(503, "Flutterwave is not configured");
  const json = await gateway<{ data: { status: string; amount: number; currency: string } }>(
    `${env.FLW_BASE_URL}/transactions/verify_by_reference?tx_ref=${encodeURIComponent(reference)}`,
    { headers: { Authorization: `Bearer ${env.FLW_SECRET_KEY}` } },
  );
  return {
    success: json.data.status === "successful",
    amount: json.data.amount,
    currency: json.data.currency,
  };
}
