# Craftin CNC Studio: React frontend + Node backend

## Run locally
```
cd backend && npm install && cp .env.example .env   # set ADMIN_USER, ADMIN_PASSWORD, JWT_SECRET
npm start                                            # http://localhost:5000
cd ../frontend && npm install && npm run dev         # http://localhost:5173
```
Admin console: open http://localhost:5173/admin and log in with ADMIN_USER / ADMIN_PASSWORD from backend/.env. You can edit contact details, texts, services, FAQ and add, replace or remove images for the stone murals, 3D panels and an "Our work" gallery. Press Save to publish.

The dev server proxies /api and /uploads to the backend.

## Enquiry form (FormSubmit)
The enquiry form posts straight from the browser to FormSubmit (`https://formsubmit.co/ajax/<email>`), so no SMTP or server is needed for enquiries.
- Recipient: `FORM_EMAIL` in `frontend/src/content.js` (default craftincncstudio@gmail.com). Override with `VITE_FORMSUBMIT_EMAIL` in `frontend/.env`.
- First use: submit one test enquiry after deploying, then click the activation link FormSubmit emails to that inbox. Enquiries only arrive after that.
- Spam: hidden `_honey` field; captcha is off (`_captcha: "false"` in `EnquiryForm` in `App.jsx`).

## Banner
The hero background is `frontend/public/images/banner-panel-4003.jpg` (set in `.hero` in `styles.css`). Replace that file to change it.

## Deploy
- Backend (admin + image uploads only): any Node host (Render, Railway, VPS). Set the env vars from .env.example and CLIENT_ORIGIN to your site URL.
- Frontend: `npm run build`, host `dist/` anywhere. Set VITE_API_URL to the backend URL before building. `public/_redirects` already sends /admin to index.html on Netlify.

## Admin notes
- Edits are saved in `backend/data/content.json`; uploaded images in `backend/uploads/`. Back both up, and on hosts with temporary disks (Render free tier, etc.) attach a persistent disk or the edits and images will be lost on redeploy.
- Set a long unique ADMIN_PASSWORD and a random JWT_SECRET. Serve the site over HTTPS.
