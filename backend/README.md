# AfrPrint backend

Node + Express + TypeScript + Prisma + PostgreSQL.

## Run it (PowerShell)

```powershell
cd backend
npm install
docker compose up -d                 # Postgres on :5432 (or point DATABASE_URL at Neon/Supabase/local PG)
Copy-Item .env.example .env          # then set JWT_SECRET and ADMIN_PASSWORD
npx prisma migrate dev --name init   # creates the tables
npm run db:seed                      # 20 products + variants, admin user, promo WELCOME10
npm run dev                          # http://localhost:4000
```

Generate a JWT secret:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Then run the frontend from the project root (`npm run dev`, port 8080). Vite proxies `/api` and `/uploads` to port 4000. Use `src/lib/api.ts` to call the API.

## Endpoints

Auth is `Authorization: Bearer <token>` from `/api/auth/login` or `/register`.

| Area | Endpoints |
|---|---|
| Auth | `POST /api/auth/register` `login` `forgot-password` `reset-password` `change-password`, `GET/PATCH /api/auth/me` |
| Catalog | `GET /api/products` (`?category=&search=&page=`), `/api/products/categories`, `/api/products/:idOrSlug` |
| Checkout | `POST /api/orders` (guest or logged in; server recomputes prices, returns Paystack/Flutterwave link), `GET /api/orders`, `GET /api/orders/:orderNumber` |
| Payments | `GET /api/payments/verify?reference=`, `POST /api/payments/initialize` (retry), webhooks: `POST /api/payments/webhook/paystack` and `/flutterwave` |
| Tracking | `POST /api/tracking` `{ orderNumber, contact }` (contact = email or phone used at checkout) |
| Design Studio | `/api/designs` (CRUD), `/api/uploads` (PNG/JPG/SVG, 10 MB), files served from `/uploads/*` |
| Forms | `POST /api/contact`, `POST /api/newsletter` |
| Partner dashboard | `/api/partner/me` `application` `stats` `orders` `api-keys` `webhook` |
| Partner API (docs page) | `GET /v1/products`, `GET /v1/products/:id`, `POST /v1/orders`, `GET /v1/orders/:id` with `X-API-Key` |
| Admin (role ADMIN) | `/api/admin/stats` `orders` `orders/:id/status` `orders/export.csv` `inventory` `inventory/:variantId` `products` `uploads` `partners` `promos` `messages` |

## How the main flows work

- **Checkout:** `POST /api/orders` → redirect browser to `payment.authorizationUrl` → gateway redirects to `/order-confirmation?order=AP-...&reference=...` → frontend calls `GET /api/payments/verify?reference=...`. The webhook does the same confirmation server-side, so a closed tab can't lose a payment. Stock is deducted on payment and restored on cancel.
- **Partners:** register with `accountType: "partner"` → status `PENDING` → admin sets `APPROVED` via `PATCH /api/admin/partners/:id` → partner creates an API key (shown once) → uses `/v1`. Partner orders are invoiced, not paid at checkout. Order status changes are POSTed to the partner webhook, signed with `X-AfrPrint-Signature: sha256=HMAC(secret, body)`.
- **Admin:** log in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` (created by the seed) and send the token. There is no hardcoded admin password.

## Payments setup

Set `PAYSTACK_SECRET_KEY` and/or `FLW_SECRET_KEY` + `FLW_SECRET_HASH` in `.env`. In the gateway dashboards set the webhook URLs to `https://<your-api>/api/payments/webhook/paystack` and `/flutterwave`. Amounts are NGN; the server rejects payments where the gateway amount is below the order total.

## Not included

- Google / Apple sign-in buttons on `/auth` (needs OAuth client IDs).
- A `/reset-password` page in the frontend (the email links to it; the API is ready).
- Frontend pages still show mock data until they are switched to `src/lib/api.ts`.
