# VampireMart (Phase 1 foundation)
1. `cp .env.example .env.local` and fill values (`openssl rand -base64 32` for STOCK_ENCRYPTION_KEY).
2. `npm install && npm run db:setup && npm run dev`
Implemented: env validation, Mongo client, AES-256-GCM stock encryption, admin auth (bcrypt + signed httpOnly cookie), atomic quantity reservation/release with append-only movements, server-priced checkout API, DB indexes.
Added: editable homepage content (Admin > Edit storefront), catalogue, admin login, product API. `npm run admin:create -- email password` creates the first admin (needs `.env.local` loaded: use `node --env-file=.env.local`-style or export vars).
Not implemented: cart UI, checkout UI, order status page, unique/manual stock, CSV import, payment adapters, Discord, analytics, tests.

## Payments (webhook-free)
No webhook endpoints exist. Flow: checkout creates order + payment (CREATED) + reserves stock -> adapter.createPayment -> a scheduler calls
`GET/POST /api/internal/poll-payments` with `Authorization: Bearer $CRON_SECRET` -> `verifyPayment` fetches status via the adapter, validates
txn id/order/amount/currency, and in one MongoDB transaction marks PAID, consumes stock, assigns unique codes, creates delivery records and audits.
Admins can retry at /admin/payments. Mismatches go to REVIEW (stock stays held). Late payments after EXPIRED are not auto-honoured (REVIEW only via admin).
**Still required from you:** implement `src/lib/payments/famgateway.ts` and `atlos.ts` from official docs (endpoints, auth, status maps, amount semantics, polling limits), set the PAYMENT_* env values, and schedule the poll route. Requires a MongoDB replica set (Atlas is).
Delivery records are created as `pending`; revealing codes to customers and Discord delivery are not yet built.

## v6 additions
Gothic styling, order-success/payment-failed/payment-pending pages (informational only, never proof of payment), Recharts analytics, unique-stock record viewer (/admin/stock/[productId], codes never shown), unique codes reserved at checkout and released on cancel/expiry, Discord DM notification (numeric user ID, no codes in message, UNTESTED), tests (need network once to download mongodb-memory-server).
FamGateway/ATLOS adapters remain unimplemented: send the official docs to complete them.
