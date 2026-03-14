import { useState, useRef, useEffect, useCallback } from "react";

/* ─── DESIGN TOKENS ──────────────────────────────────────────── */
const C = {
  blue:    "#1877f2",
  blueDk:  "#1565d8",
  blueLt:  "#e7f0fd",
  bg:      "#f0f2f5",
  white:   "#ffffff",
  border:  "#dde1e7",
  text1:   "#1c1e21",
  text2:   "#444950",
  text3:   "#8a8d91",
  red:     "#e02d3c",
  green:   "#16a34a",
  greenLt: "#edfdf5",
};

const S = {
  cardSh: "0 2px 8px rgba(0,0,0,.08),0 8px 32px rgba(0,0,0,.07)",
  btnSh:  "0 2px 12px rgba(24,119,242,.35)",
};

/* ─── GLOBAL STYLES (injected once) ─────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-font-smoothing: antialiased; }
  body { font-family: 'Inter', system-ui, sans-serif; background: #f0f2f5; color: #1c1e21; min-height: 100vh; }
  button { font-family: inherit; cursor: pointer; }
  svg { display: block; flex-shrink: 0; }
  input, select, textarea { font-family: inherit; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  @keyframes rot { to { transform: rotate(360deg); } }
  @keyframes prog { from { width:0; } to { width:100%; } }
  @keyframes toastIn { from { transform:translateY(60px); opacity:0; } to { transform:translateY(0); opacity:1; } }
`;

/* ─── SVG ICONS ──────────────────────────────────────────────── */
const Icon = ({ id, size = 16, color = "currentColor", style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    style={{ display: "block", flexShrink: 0, ...style }}>
    {PATHS[id]}
  </svg>
);

const PATHS = {
  layers:  <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
  user:    <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
  shield:  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  phone:   <><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>,
  mail:    <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
  lock:    <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
  bldg:    <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
  tag:     <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>,
  map:     <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
  hash:    <><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></>,
  grid:    <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
  eye:     <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
  eyeOff:  <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>,
  check:   <polyline points="20 6 9 17 4 12"/>,
  arrR:    <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
  arrL:    <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
  invoice: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
  chart:   <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
  users:   <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  info:    <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
  task:    <><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></>,
};

/* ─── VALIDATION ─────────────────────────────────────────────── */
const isPhone = v => /^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s/g, ""));
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/* ─── REUSABLE COMPONENTS ────────────────────────────────────── */

// TopBar
const TopBar = () => (
  <nav style={{
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    height: 60, background: C.white,
    borderBottom: `1px solid ${C.border}`,
    display: "flex", alignItems: "center", padding: "0 32px",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 9, background: C.blue,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon id="layers" size={20} color="#fff" />
      </div>
      <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700, color: C.text1, letterSpacing: "-.3px" }}>
        OPERON <span style={{ color: C.blue }}>One</span>
      </span>
    </div>
  </nav>
);

// Card wrapper
const Card = ({ children, style = {} }) => (
  <div style={{
    background: C.white, borderRadius: 16, boxShadow: S.cardSh,
    padding: "28px 28px 24px", width: "100%", maxWidth: 396,
    animation: "fadeUp .32s cubic-bezier(.2,.8,.4,1) both",
    ...style,
  }}>
    {children}
  </div>
);

// CardHeader
const CardHd = ({ title, sub, badge }) => (
  <div style={{ marginBottom: 22 }}>
    <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: 22, fontWeight: 700, color: C.text1, marginBottom: 4, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
      {title}{badge}
    </h2>
    <p style={{ fontSize: 13.5, color: C.text3, lineHeight: 1.55 }}>{sub}</p>
  </div>
);

// RolePill
const RolePill = ({ label, icon, staff }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 5,
    fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em",
    textTransform: "uppercase", padding: "3px 9px", borderRadius: 20,
    background: staff ? "#fff4ec" : C.blueLt,
    color: staff ? "#c05a0e" : C.blue,
  }}>
    <Icon id={icon} size={11} color={staff ? "#c05a0e" : C.blue} /> {label}
  </span>
);

