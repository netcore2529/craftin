# Craftin CNC Studio: React frontend + Node backend

## Run locally
```
cd backend && npm install && cp .env.example .env   # fill in SMTP_USER and SMTP_PASS
npm start                                            # http://localhost:5000
cd ../frontend && npm install && npm run dev         # http://localhost:5173
```
Admin console: open http://localhost:5173/admin and log in with ADMIN_USER / ADMIN_PASSWORD from backend/.env. You can edit contact details, texts, services, FAQ and add, replace or remove images for the stone murals, 3D panels and an "Our work" gallery. Press Save to publish.

The dev server proxies /api to the backend. Enquiries are emailed to MAIL_TO (craftincncstudio@gmail.com).

## Gmail setup
Turn on 2-step verification for the sending Gmail account, create an App Password (Google Account > Security > App passwords) and put it in SMTP_PASS.

## Deploy
- Backend: any Node host (Render, Railway, VPS). Set the env vars from .env.example and CLIENT_ORIGIN to your site URL.
- Frontend: `npm run build`, host `dist/` anywhere. Set VITE_API_URL to the backend URL before building.

## Admin notes
- Edits are saved in `backend/data/content.json`; uploaded images in `backend/uploads/`. Back both up, and on hosts with temporary disks (Render free tier, etc.) attach a persistent disk or the edits and images will be lost on redeploy.
- Set a long unique ADMIN_PASSWORD and a random JWT_SECRET. Serve the site over HTTPS.
- Your frontend host must send /admin to index.html (a single-page-app rewrite rule).
