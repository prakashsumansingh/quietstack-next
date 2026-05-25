"use client";
import { useState, useEffect, memo, useCallback } from "react";
import {
  Zap, Shield, Globe, Server, Bot, Cpu, ArrowRight, Check,
  ChevronDown, MessageCircle, Star, Menu, X, Cloud, Lock,
  Activity, Package, Mail, GitBranch, ExternalLink
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   BRAND & CONTACT  —  single source of truth
═══════════════════════════════════════════════════════════════ */
const WA_NUM  = "918285333326";
const WA_MSG  = encodeURIComponent("Hi! I'd like to host my project on QuietStack. Can you help me get started?");
const WA_URL  = `https://wa.me/${WA_NUM}?text=${WA_MSG}`;
const EMAIL_1 = "quitestact@gmail.com";
const EMAIL_2 = "quitestact@outlook.com";

/* ═══════════════════════════════════════════════════════════════
   DESIGN TOKENS
═══════════════════════════════════════════════════════════════ */
const T = {
  bg:     "#08080F",
  s1:     "rgba(255,255,255,0.04)",
  s2:     "rgba(255,255,255,0.07)",
  b1:     "rgba(255,255,255,0.08)",
  b2:     "rgba(255,255,255,0.16)",
  accent: "#22D3EE",
  ad:     "rgba(34,211,238,0.08)",
  ab:     "rgba(34,211,238,0.2)",
  purple: "#818CF8",
  pd:     "rgba(129,140,248,0.08)",
  wa:     "#22C55E",
  wad:    "rgba(34,197,94,0.08)",
  wab:    "rgba(34,197,94,0.2)",
  text:   "#EDEDF8",
  sub:    "#8A8AAC",
  dim:    "#505068",
  live:   "#4ADE80",
  build:  "#FBBF24",
};

/* ═══════════════════════════════════════════════════════════════
   DATA LAYER
═══════════════════════════════════════════════════════════════ */
const FEATURES = [
  { Icon: Cloud,    title: "Static Hosting",      desc: "Push code, go live in under a minute. No server config, no YAML, no guesswork." },
  { Icon: Package,  title: "Docker Deployment",   desc: "Ship any container. Health checks, restarts, and env vars handled automatically." },
  { Icon: Bot,      title: "Discord Bot Hosting", desc: "24/7 uptime with persistent storage and automatic crash recovery built in." },
  { Icon: Cpu,      title: "AI App Hosting",      desc: "Optimised for inference APIs and ML workloads. One command to go live." },
  { Icon: Globe,    title: "Global CDN",           desc: "Edge delivery from nodes worldwide. Fast load times for every visitor." },
  { Icon: Lock,     title: "Auto SSL & Privacy",  desc: "HTTPS on every deploy, issued automatically. We never log or share your traffic." },
  { Icon: Activity, title: "Uptime Monitoring",   desc: "Live status pages and instant alerts. Know about issues before your users do." },
  { Icon: Server,   title: "VPS Access",           desc: "Full-root VPS with fast NVMe storage. Hourly billing, no commitment." },
];

const PLANS = [
  {
    name: "Starter", price: "0",  sub: "Personal projects & portfolios",
    features: ["1 project", "1 GB storage", "Shared CDN", "Auto SSL", "Community support"],
    cta: "Start Free",    highlight: false,
  },
  {
    name: "Pro",     price: "12", sub: "For developers building seriously",
    features: ["10 projects", "20 GB storage", "Edge CDN", "Custom domains", "Docker", "Priority support", "Monitoring"],
    cta: "Get Pro",       highlight: true,
  },
  {
    name: "Creator", price: "29", sub: "Freelancers & active builders",
    features: ["Unlimited projects", "100 GB storage", "Global CDN", "AI hosting", "Discord bots", "WhatsApp support", "Custom SSL"],
    cta: "Go Creator",    highlight: false,
  },
  {
    name: "Startup", price: "79", sub: "Teams ready to grow",
    features: ["Everything in Creator", "VPS access", "Dedicated support", "Team seats", "Invoice billing", "Infra review"],
    cta: "Let's Talk",    highlight: false,
  },
];

const TESTIMONIALS = [
  { name: "Aryan Mehta",      role: "Indie Developer",     text: "Cut my cloud bill and the dashboard is clean enough that I actually look forward to deploying." },
  { name: "Sara Lindqvist",   role: "Startup Founder",     text: "WhatsApp at 2 AM when my app went down — reply in minutes. That kind of support is genuinely rare." },
  { name: "Dev Patel",        role: "AI Builder",          text: "Pushed my first container and it was live before I finished my coffee. No YAML, no guesswork." },
  { name: "Fatima Al-Hassan", role: "Freelance Developer", text: "Clean, reliable, honestly priced. It doesn't demand deep infra knowledge to use properly." },
  { name: "Marcus Chen",      role: "Discord Bot Dev",     text: "Multiple bots running for months. Crash recovery has saved me more times than I'd like to admit." },
  { name: "Priya Sharma",     role: "CS Student",          text: "The free tier is genuinely useful — real hosting for my portfolio, not a trial gimmick." },
];

const FAQS = [
  { q: "How quickly can I go live?",           a: "Most projects deploy in under two minutes. Connect your repo, select a framework, and we handle builds, caching, and SSL." },
  { q: "Are there hidden fees?",               a: "None. Flat monthly pricing — no bandwidth overages, no storage surprises. Your bill is the same number every month." },
  { q: "Do you support custom domains?",       a: "Yes, on Pro and above. Point your DNS to us and SSL is provisioned automatically within seconds." },
  { q: "Can I migrate from another host?",     a: "Creator and Startup customers get free migration support over WhatsApp. Most moves take under an hour." },
  { q: "How is my data kept private?",         a: "We don't log traffic or sell data. Your infrastructure is yours — we just keep it running reliably." },
  { q: "Do you support Docker containers?",    a: "Yes. Push any image and we deploy it. Volumes, networking, and env variables are fully configurable from the dashboard." },
];

const TERM_LINES = [
  { t: "$ qs deploy my-app",        c: "cmd"  },
  { t: "↗  Framework: Next.js 14",  c: "info" },
  { t: "✓  Build complete",         c: "ok"   },
  { t: "✓  SSL certificate issued", c: "ok"   },
  { t: "✓  CDN configured",         c: "ok"   },
  { t: "🚀  my-app.quietstack.app", c: "live" },
];

const DASHBOARD_PROJECTS = [
  { name: "my-startup",  domain: "my-startup.quietstack.app", branch: "main",    status: "live",      time: "2m ago"  },
  { name: "api-backend", domain: "api.quietstack.app",        branch: "main",    status: "live",      time: "18m ago" },
  { name: "discord-bot", domain: "bot.quietstack.app",        branch: "feat/v2", status: "deploying", time: "just now"},
];

/* ═══════════════════════════════════════════════════════════════
   SHARED ATOM COMPONENTS
═══════════════════════════════════════════════════════════════ */

/** Uppercase section label */
const Label = memo(({ children }) => (
  <p style={{ fontSize: 10.5, color: T.accent, fontWeight: 600, letterSpacing: "3px",
               textTransform: "uppercase", marginBottom: 12 }}>
    {children}
  </p>
));

/** Reusable section heading block */
type SectionHeadProps = {
  label?: string;
  title: string;
  sub?: string;
  left?: boolean;
};

const SectionHead = memo(({ label, title, sub, left = false }: SectionHeadProps) => (
  <div style={{ textAlign: left ? "left" : "center", marginBottom: 52 }}>
    {label && <Label>{label}</Label>}
    <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(26px,3.8vw,42px)",
                 fontWeight: 800, lineHeight: 1.12, letterSpacing: "-1.3px", color: T.text,
                 marginBottom: sub ? 14 : 0,
                 maxWidth: left ? "none" : 520, margin: left ? "0 0 14px" : "0 auto 14px" }}>
      {title}
    </h2>
    {sub && <p style={{ fontSize: 15.5, color: T.sub, lineHeight: 1.67,
                         maxWidth: left ? "none" : 480, margin: left ? "0" : "0 auto" }}>
      {sub}
    </p>}
  </div>
));