// FormGroup + Input
const FG = ({ label, opt, children, error }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: C.text2, marginBottom: 6 }}>
      {label} {opt && <span style={{ fontWeight: 400, color: C.text3 }}>{opt}</span>}
    </label>
    {children}
    {error && <div style={{ color: C.red, fontSize: 11.5, marginTop: 4 }}>{error}</div>}
  </div>
);

// Input with icon prefix
const IcoInput = ({ icon, error, rightEl, ...props }) => (
  <div style={{ position: "relative" }}>
    <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.text3, pointerEvents: "none" }}>
      <Icon id={icon} size={15} color={C.text3} />
    </div>
    <input
      {...props}
      style={{
        width: "100%", padding: "11px 14px 11px 38px",
        border: `1.5px solid ${error ? C.red : C.border}`,
        borderRadius: 8,
        fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.text1,
        background: C.white, outline: "none",
        transition: "border-color .18s, box-shadow .18s",
        paddingRight: rightEl ? 40 : 14,
        ...props.style,
      }}
      onFocus={e => { e.target.style.borderColor = C.blue; e.target.style.boxShadow = `0 0 0 3px rgba(24,119,242,.12)`; }}
      onBlur={e => { e.target.style.borderColor = error ? C.red : C.border; e.target.style.boxShadow = "none"; }}
    />
    {rightEl}
  </div>
);

// Password input with show/hide
const PwInput = ({ id, error, ...props }) => {
  const [show, setShow] = useState(false);
  return (
    <IcoInput
      {...props}
      icon="lock"
      type={show ? "text" : "password"}
      error={error}
      rightEl={
        <button
          type="button"
          onClick={() => setShow(s => !s)}
          style={{
            position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", padding: 5, cursor: "pointer",
            color: C.text3, borderRadius: 5, display: "flex", alignItems: "center",
            transition: "color .15s",
          }}
          onMouseEnter={e => e.currentTarget.style.color = C.blue}
          onMouseLeave={e => e.currentTarget.style.color = C.text3}
          title={show ? "Hide password" : "Show password"}
        >
          <Icon id={show ? "eyeOff" : "eye"} size={16} />
        </button>
      }
    />
  );
};

// Select with icon
const IcoSelect = ({ icon, children, error, ...props }) => (
  <div style={{ position: "relative" }}>
    <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.text3, pointerEvents: "none", zIndex: 1 }}>
      <Icon id={icon} size={15} color={C.text3} />
    </div>
    <select
      {...props}
      style={{
        width: "100%", padding: "11px 36px 11px 38px",
        border: `1.5px solid ${error ? C.red : C.border}`, borderRadius: 8,
        fontFamily: "'Inter', sans-serif", fontSize: 14, color: props.value ? C.text1 : C.text3,
        background: C.white, outline: "none", appearance: "none",
        transition: "border-color .18s, box-shadow .18s", cursor: "pointer",
        ...props.style,
      }}
      onFocus={e => { e.target.style.borderColor = C.blue; e.target.style.boxShadow = `0 0 0 3px rgba(24,119,242,.12)`; }}
      onBlur={e => { e.target.style.borderColor = error ? C.red : C.border; e.target.style.boxShadow = "none"; }}
    >
      {children}
    </select>
    <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
      <svg width="10" height="6" viewBox="0 0 10 6" fill={C.text3}><path d="M1 1l4 4 4-4"/></svg>
    </div>
  </div>
);

// Button
const Btn = ({ variant = "blue", children, style = {}, ...props }) => {
  const variants = {
    blue:    { background: C.blue, color: "#fff", boxShadow: S.btnSh, border: "none" },
    ghost:   { background: C.white, color: C.text2, border: `1.5px solid ${C.border}` },
    outBlue: { background: C.blueLt, color: C.blue, border: `1.5px solid rgba(24,119,242,.2)` },
  };
  const [hov, setHov] = useState(false);
  const hovStyles = {
    blue:    { background: C.blueDk, boxShadow: "0 4px 16px rgba(24,119,242,.45)" },
    ghost:   { borderColor: C.blue, color: C.blue, background: C.blueLt },
    outBlue: { background: "#d6e8fc" },
  };
  return (
    <button
      {...props}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        width: "100%", padding: "12px 18px",
        borderRadius: 8, fontSize: 14, fontWeight: 700, letterSpacing: ".01em",
        transition: "all .18s", lineHeight: 1, cursor: "pointer",
        ...variants[variant],
        ...(hov ? hovStyles[variant] : {}),
        ...style,
      }}
    >
      {children}
    </button>
  );
};

