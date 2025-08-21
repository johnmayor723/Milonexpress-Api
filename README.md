# Transport API (Express + MongoDB, MVC)

A backend API for a transport subscription/booking platform with Personal and Business accounts, QR validation, staff onboarding, wallet, and trip history.

## Features
- Personal & Business registration/login (JWT)
- Business can onboard staff (unique logins)
- Wallet topup & balance
- QR code generation (riders) & validation (attendants)
- Trip logging & history (personal, staff, business admin view)

## Tech
- Node.js (Express)
- MongoDB (Mongoose)
- JWT, bcrypt
- QR Code token (signed)

## Setup
1. Copy `.env.example` to `.env` and fill values.
2. Install deps:
   ```bash
   npm install
   ```
3. Run dev:
   ```bash
   npm run dev
   ```

## Key Endpoints
- `POST /api/auth/register/personal`
- `POST /api/auth/register/business`
- `POST /api/auth/login`  (body: { email, password, as: 'personal'|'business'|'staff' })
- `POST /api/business/staff`  (business auth) add staff
- `GET  /api/business/staff`   (business auth) list
- `GET  /api/business/staff/:id/trips` (business auth) history
- `GET  /api/user/trips`       (personal auth)
- `GET  /api/user/wallet`      (personal auth)
- `POST /api/wallet/topup`     (auth)
- `GET  /api/wallet/balance`   (auth)
- `POST /api/qr/generate`      (auth: personal/staff)
- `POST /api/qr/validate`      (no auth for simplicity) body: { qrToken, route, busId }

## Notes
- Subscriptions are simple objects stored on users/staff: `{ route, validUntil, active }`.
- Validation requires a matching route + validUntil >= now.
- Improve security by adding validator auth and rate limiting for `/api/qr/validate`.
# Milonexpress-Api
