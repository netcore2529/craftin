import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import multer from "multer";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const { PORT = 5000, CLIENT_ORIGIN, ADMIN_USER, ADMIN_PASSWORD, JWT_SECRET } = process.env;
const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(cors({ origin: CLIENT_ORIGIN ? CLIENT_ORIGIN.split(",") : true }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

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