// Divider
const Divider = ({ label = "or" }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0", color: C.text3, fontSize: 12.5, fontWeight: 500 }}>
    <div style={{ flex: 1, height: 1, background: C.border }} />
    {label}
    <div style={{ flex: 1, height: 1, background: C.border }} />
  </div>
);

// Checkbox row
const CBRow = ({ id, label, checked, onChange }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 9, marginBottom: 14 }}>
    <input type="checkbox" id={id} checked={checked} onChange={onChange} style={{ width: 15, height: 15, marginTop: 2, accentColor: C.blue, flexShrink: 0, cursor: "pointer" }} />
    <label htmlFor={id} style={{ fontSize: 12.5, color: C.text3, lineHeight: 1.55, cursor: "pointer" }}>{label}</label>
  </div>
);

// Info bar
const InfoBar = ({ children, variant = "blue" }) => {
  const styles = {
    blue:  { background: C.blueLt, border: `1px solid rgba(24,119,242,.2)`, color: "#1558c0" },
    green: { background: C.greenLt, border: `1px solid rgba(22,163,74,.2)`, color: "#156534" },
  };
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, borderRadius: 8, padding: "12px 14px", marginBottom: 18, ...styles[variant] }}>
      <Icon id={variant === "green" ? "check" : "info"} size={15} color={styles[variant].color} style={{ flexShrink: 0, marginTop: 1 }} />
      <p style={{ fontSize: 12.5, lineHeight: 1.55 }}>{children}</p>
    </div>
  );
};

// OTP Input
const OTPInput = ({ value, onChange }) => {
  const refs = useRef([]);
  const digits = value.split("");

  const handleChange = (e, idx) => {
    const v = e.target.value.replace(/\D/g, "").slice(-1);
    const arr = [...digits.map(d => d || "")];
    while (arr.length < 6) arr.push("");
    arr[idx] = v;
    onChange(arr.join(""));
    if (v && idx < 5) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
      const arr = [...digits.map(d => d || "")];
      while (arr.length < 6) arr.push("");
      arr[idx - 1] = "";
      onChange(arr.join(""));
    }
  };

  return (
    <div style={{ display: "flex", gap: 8 }}>
      {[0,1,2,3,4,5].map(i => (
        <input
          key={i}
          ref={el => refs.current[i] = el}
          type="text"
          maxLength={1}
          value={digits[i] || ""}
          onChange={e => handleChange(e, i)}
          onKeyDown={e => handleKeyDown(e, i)}
          style={{
            flex: 1, padding: "12px 4px", textAlign: "center",
            fontSize: 20, fontWeight: 700, letterSpacing: 1,
            border: `1.5px solid ${C.border}`, borderRadius: 8,
            outline: "none", fontFamily: "'Inter', sans-serif",
            transition: "border-color .18s, box-shadow .18s",
          }}
          onFocus={e => { e.target.style.borderColor = C.blue; e.target.style.boxShadow = `0 0 0 3px rgba(24,119,242,.12)`; }}
          onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = "none"; }}
        />
      ))}
    </div>
  );
};

// Password Strength Bar
const StrengthBar = ({ value }) => {
  const score = [value.length >= 8, /[A-Z]/.test(value), /[0-9]/.test(value), /[^A-Za-z0-9]/.test(value)].filter(Boolean).length;
  const colors = ["#dc2626","#e67e22","#eab308","#16a34a"];
  return (
    <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
      {[1,2,3,4].map(i => (
        <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= score ? colors[score - 1] : C.border, transition: "background .25s" }} />
      ))}
    </div>
  );
};