/** Primary gradient CTA button */
const PrimaryBtn = memo(({ href, onClick, children, large = false }) => {
  const s = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: large ? "14px 28px" : "10px 20px",
    borderRadius: 9, fontFamily: "inherit",
    fontSize: large ? 15 : 13.5, fontWeight: 500, cursor: "pointer",
    textDecoration: "none", border: "none",
    background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
    color: "#07070E",
    boxShadow: "0 4px 18px rgba(34,211,238,0.14)",
    transition: "opacity .15s ease, transform .15s ease",
  };
  const hIn  = e => { e.currentTarget.style.opacity = ".88"; e.currentTarget.style.transform = "translateY(-1px)"; };
  const hOut = e => { e.currentTarget.style.opacity = "1";   e.currentTarget.style.transform = "none"; };
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" style={s}
    onMouseEnter={hIn} onMouseLeave={hOut}>{children}</a>;
  return <button onClick={onClick} style={s} onMouseEnter={hIn} onMouseLeave={hOut}>{children}</button>;
});

/** Ghost secondary button */
const GhostBtn = memo(({ href, onClick, children, large = false }) => {
  const s = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: large ? "14px 22px" : "10px 18px",
    borderRadius: 9, fontFamily: "inherit",
    fontSize: large ? 15 : 13.5, fontWeight: 400, cursor: "pointer",
    textDecoration: "none",
    background: T.s1, border: `1px solid ${T.b1}`, color: T.text,
    transition: "background .15s ease, transform .15s ease",
  };
  const hIn  = e => { e.currentTarget.style.background = T.s2; e.currentTarget.style.transform = "translateY(-1px)"; };
  const hOut = e => { e.currentTarget.style.background = T.s1; e.currentTarget.style.transform = "none"; };
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" style={s}
    onMouseEnter={hIn} onMouseLeave={hOut}>{children}</a>;
  return <button onClick={onClick} style={s} onMouseEnter={hIn} onMouseLeave={hOut}>{children}</button>;
});

/* ═══════════════════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════════════════ */
const Navbar = memo(({ scrolled, menuOpen, setMenuOpen }) => {
  const go = useCallback(id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, [setMenuOpen]);

  return (
    <header role="banner" aria-label="Site header" style={{
      position: "fixed", inset: "0 0 auto 0", zIndex: 100, height: 56,
      display: "flex", alignItems: "center", padding: "0 clamp(20px,5vw,48px)",
      justifyContent: "space-between",
      background: scrolled ? "rgba(8,8,15,.92)" : "transparent",
      backdropFilter: scrolled ? "blur(16px) saturate(1.6)" : "none",
      borderBottom: `1px solid ${scrolled ? T.b1 : "transparent"}`,
      transition: "background .3s ease, border-color .3s ease",
      willChange: "background",
    }}>
      {/* Logo */}
      <a href="#" aria-label="QuietStack home" onClick={e => { e.preventDefault(); window.scrollTo({ top:0, behavior:"smooth" }); }}
        style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
        <div style={{ width: 28, height: 28, borderRadius: 7, flexShrink: 0,
                       background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
                       display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 12.5, color: "#07070E" }}>Q</span>
        </div>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: T.text, letterSpacing: "-.3px" }}>
          QuietStack
        </span>
      </a>

      {/* Desktop nav */}
      <nav aria-label="Main navigation" style={{ display: "flex", gap: 24 }}
        className="hide-on-mobile">
        {[["features","Features"],["pricing","Pricing"],["testimonials","Reviews"],["faq","FAQ"]].map(([id, label]) => (
          <button key={id} onClick={() => go(id)} aria-label={`Go to ${label} section`}
            style={{ background: "none", border: "none", fontSize: 13.5, color: T.sub,
                     cursor: "pointer", fontFamily: "inherit", padding: "4px 0",
                     transition: "color .15s" }}
            onMouseEnter={e => e.currentTarget.style.color = T.text}
            onMouseLeave={e => e.currentTarget.style.color = T.sub}>
            {label}
          </button>
        ))}
      </nav>

      {/* Right CTAs */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <PrimaryBtn href={WA_URL}>Get Started</PrimaryBtn>
        <button className="show-on-mobile" onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
          style={{ background: "none", border: "none", color: T.text, cursor: "pointer",
                   lineHeight: 0, padding: 4 }}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
});

/** Mobile slide-down menu */
const MobileMenu = memo(({ open, onNavigate }) => {
  if (!open) return null;
  return (
    <nav aria-label="Mobile navigation" className="show-on-mobile" style={{
      position: "fixed", top: 56, left: 0, right: 0, zIndex: 99,
      background: "rgba(8,8,15,.97)", backdropFilter: "blur(18px)",
      borderBottom: `1px solid ${T.b1}`,
      padding: "20px clamp(20px,5vw,48px)",
      display: "flex", flexDirection: "column", gap: 18,
    }}>
      {[["features","Features"],["pricing","Pricing"],["testimonials","Reviews"],["faq","FAQ"],["contact","Contact"]].map(([id, label]) => (
        <button key={id} onClick={() => onNavigate(id)}
          style={{ background: "none", border: "none", fontSize: 15, color: T.sub,
                   cursor: "pointer", fontFamily: "inherit", textAlign: "left", padding: "2px 0" }}>
          {label}
        </button>
      ))}
    </nav>
  );
});

