# AfrPrint backend

Node + Express + TypeScript + Prisma + PostgreSQL.

## Run it (PowerShell)

```powershell
cd backend
npm install
docker compose up -d                 # Postgres on :5432 (or point DATABASE_URL at Neon/Supabase/local PG)
Copy-Item .env.example .env          # then set JWT_SECRET and ADMIN_PASSWORD
npx prisma migrate dev               # creates / updates the tables
npm run db:seed                      # adds anything missing (never overwrites your edits) + admin user + promo WELCOME10
npm run dev                          # http://localhost:4000
```

Generate a JWT secret:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Then run the frontend from the project root (`npm run dev`, port 8080). Vite proxies `/api` and `/uploads` to port 4000. Use `src/lib/api.ts` to call the API.

## Going live with the launch catalogue (one time)

```powershell
npx prisma migrate deploy            # new columns: product status, colour swatches, delivery fields
npm run db:launch                    # T-shirt 8,000, Sweatshirt 11,500, Hoodie 14,500 (white, black, blue, grey, navy, red, green);
                                     # everything else "Coming soon"; old AI image links cleared
```

Run `db:launch` only once. It resets prices and statuses of the products in `prisma/seed-products.json`. After that, manage everything in the admin panel. `npm run db:seed` never touches existing products.

## Admin panel (no code needed)

Open **`https://<your-api>/admin`** (locally `http://localhost:4000/admin`) and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

- **Products:** change a price or set **Available / Coming soon / Out of stock** straight in the table (saves automatically). **Edit** for photo upload, description, colours, sizes and stock (type the number you have for each colour and size). **+ Add product** to add a new one.
- **Orders:** search, filter (paid only, status, dates), open an order to see items, address, design files and the GIG delivery, update the status (the customer is emailed).
- **Downloads:** **Everything (Excel)** is one file with Orders, Order items (print/pack list), Customers, Products and Inventory. Also Orders (Excel / CSV), Customers and Products on their own.
- **Bulk upload:** download the template, fill one row per product, upload it. Existing products (same name or Product ID) are updated, new ones are added. Row-by-row results are shown.

Photos are saved in the `uploads/` folder on the server. On hosts with a temporary disk (Render free, Railway) they are lost on redeploy, so attach a persistent disk or paste image links from a permanent host.

## Delivery: GIG Logistics

Delivery time (GIG's rule): **same day in Ibadan, 1-3 working days elsewhere**. The fee comes from GIG Logistics by the customer's address. When an order is paid, the backend books the shipment with GIG and saves the waybill. If that fails the order is flagged in the admin panel with a **Book GIG Logistics shipment** button to retry (or paste a waybill by hand).

GIG does not publish its API docs. Request API access at https://giglogistics.com/developer/, then set `GIGL_EMAIL` / `GIGL_PASSWORD` (and `PICKUP_*`) in `.env`. All GIG-specific calls are in `src/services/shipping.ts`; compare them with the docs GIG sends you. Until GIG is connected, the backup fees in `.env` (`FALLBACK_SHIPPING_*`) are used and orders are marked "backup rate".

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
| Admin (role ADMIN) | `/api/admin/stats` `system` `orders` `orders/:id` `orders/:id/status` `orders/:id/gig-shipment` `inventory` `inventory/:variantId` `products` (GET, POST, PATCH, DELETE = hide) `product-image` `import` `import/template.xlsx` `export/all.xlsx` `export/orders.xlsx` `export/orders.csv` `export/products.xlsx` `export/customers.xlsx` `uploads` `partners` `promos` `messages` |

## How the main flows work

- **Checkout:** `POST /api/orders` → redirect browser to `payment.authorizationUrl` → gateway redirects to `/order-confirmation?order=AP-...&reference=...` → frontend calls `GET /api/payments/verify?reference=...`. The webhook does the same confirmation server-side, so a closed tab can't lose a payment. Stock is deducted on payment and restored on cancel.
- **Partners:** register with `accountType: "partner"` → status `PENDING` → admin sets `APPROVED` via `PATCH /api/admin/partners/:id` → partner creates an API key (shown once) → uses `/v1`. Partner orders are invoiced, not paid at checkout. Order status changes are POSTed to the partner webhook, signed with `X-AfrPrint-Signature: sha256=HMAC(secret, body)`.
- **Admin:** log in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` (created by the seed) and send the token. There is no hardcoded admin password.

## Payments setup

The website pays with **Paystack**. Set `PAYSTACK_SECRET_KEY` in `.env` (use the `sk_test_` key first, then `sk_live_`). In the Paystack dashboard (Settings > API Keys & Webhooks) set the webhook URL to `https://<your-api>/api/payments/webhook/paystack`. Amounts are NGN; the server rejects payments where the gateway amount is below the order total. (Flutterwave stays in the API but is not offered at checkout.)

## Not included

- Google / Apple sign-in buttons on `/auth` (needs OAuth client IDs).
- A `/reset-password` page in the frontend (the email links to it; the API is ready).
- Frontend pages still show mock data until they are switched to `src/lib/api.ts`.