// Step Indicator
const Steps = ({ current }) => {
  const steps = ["Your Info", "Business", "Verify"];
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 22 }}>
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <div key={i} style={{ display: "contents" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, flex: 1 }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                border: `2px solid ${done || active ? C.blue : C.border}`,
                background: done || active ? C.blue : C.white,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700, color: done || active ? "#fff" : C.text3,
                transition: "all .25s",
              }}>
                {done ? <Icon id="check" size={12} color="#fff" /> : n}
              </div>
              <span style={{ fontSize: 10.5, fontWeight: 600, color: active ? C.blue : C.text3 }}>{label}</span>
            </div>
            {i < 2 && (
              <div style={{ flex: 1, height: 2, background: done ? C.blue : C.border, marginBottom: 15, transition: "background .25s" }} />
            )}
          </div>
        );
      })}
    </div>
  );
};

// Toast
const Toast = ({ msg, type }) => {
  if (!msg) return null;
  const bg = type === "ok" ? C.green : type === "er" ? C.red : C.text1;
  return (
    <div style={{
      position: "fixed", bottom: 22, right: 22, zIndex: 9999,
      background: bg, color: "#fff",
      padding: "11px 18px", borderRadius: 9,
      fontSize: 13, fontWeight: 500,
      boxShadow: "0 8px 24px rgba(0,0,0,.18)",
      animation: "toastIn .3s cubic-bezier(.2,.8,.35,1) both",
      maxWidth: 340,
    }}>
      {msg}
    </div>
  );
};

// Back link
const BackLink = ({ onClick }) => (
  <div style={{ textAlign: "center" }}>
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      fontSize: 13, fontWeight: 500, color: C.text3,
      cursor: "pointer", marginTop: 12, background: "none", border: "none",
      transition: "color .15s",
    }}
    onMouseEnter={e => e.currentTarget.style.color = C.blue}
    onMouseLeave={e => e.currentTarget.style.color = C.text3}
    >
      <Icon id="arrL" size={13} /> Back to home
    </button>
  </div>
);

// Loading spinner inline
const Spinner = () => (
  <div style={{ width: 15, height: 15, border: "2px solid rgba(255,255,255,.35)", borderTopColor: "#fff", borderRadius: "50%", animation: "rot .65s linear infinite" }} />
);

// Page footer
const PageFoot = () => (
  <p style={{ textAlign: "center", marginTop: 16, fontSize: 11.5, color: C.text3, lineHeight: 1.8 }}>
    <a href="#" style={{ color: C.text3 }}>Privacy</a> · <a href="#" style={{ color: C.text3 }}>Terms</a> · <a href="#" style={{ color: C.text3 }}>Help</a><br />© 2024 OPERON One
  </p>
);

// Centered logo mark (used on auth pages)
const AuthLogo = () => (
  <div style={{ textAlign: "center", marginBottom: 20 }}>
    <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: 14, background: C.blue, boxShadow: S.btnSh, marginBottom: 12 }}>
      <Icon id="layers" size={26} color="#fff" />
    </div>
    <div style={{ fontFamily: "'Sora',sans-serif", fontSize: 22, fontWeight: 800, color: C.text1 }}>
      OPERON <span style={{ color: C.blue }}>One</span>
    </div>
  </div>
);

// Role tile for home page
const RoleTile = ({ icon, title, sub, onClick }) => {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 14,
        border: `1.5px solid ${hov ? C.blue : C.border}`,
        borderRadius: 12, padding: "14px 16px", cursor: "pointer",
        transition: "all .18s", background: hov ? C.blueLt : C.white,
        width: "100%", textAlign: "left", marginBottom: 10,
      }}>
      <div style={{ width: 42, height: 42, borderRadius: 10, background: C.blueLt, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon id={icon} size={20} color={C.blue} />
      </div>
      <div>
        <strong style={{ display: "block", fontSize: 14, fontWeight: 600, color: C.text1, marginBottom: 2 }}>{title}</strong>
        <span style={{ fontSize: 12, color: C.text3 }}>{sub}</span>
      </div>
      <div style={{ marginLeft: "auto", color: C.text3, transition: "transform .18s", transform: hov ? "translateX(3px)" : "none" }}>
        <Icon id="arrR" size={16} />
      </div>
    </button>
  );
};

/* ══════════════════════════════════════════════════════════════
   PAGE COMPONENTS
══════════════════════════════════════════════════════════════ */

