/**
 * AfrPrint API client.
 * In dev, Vite proxies /api and /uploads to the backend (see vite.config.ts), so BASE stays empty.
 * In production set VITE_API_URL=https://your-api-domain (no trailing slash).
 */
const BASE = ((import.meta.env.VITE_API_URL as string | undefined) ?? "").replace(/\/$/, "");
const TOKEN_KEY = "afrprint_token";

export const getToken = (): string | null => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setToken = (token: string | null) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable (private mode) */
  }
};

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: unknown,
  ) {
    super(message);
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const headers: Record<string, string> = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload: BodyInit | undefined;
  if (body instanceof FormData) {
    payload = body; // browser sets the multipart boundary
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  const res = await fetch(`${BASE}${path}`, { method, headers, body: payload });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && token) setToken(null); // expired / revoked token
    throw new ApiError(res.status, data?.error ?? `Request failed (${res.status})`, data?.details);
  }
  return data as T;
}

const get = <T>(path: string) => request<T>("GET", path);
const post = <T>(path: string, body?: unknown) => request<T>("POST", path, body ?? {});
const put = <T>(path: string, body?: unknown) => request<T>("PUT", path, body ?? {});
const patch = <T>(path: string, body?: unknown) => request<T>("PATCH", path, body ?? {});
const del = <T>(path: string) => request<T>("DELETE", path);

/* --------------------------------- types --------------------------------- */

export type Role = "CUSTOMER" | "PARTNER" | "ADMIN";
export type OrderStatus = "PENDING_PAYMENT" | "RECEIVED" | "PRINTING" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  partner: { id: string; status: string; tier: string; businessName: string | null } | null;
}

export interface Variant {
  id: string;
  sku: string;
  color: string;
  colorHex: string | null;
  size: string;
  inStock: boolean;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  spec: string;
  description: string | null;
  price: number; // NGN
  customizationFee: number;
  image: string;
  printAreas: string[];
  /** AVAILABLE can be bought; COMING_SOON and OUT_OF_STOCK are shown but not purchasable. */
  status: "AVAILABLE" | "COMING_SOON" | "OUT_OF_STOCK";
  variants: Variant[];
}

export interface OrderItem {
  id: string;
  productId: number | null;
  name: string;
  color: string;
  size: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  designId: string | null;
  designUrl: string | null;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: "UNPAID" | "PAID" | "FAILED" | "REFUNDED" | "INVOICED";
  paymentProvider: "PAYSTACK" | "FLUTTERWAVE" | null;
  /** e.g. "Same day (Ibadan)" or "1-3 working days" */
  deliveryEta: string | null;
  customer: { name: string; email: string; phone: string };
  shipping: { line1: string; line2: string | null; state: string; city: string };
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  trackingNumber: string | null;
  estimatedDelivery: string | null;
  createdAt: string;
  timeline: { status: OrderStatus; note: string | null; at: string }[];
}

export interface CheckoutLine {
  /** product id (number) or slug */
  product: number | string;
  color?: string;
  size?: string;
  variant?: string; // variant id or SKU
  quantity: number;
  designId?: string;
  designUrl?: string;
}

export interface CheckoutPayload {
  customer: { name: string; email: string; phone: string };
  shipping: { line1: string; line2?: string; state: string; city: string };
  paymentProvider: "PAYSTACK" | "FLUTTERWAVE";
  promoCode?: string;
  items: CheckoutLine[];
}

/* ---------------------------------- auth --------------------------------- */