/* ═══════════════════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════════════════ */
const Hero = memo(() => {
  const [lines, setLines]   = useState([]);
  const [done,  setDone]    = useState(false);

  useEffect(() => {
    let alive = true;
    const timers = TERM_LINES.map(({ t, c }, i) =>
      setTimeout(() => {
        if (!alive) return;
        setLines(prev => [...prev, { t, c }]);
        if (i === TERM_LINES.length - 1) setTimeout(() => alive && setDone(true), 220);
      }, i * 560 + 900)
    );
    return () => { alive = false; timers.forEach(clearTimeout); };
  }, []);

  return (
    <section aria-label="Hero" style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center",
      padding: "88px clamp(20px,5vw,48px) 72px", overflow: "hidden",
    }}>
      {/* Static background gradient — GPU-friendly, no animation */}
      <div aria-hidden style={{
        position: "absolute", top: "8%", left: "-4%",
        width: "52%", height: "68%", pointerEvents: "none",
        background: "radial-gradient(ellipse at 30% 40%, rgba(34,211,238,.05) 0%, transparent 62%)",
      }} />
      <div aria-hidden style={{
        position: "absolute", top: "22%", right: "-6%",
        width: "44%", height: "58%", pointerEvents: "none",
        background: "radial-gradient(ellipse at 70% 30%, rgba(129,140,248,.04) 0%, transparent 62%)",
      }} />

      <div style={{ display: "flex", alignItems: "center", gap: "clamp(40px,7vw,88px)",
                     maxWidth: 1200, margin: "0 auto", width: "100%", flexWrap: "wrap" }}>

        {/* ── Copy ── */}
        <div style={{ flex: "1 1 340px", minWidth: 0 }}>
          {/* Status badge */}
          <div className="hero-a1" style={{
            display: "inline-flex", alignItems: "center", gap: 7,
            background: T.ad, border: `1px solid ${T.ab}`,
            borderRadius: 20, padding: "5px 13px", marginBottom: 26,
          }}>
            <Zap size={11} color={T.accent} aria-hidden />
            <span style={{ fontSize: 11.5, color: T.accent, fontWeight: 500 }}>Public Beta — free to start</span>
          </div>

          <h1 className="hero-a2" style={{
            fontFamily: "'Syne',sans-serif",
            fontSize: "clamp(38px,5.8vw,66px)",
            fontWeight: 800, lineHeight: 1.08, letterSpacing: "-2px", color: T.text,
            marginBottom: 20,
          }}>
            Deploy anything.
            <br />
            <span style={{
              background: `linear-gradient(90deg, ${T.accent} 0%, ${T.purple} 100%)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              Zero complexity.
            </span>
          </h1>

          <p className="hero-a3" style={{ fontSize: 17, color: T.sub, lineHeight: 1.68,
                                           maxWidth: 440, marginBottom: 32 }}>
            Infrastructure for people who want to ship — not configure. Static sites, AI apps, Discord bots, Docker containers. One dashboard. One flat price.
          </p>

          <div className="hero-a4" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 22 }}>
            <PrimaryBtn href={WA_URL} large>
              Start deploying free <ArrowRight size={15} aria-hidden />
            </PrimaryBtn>
            <GhostBtn onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })} large>
              See features
            </GhostBtn>
          </div>

          <div className="hero-a5" style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            {["No credit card", "Live in 2 minutes", "Cancel anytime"].map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Check size={12} color={T.accent} aria-hidden />
                <span style={{ fontSize: 12.5, color: T.dim }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Terminal ── */}
        <div className="hero-a3" style={{ flex: "0 0 auto", width: "min(100%, 400px)" }}>
          <div style={{
            background: "rgba(255,255,255,0.025)",
            border: `1px solid ${T.b1}`, borderRadius: 15, overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,.45), 0 0 0 1px rgba(255,255,255,.03)",
          }}>
            {/* Title bar */}
            <div style={{ display: "flex", alignItems: "center", gap: 7,
                           padding: "10px 14px", borderBottom: `1px solid ${T.b1}`,
                           background: "rgba(255,255,255,.02)" }}>
              <div style={{ display: "flex", gap: 5 }} aria-hidden>
                {["#FF5F57","#FFBD2E","#27C840"].map(c => (
                  <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />
                ))}
              </div>
              <span style={{ fontSize: 11, color: T.dim, marginLeft: 4, fontFamily: "monospace" }}>
                ~/my-app — QuietStack CLI
              </span>
            </div>
            {/* Terminal body */}
            <div role="log" aria-label="Deployment terminal output"
              style={{ padding: "16px 14px", minHeight: 196,
                        fontFamily: "'Fira Code',monospace", fontSize: 12.5, lineHeight: 1.92 }}>
              {lines.map(({ t, c }, i) => (
                <div key={i} style={{ color: c === "cmd" ? T.text : c === "ok" ? T.live : c === "live" ? T.accent : T.sub }}>
                  {t}
                </div>
              ))}
              {!done && lines.length > 0 && (
                <span aria-hidden style={{ animation: "blink 1s step-end infinite", color: T.accent }}>█</span>
              )}
              {done && (
                <div style={{ marginTop: 12, padding: "8px 11px",
                               background: T.ad, border: `1px solid ${T.ab}`, borderRadius: 7,
                               fontSize: 11, color: T.accent }}>
                  ⚡ Deployed · SSL active · CDN live
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

/* ═══════════════════════════════════════════════════════════════
   CAPABILITY STRIP
═══════════════════════════════════════════════════════════════ */
const CapabilityStrip = memo(() => (
  <div style={{ borderTop: `1px solid ${T.b1}`, borderBottom: `1px solid ${T.b1}`,
                 padding: "15px clamp(20px,5vw,48px)" }}>
    <div style={{ maxWidth: 1200, margin: "0 auto",
                   display: "flex", alignItems: "center", justifyContent: "center",
                   gap: "clamp(12px,2.5vw,32px)", flexWrap: "wrap" }}>
      <span style={{ fontSize: 10.5, color: T.dim, letterSpacing: "2px", textTransform: "uppercase", whiteSpace: "nowrap" }}>
        Hosting for
      </span>
      {["Static Sites","APIs","Docker Apps","AI Models","Discord Bots","VPS Workloads"].map(n => (
        <span key={n} style={{ fontSize: 12.5, color: T.sub, opacity: .65 }}>{n}</span>
      ))}
    </div>
  </div>
));

/* ═══════════════════════════════════════════════════════════════
   PROBLEM
═══════════════════════════════════════════════════════════════ */
const Problem = memo(() => (
  <section aria-labelledby="problem-heading" style={{ padding: "clamp(64px,9vw,108px) clamp(20px,5vw,48px)", maxWidth: 1200, margin: "0 auto" }}>
    <div className="rv" style={{ textAlign: "center", marginBottom: 52 }}>
      <Label>The Problem</Label>
      <h2 id="problem-heading" style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(26px,3.8vw,42px)",
                  fontWeight: 800, lineHeight: 1.12, letterSpacing: "-1.3px", color: T.text,
                  maxWidth: 480, margin: "0 auto 14px" }}>
        Hosting shouldn't feel like a second job.
      </h2>
      <p style={{ fontSize: 15.5, color: T.sub, maxWidth: 440, margin: "0 auto", lineHeight: 1.67 }}>
        You started building to create — not to untangle configs, guess at pricing, and wait on support tickets.
      </p>
    </div>

    <div className="rv" style={{ display: "grid", gap: 12,
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
      {[
        { e: "💸", t: "Unpredictable billing",    d: "A $5 plan becomes $40 when bandwidth fees land at month end. Nobody tells you upfront." },
        { e: "🌀", t: "Configuration overload",   d: "Kubernetes, Nginx, Compose, load balancers — just to host a single project that works fine on your laptop." },
        { e: "🐌", t: "Slow deploys",             d: "8-minute pipelines. Servers on the other side of the world from your users. Stale cached pages." },
        { e: "🤖", t: "Support that isn't",       d: "Ticket submitted. Three days pass. A bot replies with a link to the FAQ page you already read." },
      ].map(({ e, t, d }) => (
        <div key={t} style={{ background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 13,
                               padding: "22px 20px", position: "relative", overflow: "hidden" }}>
          <div aria-hidden style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1,
                                     background: "linear-gradient(90deg, transparent, rgba(239,68,68,.25), transparent)" }} />
          <div style={{ fontSize: 24, marginBottom: 10 }} aria-hidden>{e}</div>
          <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700,
                        color: T.text, marginBottom: 8 }}>{t}</h3>
          <p style={{ fontSize: 13.5, color: T.sub, lineHeight: 1.62 }}>{d}</p>
        </div>
      ))}
    </div>
  </section>
));

/* ═══════════════════════════════════════════════════════════════
   THE QUIETSTACK WAY
═══════════════════════════════════════════════════════════════ */
const Solution = memo(() => (
  <section aria-labelledby="solution-heading" style={{ padding: "0 clamp(20px,5vw,48px) clamp(64px,9vw,96px)", maxWidth: 1200, margin: "0 auto" }}>
    <div className="rv" style={{ marginBottom: 44 }}>
      <Label>The QuietStack Way</Label>
      <h2 id="solution-heading" style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(26px,3.8vw,42px)",
                  fontWeight: 800, lineHeight: 1.12, letterSpacing: "-1.3px", color: T.text,
                  maxWidth: 500, marginBottom: 14 }}>
        Powerful infrastructure. Quiet by design.
      </h2>
      <p style={{ fontSize: 15.5, color: T.sub, maxWidth: 460, lineHeight: 1.67 }}>
        Everything modern hosting should be — fast, private, affordable, and backed by real humans.
      </p>
    </div>

    <div className="rv" style={{ display: "grid", gap: 12,
      gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))" }}>
      {[
        { Icon: Zap,           color: T.accent, bg: T.ad,  t: "Push. Deploy. Done.",      d: "Connect GitHub once. Every push auto-deploys. No YAML, no manual steps." },
        { Icon: MessageCircle, color: "#25D366", bg: T.wad, t: "Real humans, not tickets.", d: "WhatsApp support means instant replies from real people — not bots, not queues." },
        { Icon: Shield,        color: T.purple, bg: T.pd,  t: "Private by default.",       d: "We don't log traffic. We don't sell data. Your infrastructure stays yours." },
        { Icon: Globe,         color: T.accent, bg: T.ad,  t: "Fast for everyone.",        d: "Global edge delivery ensures low latency for your users, wherever they are." },
      ].map(({ Icon, color, bg, t, d }) => (
        <div key={t} style={{ background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 12, padding: "20px 18px" }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: bg,
                         display: "flex", alignItems: "center", justifyContent: "center",
                         marginBottom: 12 }} aria-hidden>
            <Icon size={16} color={color} />
          </div>
          <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 14.5, fontWeight: 700,
                        color: T.text, marginBottom: 7 }}>{t}</h3>
          <p style={{ fontSize: 13, color: T.sub, lineHeight: 1.62 }}>{d}</p>
        </div>
      ))}
    </div>
  </section>
));

/* ═══════════════════════════════════════════════════════════════
   DASHBOARD PREVIEW  ← New section
═══════════════════════════════════════════════════════════════ */
const DashboardPreview = memo(() => {
  const statusColor = s => s === "live" ? T.live : T.build;
  const statusDot   = s => s === "live" ? "●" : "↑";
  const statusLabel = s => s === "live" ? "Live" : "Deploying";

  return (
    <section aria-labelledby="dashboard-heading"
      style={{ padding: "clamp(64px,9vw,108px) clamp(20px,5vw,48px)", maxWidth: 1200, margin: "0 auto" }}>
      <div className="rv" style={{ textAlign: "center", marginBottom: 52 }}>
        <Label>The Dashboard</Label>
        <h2 id="dashboard-heading" style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(26px,3.8vw,42px)",
                    fontWeight: 800, lineHeight: 1.12, letterSpacing: "-1.3px", color: T.text,
                    maxWidth: 500, margin: "0 auto 14px" }}>
          A dashboard you'll actually use.
        </h2>
        <p style={{ fontSize: 15.5, color: T.sub, maxWidth: 440, margin: "0 auto", lineHeight: 1.67 }}>
          No cluttered menus. No confusing controls. Your projects, their status, and the things that matter.
        </p>
      </div>

      {/* Browser frame */}
      <div className="rv" style={{
        border: `1px solid ${T.b2}`, borderRadius: 16, overflow: "hidden",
        boxShadow: "0 32px 80px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.05)",
        maxWidth: 900, margin: "0 auto",
      }}>
        {/* Browser chrome */}
        <div style={{ background: "rgba(255,255,255,.04)", borderBottom: `1px solid ${T.b1}`,
                       padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", gap: 5 }} aria-hidden>
            {["#FF5F57","#FFBD2E","#27C840"].map(c => (
              <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <div style={{ background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 6,
                           padding: "4px 14px", fontSize: 11, color: T.dim, fontFamily: "monospace" }}>
              dashboard.quietstack.app
            </div>
          </div>
        </div>

        {/* Dashboard layout */}
        <div style={{ display: "flex", minHeight: 340, background: T.bg }}>

          {/* Sidebar */}
          <aside aria-label="Dashboard sidebar" style={{
            width: 180, borderRight: `1px solid ${T.b1}`, padding: "20px 0",
            flexShrink: 0, background: "rgba(255,255,255,.02)",
          }}>
            <div style={{ padding: "0 16px 20px", borderBottom: `1px solid ${T.b1}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <div style={{ width: 22, height: 22, borderRadius: 6,
                               background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
                               display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 10, color: "#07070E" }}>Q</span>
                </div>
                <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, color: T.text }}>QuietStack</span>
              </div>
            </div>
            <nav aria-label="Dashboard navigation" style={{ padding: "16px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
              {[
                { label: "Projects",    active: true  },
                { label: "Deployments", active: false },
                { label: "Domains",     active: false },
                { label: "Analytics",   active: false },
                { label: "Settings",    active: false },
              ].map(({ label, active }) => (
                <div key={label} style={{
                  padding: "7px 8px", borderRadius: 7, fontSize: 12.5,
                  color: active ? T.text : T.sub,
                  background: active ? T.s2 : "transparent",
                  cursor: "default",
                }}>
                  {label}
                </div>
              ))}
            </nav>
          </aside>

          {/* Main content */}
          <main style={{ flex: 1, padding: "22px 20px", minWidth: 0, overflowX: "auto" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 14.5, fontWeight: 700, color: T.text, marginBottom: 2 }}>
                  Projects
                </h3>
                <p style={{ fontSize: 11.5, color: T.dim }}>3 deployments active</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6,
                             background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
                             borderRadius: 7, padding: "6px 12px", cursor: "default" }}>
                <span style={{ fontSize: 11.5, fontWeight: 600, color: "#07070E" }}>+ New Project</span>
              </div>
            </div>

            {/* Project rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {DASHBOARD_PROJECTS.map(({ name, domain, branch, status, time }) => (
                <div key={name} style={{
                  background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 10,
                  padding: "14px 16px",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  gap: 12, flexWrap: "wrap",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: T.s2,
                                   border: `1px solid ${T.b1}`,
                                   display: "flex", alignItems: "center", justifyContent: "center",
                                   flexShrink: 0 }}>
                      <span style={{ fontSize: 14 }}>{name.includes("discord") ? "🤖" : name.includes("api") ? "⚡" : "🌐"}</span>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
                      <div style={{ fontSize: 11, color: T.dim, marginTop: 2 }}>{domain}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <GitBranch size={11} color={T.dim} aria-hidden />
                      <span style={{ fontSize: 11, color: T.dim, fontFamily: "monospace" }}>{branch}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5,
                                   background: status === "live" ? "rgba(74,222,128,.08)" : "rgba(251,191,36,.08)",
                                   border: `1px solid ${status === "live" ? "rgba(74,222,128,.2)" : "rgba(251,191,36,.2)"}`,
                                   borderRadius: 20, padding: "3px 9px" }}>
                      <span style={{ fontSize: 10, color: statusColor(status) }}>{statusDot(status)}</span>
                      <span style={{ fontSize: 11, fontWeight: 500, color: statusColor(status) }}>{statusLabel(status)}</span>
                    </div>
                    <span style={{ fontSize: 11, color: T.dim }}>{time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Deploy log */}
            <div style={{ marginTop: 16, padding: "12px 14px",
                           background: "rgba(34,211,238,.04)", border: `1px solid ${T.ab}`,
                           borderRadius: 9 }}>
              <p style={{ fontSize: 11, color: T.dim, marginBottom: 6, fontFamily: "monospace" }}>
                Last deployment · discord-bot · feat/v2
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {["Build complete","SSL issued","CDN configured","🚀 Going live"].map((step, i) => (
                  <div key={step} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <span style={{ fontSize: 10, color: i < 3 ? T.live : T.build }}>
                      {i < 3 ? "✓" : "↑"}
                    </span>
                    <span style={{ fontSize: 11, color: i < 3 ? T.sub : T.build }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
});

/* ═══════════════════════════════════════════════════════════════
   FEATURES
═══════════════════════════════════════════════════════════════ */
const Features = memo(() => (
  <section id="features" aria-labelledby="features-heading"
    style={{ padding: "clamp(64px,9vw,108px) clamp(20px,5vw,48px)", maxWidth: 1200, margin: "0 auto" }}>
    <div className="rv">
      <SectionHead
        label="Everything included"
        title={<span id="features-heading">One platform. Every use case.</span>}
        sub="Static sites to AI apps, Discord bots to VPS workloads. QuietStack has the infrastructure for all of it."
      />
    </div>
    <div className="rv" style={{ display: "grid", gap: 12,
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
      {FEATURES.map(({ Icon, title, desc }) => (
        <article key={title} style={{ background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 13, padding: "22px 18px",
                          transition: "transform .22s ease, border-color .22s ease", cursor: "default" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = T.ab; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none";             e.currentTarget.style.borderColor = T.b1; }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: T.ad,
                         display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }} aria-hidden>
            <Icon size={16} color={T.accent} />
          </div>
          <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 14.5, fontWeight: 700, color: T.text, marginBottom: 7 }}>{title}</h3>
          <p style={{ fontSize: 13, color: T.sub, lineHeight: 1.62 }}>{desc}</p>
        </article>
      ))}
    </div>
  </section>
));

/* ═══════════════════════════════════════════════════════════════
   PERFORMANCE
═══════════════════════════════════════════════════════════════ */
const Performance = memo(() => (
  <section aria-labelledby="perf-heading"
    style={{ padding: "0 clamp(20px,5vw,48px) clamp(64px,9vw,96px)", maxWidth: 1200, margin: "0 auto" }}>
    <div className="rv">
      <SectionHead
        label="Infrastructure"
        title={<span id="perf-heading">Fast by default. Not by accident.</span>}
        sub="Automatic compression, caching, and edge delivery on every deploy. Zero extra configuration."
      />
    </div>
    <div className="rv" style={{ display: "grid", gap: 12,
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", marginBottom: 12 }}>
      {[
        { v: "< 90s",   l: "Time to deploy",      s: "From push to live" },
        { v: "< 100ms", l: "Global latency",       s: "Edge-first routing" },
        { v: "99.9%",   l: "Uptime (Pro+)",        s: "Monitored continuously" },
        { v: "Flat",    l: "Predictable pricing",  s: "No surprise charges" },
      ].map(({ v, l, s }) => (
        <div key={l} style={{ background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 13,
                               padding: "26px 20px", textAlign: "center" }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(26px,4vw,38px)",
                         fontWeight: 800, letterSpacing: "-1.5px",
                         background: `linear-gradient(160deg, ${T.text} 0%, ${T.sub} 100%)`,
                         WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {v}
          </div>
          <div style={{ fontSize: 13, color: T.text, fontWeight: 500, marginTop: 6 }}>{l}</div>
          <div style={{ fontSize: 11.5, color: T.dim, marginTop: 3 }}>{s}</div>
        </div>
      ))}
    </div>
    <div className="rv" style={{ background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 13,
                                   padding: "20px 22px", display: "flex", alignItems: "center",
                                   gap: 18, flexWrap: "wrap" }}>
      <div style={{ width: 38, height: 38, borderRadius: 9, background: T.ad, flexShrink: 0,
                     display: "flex", alignItems: "center", justifyContent: "center" }} aria-hidden>
        <Zap size={17} color={T.accent} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontFamily: "'Syne',sans-serif", fontSize: 14.5, fontWeight: 700, color: T.text, marginBottom: 5 }}>
          Automatic performance on every deploy
        </p>
        <p style={{ fontSize: 13, color: T.sub, lineHeight: 1.58 }}>
          Brotli compression, HTTP/3, smart cache headers, and image optimisation applied without any config. Your Lighthouse score improves by default.
        </p>
      </div>
    </div>
  </section>
));

/* ═══════════════════════════════════════════════════════════════
   PRICING
═══════════════════════════════════════════════════════════════ */
const Pricing = memo(() => (
  <section id="pricing" aria-labelledby="pricing-heading"
    style={{ padding: "clamp(64px,9vw,108px) clamp(20px,5vw,48px)", maxWidth: 1200, margin: "0 auto" }}>
    <div className="rv">
      <SectionHead
        label="Pricing"
        title={<><span id="pricing-heading">Honest pricing.</span> <span style={{ color: T.sub }}>No surprises.</span></>}
        sub="Flat monthly fees. No bandwidth overages. No storage surprises. What you see is what you pay, every month."
      />
    </div>
    <div className="rv" style={{ display: "grid", gap: 12, alignItems: "end",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
      {PLANS.map(({ name, price, sub, features: pf, cta, highlight }) => (
        <article key={name} style={{
          background: highlight ? "rgba(34,211,238,.04)" : T.s1,
          border: `1px solid ${highlight ? T.ab : T.b1}`,
          borderRadius: 15, padding: "26px 20px", position: "relative", overflow: "hidden",
          transition: "transform .22s ease",
        }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "none"}>
          {highlight && (
            <div aria-hidden style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2,
                                       background: `linear-gradient(90deg, ${T.accent}, ${T.purple})` }} />
          )}
          {highlight && (
            <div style={{ position: "absolute", top: 14, right: 14,
                           background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
                           borderRadius: 20, padding: "2px 9px", fontSize: 9.5, fontWeight: 600, color: "#07070E" }}
              aria-label="Most popular plan">
              POPULAR
            </div>
          )}
          <div style={{ fontSize: 11, fontWeight: 700, color: highlight ? T.accent : T.dim,
                         letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10 }}>{name}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 3, marginBottom: 4 }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,3.5vw,36px)",
                            fontWeight: 800, letterSpacing: "-1px", color: T.text }}>${price}</span>
            <span style={{ fontSize: 13, color: T.sub }}>/mo</span>
          </div>
          <p style={{ fontSize: 12.5, color: T.sub, marginBottom: 18 }}>{sub}</p>
          <div style={{ borderTop: `1px solid ${T.b1}`, paddingTop: 16, marginBottom: 20 }}>
            {pf.map(f => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 9 }}>
                <Check size={12} color={highlight ? T.accent : T.dim} aria-hidden />
                <span style={{ fontSize: 13, color: highlight ? T.text : T.sub }}>{f}</span>
              </div>
            ))}
          </div>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"
            aria-label={`${cta} — ${name} plan`}
            style={{
              display: "block", textAlign: "center", textDecoration: "none",
              padding: "11px 16px", borderRadius: 8, fontSize: 13.5, fontWeight: 500,
              background: highlight ? `linear-gradient(135deg, ${T.accent}, ${T.purple})` : T.s2,
              color: highlight ? "#07070E" : T.text,
              border: highlight ? "none" : `1px solid ${T.b1}`,
              transition: "opacity .15s ease",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = ".8"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
            {cta}
          </a>
        </article>
      ))}
    </div>
  </section>
));