// ── HOME ─────────────────────────────────────────────────────
const HomePage = ({ nav }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: 420, padding: "112px 24px 48px" }}>
    <AuthLogo />
    <Card>
      <CardHd title="Sign in to your workspace" sub="Select your role to continue." />
      <RoleTile icon="shield" title="Admin / Owner" sub="Full business access and controls" onClick={() => nav("admin-login")} />
      <RoleTile icon="user" title="Employee / Staff" sub="Access your assigned workspace" onClick={() => nav("emp-login")} />
      <Divider label="New to OPERON One?" />
      <Btn variant="outBlue" onClick={() => nav("signup")}>Create a Business Account — Free</Btn>
    </Card>
    <PageFoot />
  </div>
);

// ── ADMIN LOGIN ───────────────────────────────────────────────
const AdminLoginPage = ({ nav, toast }) => {
  const [step, setStep] = useState(1);
  const [mob, setMob] = useState("");
  const [email, setEmail] = useState("");
  const [rem, setRem] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [cd, setCd] = useState(0);
  const cdRef = useRef(null);

  const startCD = useCallback(() => {
    setCd(30);
    clearInterval(cdRef.current);
    cdRef.current = setInterval(() => setCd(s => { if (s <= 1) { clearInterval(cdRef.current); return 0; } return s - 1; }), 1000);
  }, []);

  const sendOTP = () => {
    if (!isPhone(mob)) { setErrors({ mob: "Please enter a valid 10-digit mobile number." }); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      toast("OTP sent to " + mob);
      startCD();
    }, 1400);
  };

  const verify = () => {
    if (otp === "123456") { nav("success", { title: "Welcome back, Admin.", msg: "Your OPERON One admin workspace is loading…" }); toast("Signed in successfully.", "ok"); }
    else setErrors({ otp: "Incorrect OTP. Please try again." });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: 420, padding: "112px 24px 48px" }}>
      <AuthLogo />
      <Card>
        <CardHd
          title="Admin Login"
          sub="Enter your registered mobile number. We'll send an OTP to verify."
          badge={<RolePill label="Admin" icon="shield" />}
        />
        {step === 1 && (
          <>
            <FG label="Mobile Number" error={errors.mob}>
              <IcoInput icon="phone" type="tel" placeholder="+91 98765 43210" value={mob} onChange={e => setMob(e.target.value)} maxLength={14} error={errors.mob} />
            </FG>
            <FG label="Business Email" opt="(optional)">
              <IcoInput icon="mail" type="email" placeholder="owner@business.com" value={email} onChange={e => setEmail(e.target.value)} />
            </FG>
            <CBRow id="adm-rem" label="Keep me signed in on this device for 30 days" checked={rem} onChange={e => setRem(e.target.checked)} />
            <Btn onClick={sendOTP} style={{ gap: 10 }}>
              {loading ? <><span>Sending…</span><Spinner /></> : "Send OTP"}
            </Btn>
          </>
        )}
        {step === 2 && (
          <>
            <InfoBar>OTP sent to <strong>{mob}</strong>. Valid for 5 minutes.</InfoBar>
            <FG label="Enter 6-digit OTP" error={errors.otp}>
              <OTPInput value={otp} onChange={setOtp} />
            </FG>
            <Btn onClick={verify}>Verify &amp; Sign In</Btn>
            <Btn variant="ghost" style={{ marginTop: 10, fontSize: 13 }} onClick={() => { toast("OTP resent successfully."); startCD(); }}>
              Resend OTP {cd > 0 && <span style={{ fontWeight: 400, color: C.text3 }}>({cd}s)</span>}
            </Btn>
          </>
        )}
        <Divider />
        <Btn variant="ghost" onClick={() => nav("emp-login")}>Sign in as Employee</Btn>
        <p style={{ textAlign: "center", marginTop: 18, fontSize: 13, color: C.text3 }}>
          No account? <span style={{ color: C.blue, fontWeight: 600, cursor: "pointer" }} onClick={() => nav("signup")}>Create one free</span>
        </p>
      </Card>
      <BackLink onClick={() => nav("home")} />
    </div>
  );
};