export const auth = {
  async register(p: {
    name: string;
    email: string;
    password: string;
    accountType?: "individual" | "partner";
    businessName?: string;
  }) {
    const r = await post<{ token: string; user: User }>("/api/auth/register", p);
    setToken(r.token);
    return r.user;
  },
  async login(email: string, password: string) {
    const r = await post<{ token: string; user: User }>("/api/auth/login", { email, password });
    setToken(r.token);
    return r.user;
  },
  logout: () => setToken(null),
  me: () => get<{ user: User }>("/api/auth/me").then((r) => r.user),
  updateMe: (p: { name?: string; phone?: string | null }) => patch<{ user: User }>("/api/auth/me", p).then((r) => r.user),
  changePassword: (currentPassword: string, newPassword: string) =>
    post<{ ok: true }>("/api/auth/change-password", { currentPassword, newPassword }),
  forgotPassword: (email: string) => post<{ ok: true }>("/api/auth/forgot-password", { email }),
  resetPassword: (token: string, password: string) => post<{ ok: true }>("/api/auth/reset-password", { token, password }),
};

/* --------------------------------- catalog -------------------------------- */

export const catalog = {
  products: (params: { category?: string; search?: string; page?: number; limit?: number } = {}) => {
    const q = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => v !== undefined && q.set(k, String(v)));
    return get<{ data: Product[]; pagination: { page: number; limit: number; total: number } }>(`/api/products?${q}`);
  },
  product: (idOrSlug: string | number) => get<{ data: Product }>(`/api/products/${idOrSlug}`).then((r) => r.data),
  categories: () => get<{ data: { name: string; count: number }[] }>("/api/products/categories").then((r) => r.data),
};

/* --------------------------------- orders --------------------------------- */

export interface Quote {
  lines: { productId: number; name: string; color: string; size: string; unitPrice: number; quantity: number; lineTotal: number }[];
  subtotal: number;
  shippingFee: number;
  /** true until a delivery address is given: GIG Logistics prices by destination */
  shippingPending: boolean;
  deliveryEta: string | null;
  shippingSource: "GIGL" | "FALLBACK" | null;
  discount: number;
  total: number;
  promoCode: string | null;
}

export const orders = {
  /** Server-side price check for the cart (also validates the promo code and stock). */
  quote: (p: { items: CheckoutLine[]; shipping?: { state: string; city: string; line1?: string }; promoCode?: string }) =>
    post<Quote>("/api/orders/quote", p),
  /** Creates the order and returns a payment link; redirect the browser to payment.authorizationUrl. */
  checkout: (p: CheckoutPayload) =>
    post<{ order: Order; payment: { authorizationUrl: string; reference: string } | null; paymentError?: string }>(
      "/api/orders",
      p,
    ),
  mine: (status?: string) => get<{ data: Order[] }>(`/api/orders${status ? `?status=${status}` : ""}`).then((r) => r.data),
  /** Guest tracking: contact is the email or phone used at checkout. */
  track: (orderNumber: string, contact: string) =>
    post<{ order: Order }>("/api/tracking", { orderNumber, contact }).then((r) => r.order),
  /** Call on /order-confirmation with the ?reference= (Paystack) or ?tx_ref= (Flutterwave) query value. */
  verifyPayment: (reference: string) =>
    get<{ paid: boolean; order: Order }>(`/api/payments/verify?reference=${encodeURIComponent(reference)}`),
  retryPayment: (orderNumber: string, contact: string, provider: "PAYSTACK" | "FLUTTERWAVE") =>
    post<{ payment: { authorizationUrl: string; reference: string } }>("/api/payments/initialize", {
      orderNumber,
      contact,
      provider,
    }),
};

/* ------------------------------ designs / uploads ------------------------------ */

export interface Upload {
  id: string;
  url: string;
  name: string;
  mimeType: string;
  size: number;
}

export const uploads = {
  upload: (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return post<{ upload: Upload }>("/api/uploads", fd).then((r) => r.upload);
  },
  mine: () => get<{ data: Upload[] }>("/api/uploads").then((r) => r.data),
  remove: (id: string) => del<{ ok: true }>(`/api/uploads/${id}`),
};

export interface DesignInput {
  name: string;
  productId?: number | null;
  productColor?: string;
  data: unknown; // the DesignStudio `elements` array
  previewUrl?: string | null;
}

