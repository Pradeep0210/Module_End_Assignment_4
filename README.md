# Shop API (Express + MongoDB)

## Structure
config/ (db, cors) · controllers/ · middleware/ (auth, role, errorHandler) · models/ · routes/ · utils/

## Run locally
1. `npm install`
2. Edit `.env` (copy of `.env.example`): set `MONGO_URI` (MongoDB Atlas) and `JWT_SECRET`
3. `npm run dev`
4. Create an admin: `ADMIN_EMAIL=you@x.com ADMIN_PASSWORD=secret123 npm run seed:admin`
   (register always creates role `user`; admins are seeded, or flip `role` in Atlas)

## Endpoints
| Method | Path | Access |
|---|---|---|
| POST | /api/auth/register | public |
| POST | /api/auth/login | public |
| GET | /api/products?category=&maxPrice= | public |
| GET | /api/products/:id | public |
| POST / PUT / DELETE | /api/products[/:id] | admin |
| POST | /api/orders | logged in |
| GET | /api/orders/my | logged in |
| PUT | /api/orders/:id/status | admin |

## Deploy to Render
1. Push to GitHub (do NOT commit `.env`).
2. Render → New → Web Service → connect repo. Build: `npm install`, Start: `npm start`.
3. Environment variables: `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NODE_ENV=production`, `CLIENT_URLS=https://<your-site>.netlify.app`
4. In MongoDB Atlas → Network Access, allow `0.0.0.0/0` (Render IPs change).
5. In Postman, set the `baseUrl` collection variable to your Render URL.