/* ═══════════════════════════════════════════════════════════════
   TESTIMONIALS
═══════════════════════════════════════════════════════════════ */
const Testimonials = memo(() => (
  <section id="testimonials" aria-labelledby="reviews-heading"
    style={{ padding: "0 clamp(20px,5vw,48px) clamp(64px,9vw,108px)", maxWidth: 1200, margin: "0 auto" }}>
    <div className="rv">
      <SectionHead
        label="Builders and creators"
        title={<span id="reviews-heading">They made the switch.</span>}
      />
    </div>
    <div className="rv" style={{ display: "grid", gap: 12,
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
      {TESTIMONIALS.map(({ name, role, text }) => (
        <article key={name} style={{ background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 13, padding: "22px 20px",
                          transition: "transform .22s ease" }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "none"}>
          <div style={{ display: "flex", marginBottom: 12 }} aria-label="5 out of 5 stars">
            {Array(5).fill(null).map((_, i) => <Star key={i} size={12} color="#FBBF24" fill="#FBBF24" aria-hidden />)}
          </div>
          <blockquote style={{ fontSize: 13.5, color: T.text, lineHeight: 1.68, marginBottom: 18, fontStyle: "normal" }}>
            "{text}"
          </blockquote>
          <footer style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: T.ad,
                           border: `1px solid ${T.ab}`, display: "flex", alignItems: "center",
                           justifyContent: "center", flexShrink: 0 }} aria-hidden>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: T.accent }}>{name[0]}</span>
            </div>
            <div>
              <cite style={{ fontSize: 13, fontWeight: 600, color: T.text, fontStyle: "normal" }}>{name}</cite>
              <div style={{ fontSize: 11.5, color: T.dim }}>{role}</div>
            </div>
          </footer>
        </article>
      ))}
    </div>
  </section>
));

