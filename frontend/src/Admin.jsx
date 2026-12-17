import { useState, useEffect } from "react";
import { API, imgSrc, fetchContent } from "./content.js";
import { DEFAULT_ICON } from "./data.js";
import "./admin.css";

const KEY = "craftin_admin_token";
let token = sessionStorage.getItem(KEY) || "";
async function call(path, opts = {}) {
  const r = await fetch(API + path, { ...opts, headers: { ...(opts.body && !(opts.body instanceof FormData) ? { "Content-Type": "application/json" } : {}), Authorization: "Bearer " + token, ...opts.headers } });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(d.error || "Request failed"); e.status = r.status; throw e; }
  return d;
}
const setAt = (arr, i, k, v) => arr.map((it, j) => (j !== i ? it : Array.isArray(it) ? Object.assign([...it], { [k]: v }) : { ...it, [k]: v }));

function List({ items, onChange, fields, blank, addLabel = "+ Add" }) {
  return (<div>
    {items.map((it, i) => (<div className="adm-row" key={i}>
      {fields.map(([k, label, big]) => (<label key={k}>{label}
        {big ? <textarea rows={3} value={it[k] ?? ""} onChange={(e) => onChange(setAt(items, i, k, e.target.value))} />
          : <input value={it[k] ?? ""} onChange={(e) => onChange(setAt(items, i, k, e.target.value))} />}
      </label>))}
      <button type="button" className="d" onClick={() => confirm("Remove this item?") && onChange(items.filter((_, j) => j !== i))}>Remove</button>
    </div>))}
    <button type="button" onClick={() => onChange([...items, blank()])}>{addLabel}</button>
  </div>);
}

function Gallery({ g, onChange, say }) {
  const up = async (file) => { const fd = new FormData(); fd.append("image", file); return (await call("/api/admin/upload", { method: "POST", body: fd })).url; };
  const run = async (fn) => { try { say("Uploading...", ""); await fn(); say("Image uploaded. Press Save to publish.", "ok"); } catch (e) { say(e.message, "err"); } };
  const set = (k, v) => onChange({ ...g, [k]: v });
  return (<>
    <div className="adm-card">
      <label>Intro text<textarea rows={2} value={g.lead} onChange={(e) => set("lead", e.target.value)} /></label>
      <label>Note under the images<textarea rows={2} value={g.note} onChange={(e) => set("note", e.target.value)} /></label>
      <h3 style={{ margin: "8px 0" }}>Spec boxes</h3>
      <List items={g.specs} onChange={(v) => set("specs", v)} fields={[[0, "Value"], [1, "Label"]]} blank={() => ["", ""]} />
    </div>
    <div className="adm-card">
      <h3 style={{ marginBottom: 12 }}>Images ({g.items.length})</h3>
      <div className="adm-grid">
        {g.items.map((it, i) => (<div className="adm-img" key={i}>
          <img src={imgSrc(it.img)} alt="" />
          <input value={it.n} placeholder="Design number or caption" onChange={(e) => set("items", setAt(g.items, i, "n", e.target.value))} />
          <label className="file">Replace<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => e.target.files[0] && run(async () => set("items", setAt(g.items, i, "img", await up(e.target.files[0]))))} /></label>
          <button type="button" className="d" onClick={() => set("items", g.items.filter((_, j) => j !== i))}>Remove</button>
        </div>))}
      </div>
      <p style={{ marginTop: 14 }}><label className="file p" style={{ background: "#8a6212", color: "#fff" }}>+ Add image<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => run(async () => { const add = []; for (const f of e.target.files) add.push({ n: "", img: await up(f) }); set("items", [...g.items, ...add]); })} /></label></p>
      <p style={{ fontSize: ".85rem", color: "#5d574f" }}>JPG, PNG or WebP, up to 5 MB each. Smaller files (under 1 MB) load faster.</p>
    </div>
  </>);
}

const TABS = ["Contact", "Home", "Services", "Stone murals", "3D panels", "Our work", "More"];