// ── EMPLOYEE LOGIN ────────────────────────────────────────────
const EmpLoginPage = ({ nav, toast }) => {
  const [step, setStep] = useState(1);
  const [biz, setBiz] = useState("");
  const [mob, setMob] = useState("");
  const [pw, setPw] = useState("");
  const [rem, setRem] = useState(false);
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});

  const login = () => {
    const e = {};
    if (!biz.trim()) e.biz = "Enter the Business ID provided by your admin.";
    if (!isPhone(mob)) e.mob = "Please enter a valid mobile number.";
    if (!pw.trim()) e.pw = "Password is required.";
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    toast("Verifying credentials…");
    setTimeout(() => { setStep(2); toast("OTP sent for two-factor verification."); }, 1200);
  };

  const verify = () => {
    if (otp === "123456") { nav("success", { title: "Welcome to your workspace.", msg: "Loading your OPERON One employee dashboard…" }); toast("Signed in successfully.", "ok"); }
    else setErrors({ otp: "Incorrect OTP. Please try again." });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: 420, padding: "112px 24px 48px" }}>
      <AuthLogo />
      <Card>
        <CardHd
          title="Employee Login"
          sub="Enter your Business ID and credentials provided by your admin."
          badge={<RolePill label="Staff" icon="user" staff />}
        />
        {step === 1 && (
          <>
            <FG label="Business ID" error={errors.biz}>
              <IcoInput icon="bldg" type="text" placeholder="BIZ-XXXXXX" value={biz} onChange={e => setBiz(e.target.value.toUpperCase())} error={errors.biz} style={{ textTransform: "uppercase", letterSpacing: ".05em" }} />
            </FG>
            <FG label="Mobile Number" error={errors.mob}>
              <IcoInput icon="phone" type="tel" placeholder="+91 98765 43210" value={mob} onChange={e => setMob(e.target.value)} maxLength={14} error={errors.mob} />
            </FG>
            <FG label="Password" error={errors.pw}>
              <PwInput placeholder="Enter your password" value={pw} onChange={e => setPw(e.target.value)} error={errors.pw} />
            </FG>
            <CBRow id="emp-rem" label="Stay signed in on this device" checked={rem} onChange={e => setRem(e.target.checked)} />
            <Btn onClick={login}>Sign In</Btn>
          </>
        )}
        {step === 2 && (
          <>
            <InfoBar>Two-factor verification required. OTP sent to your registered mobile number.</InfoBar>
            <FG label="Enter 6-digit OTP" error={errors.otp}>
              <OTPInput value={otp} onChange={setOtp} />
            </FG>
            <Btn onClick={verify}>Verify &amp; Enter Workspace</Btn>
            <Btn variant="ghost" style={{ marginTop: 10, fontSize: 13 }} onClick={() => toast("OTP resent successfully.")}>Resend OTP</Btn>
          </>
        )}
        <Divider />
        <Btn variant="ghost" onClick={() => nav("admin-login")}>Sign in as Admin / Owner</Btn>
      </Card>
      <BackLink onClick={() => nav("home")} />
    </div>
  );
};