export const designs = {
  list: () => get<{ data: { id: string; name: string; productId: number | null; previewUrl: string | null }[] }>("/api/designs"),
  get: (id: string) => get<{ design: DesignInput & { id: string } }>(`/api/designs/${id}`).then((r) => r.design),
  create: (d: DesignInput) => post<{ design: { id: string } }>("/api/designs", d).then((r) => r.design),
  update: (id: string, d: DesignInput) => put<{ design: { id: string } }>(`/api/designs/${id}`, d).then((r) => r.design),
  remove: (id: string) => del<{ ok: true }>(`/api/designs/${id}`),
};

/* --------------------------------- misc forms -------------------------------- */

export const forms = {
  contact: (p: { name: string; email: string; subject: string; message: string }) => post<{ ok: true }>("/api/contact", p),
  subscribe: (email: string) => post<{ ok: true }>("/api/newsletter", { email }),
};

/* --------------------------------- partners ---------------------------------- */

export const partner = {
  me: () => get<{ partner: Record<string, unknown> }>("/api/partner/me").then((r) => r.partner),
  apply: (p: { businessName: string; website?: string; platform?: string; volume?: string; description?: string }) =>
    put<{ partner: Record<string, unknown> }>("/api/partner/application", p),
  stats: () =>
    get<{
      totalOrders: number;
      totalSpend: number;
      byStatus: Record<string, number>;
      daily: { date: string; name: string; value: number }[];
    }>("/api/partner/stats"),
  orders: () => get<{ data: unknown[] }>("/api/partner/orders"),
  apiKeys: () => get<{ data: { id: string; name: string; prefix: string; lastUsedAt: string | null }[] }>("/api/partner/api-keys"),
  /** The full key is only returned here, once. */
  createApiKey: (name: string) => post<{ apiKey: { id: string; name: string; key: string } }>("/api/partner/api-keys", { name }),
  revokeApiKey: (id: string) => del<{ ok: true }>(`/api/partner/api-keys/${id}`),
  setWebhook: (url: string | null) => put<{ webhookUrl: string | null; signingSecret: string }>("/api/partner/webhook", { url }),
};

/* ----------------------------------- admin ----------------------------------- */

export const admin = {
  stats: () =>
    get<{
      totalOrders: { value: number; changePct: number };
      activeInventory: { value: number; categories: number };
      customerUploads: { value: number; changePct: number };
    }>("/api/admin/stats"),
  orders: (params: { search?: string; status?: string; page?: number } = {}) => {
    const q = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => v !== undefined && v !== "" && q.set(k, String(v)));
    return get<{ data: Order[]; pagination: { page: number; limit: number; total: number } }>(`/api/admin/orders?${q}`);
  },
  setOrderStatus: (id: string, status: OrderStatus, extra: { note?: string; trackingNumber?: string } = {}) =>
    patch<{ order: Order }>(`/api/admin/orders/${id}/status`, { status, ...extra }).then((r) => r.order),
  inventory: (search = "") =>
    get<{
      data: { variantId: string; product: string; sku: string; category: string; stock: number; status: string }[];
    }>(`/api/admin/inventory?search=${encodeURIComponent(search)}`),
  adjustStock: (variantId: string, change: { add?: number; set?: number }) =>
    patch<{ stock: number; status: string }>(`/api/admin/inventory/${variantId}`, change),
  uploads: () => get<{ data: (Upload & { user: { name: string; email: string } | null })[] }>("/api/admin/uploads"),
  /** Downloads need the auth header, so fetch as a blob instead of linking to the URL. */
  async exportOrdersCsv() {
    const res = await fetch(`${BASE}/api/admin/orders/export.csv`, { headers: { Authorization: `Bearer ${getToken() ?? ""}` } });
    if (!res.ok) throw new ApiError(res.status, "Export failed");
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url;
    a.download = "afrprint-orders.csv";
    a.click();
    URL.revokeObjectURL(url);
  },
};