/* ═══════════════════════════════════════════════════════════════
   FAQ
═══════════════════════════════════════════════════════════════ */
const FAQ = memo(() => {
  const [open, setOpen] = useState(null);
  const toggle = useCallback(i => setOpen(prev => prev === i ? null : i), []);

  return (
    <section id="faq" aria-labelledby="faq-heading"
      style={{ padding: "clamp(64px,9vw,108px) clamp(20px,5vw,48px)", maxWidth: 680, margin: "0 auto" }}>
      <div className="rv">
        <SectionHead label="FAQs" title={<span id="faq-heading">Every question answered.</span>} />
      </div>
      <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {FAQS.map(({ q, a }, i) => (
          <div key={i}>
            <button onClick={() => toggle(i)} aria-expanded={open === i}
              aria-controls={`faq-answer-${i}`} id={`faq-question-${i}`}
              style={{
                width: "100%", padding: "16px 18px",
                background: T.s1, border: `1px solid ${open === i ? T.ab : T.b1}`,
                borderRadius: open === i ? "10px 10px 0 0" : 10,
                color: T.text, fontSize: 14.5, fontWeight: 500, textAlign: "left",
                cursor: "pointer", fontFamily: "inherit",
                display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
                transition: "border-color .15s ease",
              }}>
              {q}
              <ChevronDown size={15} color={T.sub} aria-hidden
                style={{ transform: open === i ? "rotate(180deg)" : "none",
                          transition: "transform .28s ease", flexShrink: 0 }} />
            </button>
            {open === i && (
              <div id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-question-${i}`}
                style={{ background: T.ad, border: `1px solid ${T.ab}`,
                          borderTop: "none", borderRadius: "0 0 10px 10px", padding: "14px 18px" }}>
                <p style={{ fontSize: 13.5, color: T.sub, lineHeight: 1.68 }}>{a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
});

/* ═══════════════════════════════════════════════════════════════
   FINAL CTA
═══════════════════════════════════════════════════════════════ */
const CTA = memo(() => (
  <section id="contact" aria-labelledby="cta-heading"
    style={{ padding: "0 clamp(20px,5vw,48px) clamp(64px,9vw,96px)", maxWidth: 1200, margin: "0 auto" }}>
    <div className="rv" style={{
      background: T.s1, border: `1px solid ${T.b1}`, borderRadius: 22,
      padding: "clamp(48px,7vw,80px) clamp(24px,6vw,60px)", textAlign: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div aria-hidden style={{
        position: "absolute", top: "-30%", left: "50%", transform: "translateX(-50%)",
        width: "65%", height: "80%", pointerEvents: "none",
        background: "radial-gradient(ellipse at 50% 0%, rgba(34,211,238,.06) 0%, transparent 60%)",
      }} />
      <Label>Get Started</Label>
      <h2 id="cta-heading" style={{ fontFamily: "'Syne',sans-serif",
                  fontSize: "clamp(28px,5vw,52px)", fontWeight: 800, lineHeight: 1.1,
                  letterSpacing: "-1.8px", color: T.text, maxWidth: 560, margin: "0 auto 16px" }}>
        Your next deploy should be your easiest.
      </h2>
      <p style={{ fontSize: 16, color: T.sub, maxWidth: 400, margin: "0 auto 36px", lineHeight: 1.65 }}>
        Join builders and creators who stopped fighting infrastructure and started shipping.
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 24 }}>
        <PrimaryBtn href={WA_URL} large>
          <MessageCircle size={16} aria-hidden /> Chat on WhatsApp
        </PrimaryBtn>
        <GhostBtn href={WA_URL} large>
          Deploy for free <ArrowRight size={14} aria-hidden />
        </GhostBtn>
      </div>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 7,
                     background: T.wad, border: `1px solid ${T.wab}`,
                     borderRadius: 20, padding: "6px 14px" }}>
        <MessageCircle size={12} color="#22C55E" aria-hidden />
        <span style={{ fontSize: 12, color: "#22C55E", fontWeight: 500 }}>
          Real person responds — usually within minutes
        </span>
      </div>
    </div>
  </section>
));

/* ═══════════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════════ */
const Footer = memo(() => (
  <footer role="contentinfo" style={{ borderTop: `1px solid ${T.b1}`,
              padding: "48px clamp(20px,5vw,48px) 32px", maxWidth: 1200, margin: "0 auto" }}>
    <div style={{ display: "flex", justifyContent: "space-between", gap: "clamp(32px,4vw,56px)",
                   marginBottom: 40, flexWrap: "wrap" }}>

      {/* Brand + contact */}
      <div style={{ maxWidth: 240 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, flexShrink: 0,
                         background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
                         display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 11.5, color: "#07070E" }}>Q</span>
          </div>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15.5, color: T.text }}>QuietStack</span>
        </div>
        <p style={{ fontSize: 13, color: T.sub, lineHeight: 1.65, marginBottom: 18 }}>
          Modern hosting for developers, creators, and startup teams.
        </p>

        {/* Contact details */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 7,
                      fontSize: 13, color: "#22C55E", textDecoration: "none",
                      fontWeight: 500, transition: "opacity .15s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = ".7"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            aria-label="Chat on WhatsApp">
            <MessageCircle size={13} aria-hidden /> +91 8285 333 326
          </a>
          <a href={`mailto:${EMAIL_1}`}
            style={{ display: "inline-flex", alignItems: "center", gap: 7,
                      fontSize: 12.5, color: T.sub, textDecoration: "none",
                      transition: "color .15s" }}
            onMouseEnter={e => e.currentTarget.style.color = T.text}
            onMouseLeave={e => e.currentTarget.style.color = T.sub}
            aria-label="Email support">
            <Mail size={12} aria-hidden /> {EMAIL_1}
          </a>
          <a href={`mailto:${EMAIL_2}`}
            style={{ display: "inline-flex", alignItems: "center", gap: 7,
                      fontSize: 12.5, color: T.sub, textDecoration: "none",
                      transition: "color .15s" }}
            onMouseEnter={e => e.currentTarget.style.color = T.text}
            onMouseLeave={e => e.currentTarget.style.color = T.sub}
            aria-label="Alternate support email">
            <Mail size={12} aria-hidden /> {EMAIL_2}
          </a>
          <div style={{ marginTop: 6, padding: "8px 12px", background: T.s1,
                         border: `1px solid ${T.b1}`, borderRadius: 8 }}>
            <p style={{ fontSize: 10.5, color: T.dim, lineHeight: 1.6 }}>
              Coming soon{" "}
              <span style={{ color: T.accent, fontWeight: 500 }}>hello@quietstack.in</span>
              <br />
              <span style={{ color: T.accent, fontWeight: 500 }}>support@quietstack.in</span>
            </p>
          </div>
        </div>
      </div>

      {/* Link columns */}
      {[
        { h: "Product",   ls: ["Features","Pricing","Status","Changelog"] },
        { h: "Resources", ls: ["Docs","Blog","Templates","Community"] },
        { h: "Company",   ls: ["About","Privacy Policy","Terms of Service","Contact"] },
      ].map(({ h, ls }) => (
        <div key={h}>
          <p style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 700,
                       color: T.text, letterSpacing: "1.2px", textTransform: "uppercase",
                       marginBottom: 16 }}>{h}</p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {ls.map(l => (
              <li key={l} style={{ marginBottom: 10 }}>
                <a href="#" style={{ fontSize: 13, color: T.dim, textDecoration: "none",
                                      transition: "color .15s" }}
                  onMouseEnter={e => e.currentTarget.style.color = T.sub}
                  onMouseLeave={e => e.currentTarget.style.color = T.dim}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div style={{ borderTop: `1px solid ${T.b1}`, paddingTop: 20,
                   display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
      <p style={{ fontSize: 12, color: T.dim }}>© 2025 QuietStack Technologies. All rights reserved.</p>
      <p style={{ fontSize: 12, color: T.dim }}>Built for developers who ship.</p>
    </div>
  </footer>
));

/* ═══════════════════════════════════════════════════════════════
   FLOATING WHATSAPP BUTTON
═══════════════════════════════════════════════════════════════ */
const WhatsAppFloat = memo(() => (
  <a href={WA_URL} target="_blank" rel="noopener noreferrer"
    aria-label="Chat with QuietStack support on WhatsApp"
    style={{
      position: "fixed", bottom: 22, right: 22, zIndex: 9999,
      width: 50, height: 50, borderRadius: "50%",
      background: "#25D366",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 4px 20px rgba(37,211,102,.35), 0 2px 8px rgba(0,0,0,.3)",
      textDecoration: "none",
      transition: "transform .18s ease, box-shadow .18s ease",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.07)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(37,211,102,.45)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(37,211,102,.35)"; }}>
    <MessageCircle size={22} color="#fff" fill="#fff" aria-hidden />
  </a>
));

/* ═══════════════════════════════════════════════════════════════
   MOBILE STICKY CTA BAR  ← New component
═══════════════════════════════════════════════════════════════ */
const MobileStickyCTA = memo(() => (
  <div className="show-on-mobile" role="complementary" aria-label="Mobile quick actions"
    style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 90,
      padding: "12px 16px 16px",
      background: "rgba(8,8,15,.96)", backdropFilter: "blur(16px)",
      borderTop: `1px solid ${T.b1}`,
      display: "flex", gap: 10,
    }}>
    <a href={WA_URL} target="_blank" rel="noopener noreferrer"
      aria-label="Start a WhatsApp conversation with QuietStack"
      style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        padding: "12px 16px", borderRadius: 10, textDecoration: "none", fontSize: 14, fontWeight: 600,
        background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`, color: "#07070E",
      }}>
      <Zap size={15} aria-hidden /> Start for free
    </a>
    <a href={WA_URL} target="_blank" rel="noopener noreferrer"
      aria-label="Message us on WhatsApp"
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
        padding: "12px 16px", borderRadius: 10, textDecoration: "none", fontSize: 14, fontWeight: 500,
        background: "#25D366", color: "#fff",
      }}>
      <MessageCircle size={15} aria-hidden /> Chat
    </a>
  </div>
));

/* ═══════════════════════════════════════════════════════════════
   ROOT APP  —  wires scroll-reveal + state
═══════════════════════════════════════════════════════════════ */
export default function QuietStackApp() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection Observer for .rv elements
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("rv-vis"); }),
      { threshold: 0.07, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleNavigate = useCallback(id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  return (
    <div lang="en" style={{ fontFamily: "'DM Sans',sans-serif", background: T.bg, color: T.text,
                              minHeight: "100vh", overflowX: "hidden" }}>

      {/* ── Global styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #08080F; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 4px; }

        @keyframes fadeUp  { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        @keyframes blink   { 0%,100% { opacity:1; } 50% { opacity:0; } }

        /* Hero entrance stagger */
        .hero-a1 { animation: fadeUp .7s cubic-bezier(.16,1,.3,1) both; }
        .hero-a2 { animation: fadeUp .7s .1s  cubic-bezier(.16,1,.3,1) both; }
        .hero-a3 { animation: fadeUp .7s .2s  cubic-bezier(.16,1,.3,1) both; }
        .hero-a4 { animation: fadeUp .7s .3s  cubic-bezier(.16,1,.3,1) both; }
        .hero-a5 { animation: fadeUp .7s .42s cubic-bezier(.16,1,.3,1) both; }

        /* Scroll reveal */
        .rv     { opacity:0; transform:translateY(14px); transition: opacity .5s ease, transform .5s ease; }
        .rv-vis { opacity:1; transform:none; }

        /* Responsive visibility */
        @media (max-width: 767px) {
          .hide-on-mobile { display: none !important; }
          /* Add bottom padding for mobile sticky bar */
          body { padding-bottom: 76px; }
        }
        @media (min-width: 768px) {
          .show-on-mobile { display: none !important; }
        }

        /* Focus ring for keyboard nav */
        :focus-visible { outline: 2px solid rgba(34,211,238,.6); outline-offset: 3px; border-radius: 4px; }

        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          .hero-a1, .hero-a2, .hero-a3, .hero-a4, .hero-a5,
          .rv { animation: none !important; opacity: 1 !important; transform: none !important; transition: none !important; }
        }
      `}</style>

      {/* ── Layout ── */}
      <Navbar scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu open={menuOpen} onNavigate={handleNavigate} />

      <main id="main-content">
        <Hero />
        <CapabilityStrip />
        <Problem />
        <Solution />
        <DashboardPreview />
        <Features />
        <Performance />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>

      <Footer />
      <WhatsAppFloat />
      <MobileStickyCTA />
    </div>
  );
}