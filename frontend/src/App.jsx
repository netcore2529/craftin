import { useState, useEffect, createContext, useContext } from "react";
import { NAV, DEFAULTS } from "./data.js";
import { fetchContent, imgSrc, FORMSUBMIT_URL } from "./content.js";
import { WhatsApp, Instagram, MapPin, Phone } from "./icons.jsx";

const Ctx = createContext(DEFAULTS);
const useC = () => useContext(Ctx);
const Specs = ({ items }) => (<div className="specs">{items.map(([b, t]) => <div key={b}><b>{b}</b>{t}</div>)}</div>);

function TopBar() {
  const SITE = useC().site;
  return (<div className="top"><div className="wrap">
    <div><span>Yelahanka, Bengaluru 560064</span><span className="r">Serving all of Bengaluru</span></div>
    <div><span><a href={`tel:${SITE.tel[0]}`}>{SITE.phones[0]}</a></span><span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></span><span className="r" style={{ margin: 0 }}><a href={SITE.ig} target="_blank" rel="noopener noreferrer">@craftincncstudio</a></span></div>
  </div></div>);
}

function Header() {
  const [open, setOpen] = useState(false);
  return (<header><div className="wrap">
    <a className="logo" href="#top" aria-label="Craftin CNC Studio home"><img alt="" src="/images/emblem.png" />Craftin CNC Studio</a>
    <button className="burger" aria-expanded={open} aria-controls="nv" onClick={() => setOpen(!open)}>Menu</button>
    <nav id="nv" className={open ? "open" : ""} aria-label="Main" onClick={(e) => e.target.tagName === "A" && setOpen(false)}>
      {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      <a href="#contact" className="btn">Enquire now</a>
    </nav>
  </div></header>);
}

function Hero() {
  const { hero } = useC();
  return (<section className="hero" aria-label="Introduction" id="top">
    <div className="wrap">
      <img className="herologo" alt="Craftin CNC Studio logo" src="/images/logo-light.png" />
      <h1>Design. Carve. Create.</h1>
      <p>{hero}</p>
      <div className="acts">
        <a className="btn" style={{ background: "var(--amber)", color: "#1b1209" }} href="#contact">Enquire now</a>
        <a className="btn ghost" href="#murals">See stone murals</a>
      </div>
      <p className="tag">Residential, commercial and interior projects across Bengaluru.</p>
    </div>
  </section>);
}

const About = () => { const { about, checks } = useC(); return (<section id="about"><div className="wrap about">
  <div>
    <h2>Precision carving, made to order</h2>
    {about.map((p, i) => <p key={i}>{p}</p>)}
    <p style={{ marginTop: 22 }}><a className="btn" href="#contact">Talk to us</a></p>
  </div>
  <ul className="chk">{checks.map((c, i) => <li key={i}>{c[0]}</li>)}</ul>
</div></section>); };

const Services = () => { const { services } = useC(); return (<section id="services"><div className="wrap">
  <h2>What we carve and cut</h2>
  <p className="lead">Every piece is made to your size, pattern and material. Bring a sketch, a photo or just an idea.</p>
  <div className="grid">{services.map((s, i) => (
    <article key={i} className={"card" + (s.big ? " big" : "")}>
      <svg viewBox="0 0 48 48" dangerouslySetInnerHTML={{ __html: s.i }} />
      <h3>{s.t}</h3><p>{s.p}</p>
    </article>))}
  </div>
</div></section>); };

const Gallery = ({ id, cls, title, k, prefix, label, cta }) => {
  const g = useC()[k];
  if (!g.items.length) return null;
  return (<section id={id} className={cls}><div className="wrap">
    <h2>{title}</h2><p className="lead">{g.lead}</p>
    {g.specs.length > 0 && <Specs items={g.specs} />}
    <div className="pns">{g.items.map((it, i) => (
      <figure key={i} className={"pn" + (prefix === "mural" ? " mu" : "")}><img loading="lazy" alt={`${label} ${it.n}`} src={imgSrc(it.img)} />{it.n && <figcaption>{prefix === "work" ? it.n : `Design ${it.n}`}</figcaption>}</figure>))}
    </div>
    {g.note && <p className="note">{g.note}</p>}
    {cta && <p style={{ marginTop: 18 }}><a className="btn" href="#contact">{cta}</a></p>}
  </div></section>);
};
const Serve = () => { const { serve: SERVE } = useC(); return (<section id="serve" className="alt"><div className="wrap">
  <h2>Who we make for</h2><p className="lead">From a single name plate to a full feature wall.</p>
  <div className="serve">{SERVE.map(([h, p], i) => <div key={i}><h3>{h}</h3><p>{p}</p></div>)}</div>
</div></section>); };

const Process = () => { const { steps: STEPS } = useC(); return (<section id="process" className="dark"><div className="wrap">
  <h2>From idea to finished panel</h2><p className="lead">Three steps, and you stay in the loop for each one.</p>
  <div className="steps">{STEPS.map(([b, p], i) => <div className="step" key={i}><b>{b}</b><p>{p}</p></div>)}</div>
</div></section>); };

const Why = () => { const { why: WHY } = useC(); return (<section className="dark" id="why"><div className="wrap why">
  <div><h2>Made carefully, made to fit</h2><p className="lead">We are a local studio. You speak directly with the people who carve your order.</p></div>
  <ul className="list">{WHY.map(([b, p], i) => <li key={i}><b>{b}</b>{p}</li>)}</ul>
</div></section>); };

const Faq = () => { const { faq: FAQ } = useC(); return (<section id="faq"><div className="wrap faq"><h2>Common questions</h2>
  {FAQ.map(([q, a], i) => <details key={i}><summary>{q}</summary><p>{a}</p></details>)}
</div></section>); };

const Band = () => (<div className="band"><div className="wrap"><h2>Planning a carving or wall panel project?</h2><a className="btn" href="#contact">Enquire now</a></div></div>);

function EnquiryForm() {
  const blank = { name: "", phone: "", email: "", subject: "", message: "", _honey: "" };
  const [f, setF] = useState(blank);
  const [st, setSt] = useState({ kind: "idle", text: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    if (!f.name.trim()) return setSt({ kind: "error", text: "Please enter your name." });
    if (!f.phone.trim() && !f.email.trim()) return setSt({ kind: "error", text: "Please give a phone number or an email." });
    if (!f.message.trim()) return setSt({ kind: "error", text: "Please write your enquiry." });
    if (f._honey) return; // honeypot: bots fill this
    setSt({ kind: "sending", text: "Sending..." });
    try {
      const r = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: f.name.trim(), phone: f.phone.trim(), email: f.email.trim(), subject: f.subject.trim(), message: f.message.trim(),
          _subject: `Enquiry${f.subject.trim() ? " - " + f.subject.trim() : ""} from ${f.name.trim()}`,
          _template: "table", _captcha: "false", _honey: "",
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || d.success === "false" || d.success === false) throw new Error(d.message || "Something went wrong.");
      setSt({ kind: "ok", text: "Thank you. Your enquiry has been sent and we will get back to you soon." });
      setF(blank);
    } catch (err) { setSt({ kind: "error", text: err.message || "Could not send right now. Please call or WhatsApp us." }); }
  }
  return (<form onSubmit={submit} noValidate>
    <label>Your name<input value={f.name} onChange={set("name")} autoComplete="name" required /></label>
    <div className="row">
      <label>Phone<input type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
      <label>Email<input type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
    </div>
    <label>Subject<input value={f.subject} onChange={set("subject")} placeholder="e.g. Stone mural 3004, pricing, catalogue" /></label>
    <label>Your enquiry<textarea rows={5} value={f.message} onChange={set("message")} placeholder="Design number, size, material and where it will be used" /></label>
    <input name="_honey" value={f._honey} onChange={set("_honey")} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
    <div className="send"><button className="btn" type="submit" disabled={st.kind === "sending"}>{st.kind === "sending" ? "Sending..." : "Submit"}</button></div>
    <p className={"status " + (st.kind === "ok" || st.kind === "error" ? st.kind : "")} role="status">{st.text}</p>
  </form>);
}

const Contact = () => { const SITE = useC().site; return (<section id="contact"><div className="wrap contact">
  <div className="info">
    <picture><source media="(prefers-color-scheme: dark)" srcSet="/images/logo-light.png" /><img className="cardlogo" alt="Craftin CNC Studio" src="/images/logo-dark.png" /></picture>
    <h2>Tell us what you want carved</h2>
    <p className="lead">Send us an enquiry and we will get back to you.</p>
    <p><strong>Studio address</strong><br />{SITE.address}</p>
    <p><strong>Call or WhatsApp</strong><br /><a href={`tel:${SITE.tel[0]}`}>{SITE.phones[0]}</a> &nbsp;|&nbsp; <a href={`tel:${SITE.tel[1]}`}>{SITE.phones[1]}</a></p>
    <p><strong>Email</strong><br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
    <div className="send" style={{ marginTop: 18 }}>
      <a className="btn alt2" href={`https://wa.me/${SITE.wa}`} target="_blank" rel="noopener noreferrer"><WhatsApp />WhatsApp</a>
      <a className="btn alt2" href={`tel:${SITE.tel[0]}`}><Phone />Call</a>
      <a className="btn alt2" href={SITE.ig} target="_blank" rel="noopener noreferrer"><Instagram />Instagram</a>
      <a className="btn alt2" href={SITE.map} target="_blank" rel="noopener noreferrer"><MapPin />Directions</a>
    </div>
  </div>
  <div><h3 className="fh">Enquiry</h3><EnquiryForm /></div>
</div></section>); };

const Footer = () => { const SITE = useC().site; return (<>
  <footer><div className="wrap">
    <div className="fcols">
      <div><img className="footlogo" alt="Craftin CNC Studio" src="/images/logo-light.png" /><p>Design. Carve. Create.</p></div>
      <div><h4>Explore</h4>{NAV.filter(([id]) => id !== "serve").map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
      <div><h4>Connect</h4><a href={SITE.ig} target="_blank" rel="noopener noreferrer">Instagram</a><a href={SITE.map} target="_blank" rel="noopener noreferrer">Directions</a><a href="#contact">Enquiry form</a></div>
      <div><h4>Visit or call</h4><p>{SITE.address}</p><a href={`tel:${SITE.tel[0]}`}>{SITE.phones[0]}</a><a href={`tel:${SITE.tel[1]}`}>{SITE.phones[1]}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
    </div>
    <div className="copy">© {new Date().getFullYear()} Craftin CNC Studio. All rights reserved.</div>
  </div></footer>
  <div className="float"><a href={`https://wa.me/${SITE.wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a><a className="c" href={`tel:${SITE.tel[0]}`}>Call</a></div>
</>); };

export default function App() {
  const [c, setC] = useState(DEFAULTS);
  useEffect(() => { fetchContent().then(setC); }, []);
  return (<Ctx.Provider value={c}>
    <TopBar /><Header />
    <main>
      <Hero />
      <div className="stats"><div className="wrap">{c.stats.map(([b, t], i) => <div key={i}><b>{b}</b>{t}</div>)}</div></div>
      <About /><Services />
      <Gallery id="murals" cls="alt" title="Sandstone murals" k="murals" prefix="mural" label="Stone mural" cta="Enquire about a mural" />
      <Gallery id="panels" title="Premium 3D MDF wall panels" k="panels" prefix="panel" label="3D wall panel" cta="Ask for the full catalogue" />
      <Gallery id="work" cls="alt" title="Our work" k="work" prefix="work" label="Our work" />
      <Serve /><Process /><Why /><Faq /><Band /><Contact />
    </main>
    <Footer />
  </Ctx.Provider>);
}
