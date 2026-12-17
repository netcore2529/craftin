import { DEFAULTS } from "./data.js";
export const API = import.meta.env.VITE_API_URL || "";
export const imgSrc = (u) => (u && u.startsWith("/uploads") ? API + u : u);
export function merge(saved) { const o = { ...DEFAULTS }; for (const k in DEFAULTS) if (saved && saved[k] !== undefined) o[k] = saved[k]; return o; }
export async function fetchContent() {
  try { const r = await fetch(`${API}/api/content`); return merge(r.ok ? await r.json() : null); } catch { return merge(null); }
}
