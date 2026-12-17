import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import multer from "multer";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const { PORT = 5000, CLIENT_ORIGIN, MAIL_TO = "craftincncstudio@gmail.com", SMTP_HOST = "smtp.gmail.com", SMTP_PORT = 465, SMTP_USER, SMTP_PASS, ADMIN_USER, ADMIN_PASSWORD, JWT_SECRET } = process.env;
const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(cors({ origin: CLIENT_ORIGIN ? CLIENT_ORIGIN.split(",") : true }));

const transporter = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post("/api/enquiry", rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }), async (req, res) => {
  const b = req.body || {};
  if (b.company) return res.json({ ok: true }); // honeypot: bots fill this
  const name = clean(b.name, 100), phone = clean(b.phone, 30), email = clean(b.email, 120), subject = clean(b.subject, 120), message = clean(b.message, 3000);
  if (!name || !message) return res.status(400).json({ error: "Name and enquiry are required." });
  if (!phone && !email) return res.status(400).json({ error: "Please give a phone number or an email." });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "Email looks invalid." });
  try {
    await transporter.sendMail({
      from: `"Craftin website" <${SMTP_USER}>`, to: MAIL_TO, replyTo: email || undefined,
      subject: `Enquiry${subject ? " - " + subject : ""} from ${name}`,
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Phone:</b> ${esc(phone)}<br><b>Email:</b> ${esc(email)}<br><b>Subject:</b> ${esc(subject)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Could not send right now. Please call or WhatsApp us." });
  }
});

// ---------- Admin: content + image uploads ----------
const here = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(here, "data"), UPLOADS = path.join(here, "uploads"), CONTENT = path.join(DATA, "content.json");
await fs.mkdir(DATA, { recursive: true }); await fs.mkdir(UPLOADS, { recursive: true });
app.use("/uploads", express.static(UPLOADS, { maxAge: "7d" }));

const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const adminReady = () => ADMIN_USER && ADMIN_PASSWORD && JWT_SECRET;
function auth(req, res, next) {
  if (!adminReady()) return res.status(503).json({ error: "Admin is not configured on the server." });
  try { jwt.verify((req.headers.authorization || "").replace("Bearer ", ""), JWT_SECRET); next(); }
  catch { res.status(401).json({ error: "Please log in again." }); }
}

app.get("/api/content", async (_req, res) => {
  try { res.json(JSON.parse(await fs.readFile(CONTENT, "utf8"))); } catch { res.json({}); }
});

app.post("/api/admin/login", rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }), (req, res) => {
  if (!adminReady()) return res.status(503).json({ error: "Admin is not configured on the server." });
  const { username = "", password = "" } = req.body || {};
  if (same(username, ADMIN_USER) && same(password, ADMIN_PASSWORD)) return res.json({ token: jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "8h" }) });
  res.status(401).json({ error: "Wrong username or password." });
});

app.put("/api/admin/content", auth, express.json({ limit: "1mb" }), async (req, res) => {
  const c = req.body;
  if (!c || typeof c !== "object" || Array.isArray(c)) return res.status(400).json({ error: "Invalid content." });
  await fs.writeFile(CONTENT + ".tmp", JSON.stringify(c, null, 2)); await fs.rename(CONTENT + ".tmp", CONTENT);
  res.json({ ok: true });
});

const EXT = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (_r, f, cb) => cb(EXT[f.mimetype] ? null : new Error("Only JPG, PNG or WebP images."), !!EXT[f.mimetype]) });
app.post("/api/admin/upload", auth, (req, res) => {
  upload.single("image")(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.code === "LIMIT_FILE_SIZE" ? "Image is over 5 MB." : err.message });
    if (!req.file) return res.status(400).json({ error: "No image received." });
    const name = crypto.randomBytes(8).toString("hex") + EXT[req.file.mimetype];
    await fs.writeFile(path.join(UPLOADS, name), req.file.buffer);
    res.json({ url: "/uploads/" + name });
  });
});
app.delete("/api/admin/upload/:name", auth, async (req, res) => {
  if (!/^[a-f0-9]{16}\.(jpg|png|webp)$/.test(req.params.name)) return res.status(400).json({ error: "Bad name." });
  await fs.rm(path.join(UPLOADS, req.params.name), { force: true }); res.json({ ok: true });
});

app.listen(PORT, () => console.log(`API on :${PORT}`));