// ── SIGN UP ───────────────────────────────────────────────────
const SignupPage = ({ nav, toast }) => {
  const [step, setStep] = useState(1);
  const [f, setF] = useState({ fn: "", ln: "", mob: "", em: "", pw: "", bn: "", bt: "", st: "", pin: "", gst: "", ag: false, otp: "" });
  const [errors, setErrors] = useState({});
  const upd = (k, v) => setF(p => ({ ...p, [k]: v }));

  const next1 = () => {
    const e = {};
    if (!f.fn.trim()) e.fn = "Required.";
    if (!f.ln.trim()) e.ln = "Required.";
    if (!isPhone(f.mob)) e.mob = "Enter a valid 10-digit mobile number.";
    if (!isEmail(f.em)) e.em = "Enter a valid email address.";
    if (f.pw.length < 8) e.pw = "Password must be at least 8 characters.";
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({}); setStep(2);
  };

  const next2 = () => {
    const e = {};
    if (!f.bn.trim()) e.bn = "Business name is required.";
    if (!f.bt) e.bt = "Please select a business type.";
    if (!f.st) e.st = "Required.";
    if (!/^\d{6}$/.test(f.pin)) e.pin = "Valid 6-digit PIN required.";
    if (!f.ag) e.ag = "You must agree to the terms to continue.";
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    toast("Creating your account…");
    setTimeout(() => { setStep(3); toast("Account created. Verify your mobile.", "ok"); }, 1300);
  };

  const verify = () => {
    if (f.otp === "123456") { nav("success", { title: "Your business is ready.", msg: "Welcome to OPERON One. Setting up your workspace…" }); toast("Account verified.", "ok"); }
    else setErrors({ otp: "Incorrect OTP. Use 123456 for demo." });
  };

  const STATES = ["Maharashtra","Delhi","Karnataka","Tamil Nadu","Gujarat","Rajasthan","West Bengal","Telangana","Other"];
  const TYPES  = ["Sole Proprietorship","Partnership","Private Limited (Pvt. Ltd.)","LLP","One Person Company","Other"];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: 460, padding: "112px 24px 48px" }}>
      <AuthLogo />
      <Card style={{ maxWidth: 440 }}>
        <CardHd title="Create an Account" sub="Join 1,200+ Indian businesses on OPERON One." />
        <Steps current={step} />

        {step === 1 && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <FG label="First Name" error={errors.fn}>
                <IcoInput icon="user" type="text" placeholder="Rajesh" value={f.fn} onChange={e => upd("fn", e.target.value)} error={errors.fn} />
              </FG>
              <FG label="Last Name" error={errors.ln}>
                <IcoInput icon="user" type="text" placeholder="Sharma" value={f.ln} onChange={e => upd("ln", e.target.value)} error={errors.ln} />
              </FG>
            </div>
            <FG label="Mobile Number" error={errors.mob}>
              <IcoInput icon="phone" type="tel" placeholder="+91 98765 43210" value={f.mob} onChange={e => upd("mob", e.target.value)} maxLength={14} error={errors.mob} />
            </FG>
            <FG label="Email Address" error={errors.em}>
              <IcoInput icon="mail" type="email" placeholder="you@business.com" value={f.em} onChange={e => upd("em", e.target.value)} error={errors.em} />
            </FG>
            <FG label="Password" error={errors.pw}>
              <PwInput placeholder="Minimum 8 characters" value={f.pw} onChange={e => upd("pw", e.target.value)} error={errors.pw} />
              <StrengthBar value={f.pw} />
            </FG>
            <Btn onClick={next1} style={{ gap: 8 }}>Continue <Icon id="arrR" size={14} color="#fff" /></Btn>
            <p style={{ textAlign: "center", marginTop: 18, fontSize: 13, color: C.text3 }}>
              Already have an account? <span style={{ color: C.blue, fontWeight: 600, cursor: "pointer" }} onClick={() => nav("admin-login")}>Sign in</span>
            </p>
          </>
        )}

        {step === 2 && (
          <>
            <FG label="Business Name" error={errors.bn}>
              <IcoInput icon="bldg" type="text" placeholder="Sharma Enterprises" value={f.bn} onChange={e => upd("bn", e.target.value)} error={errors.bn} />
            </FG>
            <FG label="Business Type" error={errors.bt}>
              <IcoSelect icon="grid" value={f.bt} onChange={e => upd("bt", e.target.value)} error={errors.bt}>
                <option value="">Select type…</option>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </IcoSelect>
            </FG>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <FG label="State" error={errors.st}>
                <IcoSelect icon="map" value={f.st} onChange={e => upd("st", e.target.value)} error={errors.st}>
                  <option value="">Select…</option>
                  {STATES.map(s => <option key={s}>{s}</option>)}
                </IcoSelect>
              </FG>
              <FG label="PIN Code" error={errors.pin}>
                <IcoInput icon="hash" type="text" placeholder="400001" value={f.pin} onChange={e => upd("pin", e.target.value)} maxLength={6} error={errors.pin} />
              </FG>
            </div>
            <FG label="GST Number" opt="(optional — add later)">
              <IcoInput icon="tag" type="text" placeholder="22AAAAA0000A1Z5" value={f.gst} onChange={e => upd("gst", e.target.value.toUpperCase())} maxLength={15} style={{ textTransform: "uppercase", letterSpacing: ".05em" }} />
            </FG>
            <CBRow id="su-ag" label={<>I agree to the <a href="#" style={{ color: C.blue, fontWeight: 600 }}>Terms of Service</a> and <a href="#" style={{ color: C.blue, fontWeight: 600 }}>Privacy Policy</a></>} checked={f.ag} onChange={e => upd("ag", e.target.checked)} />
            {errors.ag && <div style={{ color: C.red, fontSize: 11.5, marginTop: -8, marginBottom: 12 }}>{errors.ag}</div>}
            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="ghost" style={{ flex: ".4" }} onClick={() => setStep(1)}><Icon id="arrL" size={13} /> Back</Btn>
              <Btn style={{ flex: 1 }} onClick={next2}>Create Account</Btn>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <InfoBar variant="green"><strong>Account created.</strong> Verify your mobile to activate your workspace.</InfoBar>
            <FG label="Enter 6-digit OTP" error={errors.otp}>
              <OTPInput value={f.otp} onChange={v => upd("otp", v)} />
            </FG>
            <Btn onClick={verify}>Verify &amp; Enter OPERON One</Btn>
            <Btn variant="ghost" style={{ marginTop: 10, fontSize: 13 }} onClick={() => toast("OTP resent successfully.")}>Resend OTP</Btn>
          </>
        )}
      </Card>
      <BackLink onClick={() => nav("home")} />
    </div>
  );
};