function Editor({ onLogout }) {
  const [c, setC] = useState(null), [tab, setTab] = useState(0), [msg, setMsg] = useState({ t: "", k: "" });
  const say = (t, k) => setMsg({ t, k });
  useEffect(() => { fetchContent().then(setC); }, []);
  if (!c) return <div className="adm"><p>Loading...</p></div>;
  const set = (k, v) => setC({ ...c, [k]: v });
  const site = (k, v) => set("site", { ...c.site, [k]: v });
  const phone = (i, v) => {
    const dg = v.replace(/\D/g, "").slice(-10), s = { ...c.site, phones: [...c.site.phones], tel: [...c.site.tel] };
    s.phones[i] = dg.slice(0, 5) + (dg.length > 5 ? " " + dg.slice(5) : ""); s.tel[i] = "+91" + dg; if (i === 0) s.wa = "91" + dg; set("site", s);
  };
  async function save() {
    try { say("Saving...", ""); await call("/api/admin/content", { method: "PUT", body: JSON.stringify(c) }); say("Saved. The website is updated.", "ok"); }
    catch (e) { if (e.status === 401) return onLogout(); say(e.message, "err"); }
  }
  const T = (k, label, big, obj = c, on = set) => (<label>{label}{big ? <textarea rows={3} value={obj[k]} onChange={(e) => on(k, e.target.value)} /> : <input value={obj[k]} onChange={(e) => on(k, e.target.value)} />}</label>);
  return (<div className="adm">
    <div className="adm-bar"><strong>Craftin CNC Studio admin</strong><span><a href="/" target="_blank" rel="noreferrer">View site</a> &nbsp; <button className="p" onClick={save}>Save changes</button> <button onClick={onLogout} style={{ color: "#f4efe6", borderColor: "#888" }}>Log out</button></span></div>
    {msg.t && <div className={"adm-msg " + msg.k}>{msg.t}</div>}
    <div className="adm-tabs">{TABS.map((t, i) => <button key={t} aria-selected={tab === i} onClick={() => setTab(i)}>{t}</button>)}</div>
    {tab === 0 && <div className="adm-card">
      <label>Phone 1 (also used for WhatsApp)<input value={c.site.tel[0].slice(3)} onChange={(e) => phone(0, e.target.value)} /></label>
      <label>Phone 2<input value={c.site.tel[1].slice(3)} onChange={(e) => phone(1, e.target.value)} /></label>
      {T("email", "Email shown on the site", false, c.site, site)}
      {T("ig", "Instagram link", false, c.site, site)}
      {T("map", "Google Maps directions link", false, c.site, site)}
      {T("address", "Address", true, c.site, site)}
      <p style={{ fontSize: ".85rem" }}>Enquiries are delivered by FormSubmit to the inbox set in the website code (FORM_EMAIL), not to the email shown here.</p>
    </div>}
    {tab === 1 && <>
      <div className="adm-card">{T("hero", "Hero text", true)}</div>
      <div className="adm-card"><h3>About paragraphs</h3><List items={c.about.map((p) => [p])} onChange={(v) => set("about", v.map((x) => x[0]))} fields={[[0, "Paragraph", true]]} blank={() => [""]} /></div>
      <div className="adm-card"><h3>Highlights under About</h3><List items={c.checks} onChange={(v) => set("checks", v)} fields={[[0, "Text"]]} blank={() => [""]} /></div>
      <div className="adm-card"><h3>Number strip</h3><List items={c.stats} onChange={(v) => set("stats", v)} fields={[[0, "Big text"], [1, "Label"]]} blank={() => ["", ""]} /></div>
    </>}
    {tab === 2 && <div className="adm-card"><List items={c.services} onChange={(v) => set("services", v)} fields={[["t", "Title"], ["p", "Description", true]]} blank={() => ({ t: "", p: "", i: DEFAULT_ICON })} addLabel="+ Add service" /></div>}
    {tab === 3 && <Gallery g={c.murals} onChange={(v) => set("murals", v)} say={say} />}
    {tab === 4 && <Gallery g={c.panels} onChange={(v) => set("panels", v)} say={say} />}
    {tab === 5 && <><p className="adm-msg">This section appears on the website once you add at least one image.</p><Gallery g={c.work} onChange={(v) => set("work", v)} say={say} /></>}
    {tab === 6 && <>
      <div className="adm-card"><h3>Who we make for</h3><List items={c.serve} onChange={(v) => set("serve", v)} fields={[[0, "Title"], [1, "Text", true]]} blank={() => ["", ""]} /></div>
      <div className="adm-card"><h3>Process steps</h3><List items={c.steps} onChange={(v) => set("steps", v)} fields={[[0, "Step"], [1, "Text", true]]} blank={() => ["", ""]} /></div>
      <div className="adm-card"><h3>Why us</h3><List items={c.why} onChange={(v) => set("why", v)} fields={[[0, "Title"], [1, "Text", true]]} blank={() => ["", ""]} /></div>
      <div className="adm-card"><h3>FAQ</h3><List items={c.faq} onChange={(v) => set("faq", v)} fields={[[0, "Question"], [1, "Answer", true]]} blank={() => ["", ""]} addLabel="+ Add question" /></div>
    </>}
    <p><button className="p" onClick={save}>Save changes</button></p>
  </div>);
}

export default function Admin() {
  const [on, setOn] = useState(!!token), [u, setU] = useState(""), [p, setP] = useState(""), [err, setErr] = useState("");
  const out = () => { token = ""; sessionStorage.removeItem(KEY); setOn(false); };
  async function login(e) {
    e.preventDefault(); setErr("");
    try { const d = await call("/api/admin/login", { method: "POST", body: JSON.stringify({ username: u, password: p }) }); token = d.token; sessionStorage.setItem(KEY, token); setOn(true); }
    catch (x) { setErr(x.message); }
  }
  return (<div className="adm-bg">{on ? <Editor onLogout={out} /> : (
    <form className="adm adm-login adm-card" onSubmit={login}>
      <h1 style={{ marginBottom: 14 }}>Admin login</h1>
      {err && <div className="adm-msg err">{err}</div>}
      <label>Username<input value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" /></label>
      <label>Password<input type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" /></label>
      <button className="p" type="submit">Log in</button>
    </form>)}</div>);
}