// ── SUCCESS ───────────────────────────────────────────────────
const SuccessPage = ({ nav, data }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: 420, padding: "112px 24px 48px" }}>
    <div style={{
      background: C.white, borderRadius: 16, boxShadow: S.cardSh,
      padding: "48px 40px", width: "100%", textAlign: "center",
      animation: "fadeUp .32s cubic-bezier(.2,.8,.4,1) both",
    }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.blueLt, border: `2px solid rgba(24,119,242,.25)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
        <Icon id="check" size={28} color={C.blue} />
      </div>
      <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: 24, fontWeight: 700, color: C.text1, marginBottom: 8 }}>{data?.title || "You're in."}</h2>
      <p style={{ fontSize: 14, color: C.text3, lineHeight: 1.6, marginBottom: 24 }}>{data?.msg || "Redirecting you to your OPERON One workspace…"}</p>
      <div style={{ background: C.border, borderRadius: 4, height: 4, overflow: "hidden", marginBottom: 24 }}>
        <div style={{ height: "100%", background: C.blue, borderRadius: 4, animation: "prog 3s linear forwards" }} />
      </div>
      <Btn variant="ghost" style={{ fontSize: 13 }} onClick={() => nav("home")}>Back to Login</Btn>
    </div>
    <p style={{ textAlign: "center", marginTop: 16, fontSize: 11.5, color: C.text3, lineHeight: 1.8 }}>
      <a href="#" style={{ color: C.text3 }}>Privacy</a> · <a href="#" style={{ color: C.text3 }}>Terms</a> · © 2024 OPERON One
    </p>
  </div>
);

/* ══════════════════════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const [pageData, setPageData] = useState(null);
  const [toastState, setToastState] = useState({ msg: "", type: "" });
  const toastRef = useRef(null);

  // Inject global styles
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = GLOBAL_CSS;
    document.head.appendChild(el);
    return () => el.remove();
  }, []);

  const nav = (p, data = null) => { setPage(p); setPageData(data); };

  const toast = useCallback((msg, type = "") => {
    setToastState({ msg, type });
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToastState({ msg: "", type: "" }), 3200);
  }, []);

  const PAGES = {
    "home":        <HomePage nav={nav} />,
    "admin-login": <AdminLoginPage nav={nav} toast={toast} />,
    "emp-login":   <EmpLoginPage nav={nav} toast={toast} />,
    "signup":      <SignupPage nav={nav} toast={toast} />,
    "success":     <SuccessPage nav={nav} data={pageData} />,
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      <TopBar />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        {PAGES[page]}
      </div>
      <Toast msg={toastState.msg} type={toastState.type} />
    </div>
  );
}
