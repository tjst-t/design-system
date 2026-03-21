import { useState, useRef } from "react"

// ── Design Tokens ─────────────────────────────────────────────
const T = {
  bg: "#ffffff", bgSubtle: "#f9f9f8", bgMuted: "#f2f1ef",
  border: "#e8e7e5", borderStrong: "#d0cecc",
  text: "#1a1917", textSec: "#706e6b", textTer: "#a09e9b",
  accent: "#6e7fc4", accentHover: "#5768ad", accentSubtle: "#f4f5fb", accentBorder: "#d4d8ef",
  success: "#5c9e7e", successSubtle: "#f3f9f6", successBorder: "#c1ddd1",
  warning: "#b08a3e", warningSubtle: "#fdf8ee", warningBorder: "#e8d4a0",
  danger:  "#c06060", dangerSubtle:  "#fdf3f3", dangerBorder:  "#e8bfbf",
  shadowMd: "0 1px 4px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
  shadowLg: "0 4px 12px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)",
  font: "'Geist', 'Noto Sans JP', system-ui, sans-serif",
}

function Section({ title, children }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: T.textTer, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 14, paddingBottom: 8, borderBottom: `1px solid ${T.border}` }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function Label({ children, sub }) {
  return (
    <div style={{ marginBottom: 6 }}>
      <span style={{ fontSize: 12, fontWeight: 500, color: T.textSec }}>{children}</span>
      {sub && <span style={{ fontSize: 11, color: T.textTer, marginLeft: 6 }}>{sub}</span>}
    </div>
  )
}

function Toggle({ checked, onChange, disabled, size = "md" }) {
  const w = size === "sm" ? 28 : 36
  const h = size === "sm" ? 16 : 20
  const knob = size === "sm" ? 10 : 14
  const offset = 3
  return (
    <button
      onClick={() => !disabled && onChange(!checked)}
      style={{
        width: w, height: h, borderRadius: 9999,
        background: checked ? T.accent : T.border,
        border: "none", cursor: disabled ? "not-allowed" : "pointer",
        position: "relative", transition: "background 0.18s",
        opacity: disabled ? 0.45 : 1, flexShrink: 0,
        boxShadow: checked ? `0 0 0 2px ${T.accentSubtle}` : "none",
      }}
    >
      <div style={{
        position: "absolute", top: offset, borderRadius: "50%",
        width: knob, height: knob, background: "#fff",
        left: checked ? w - knob - offset : offset,
        transition: "left 0.18s",
        boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
      }} />
    </button>
  )
}

function Checkbox({ checked, onChange, indeterminate, disabled, label }) {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1 }}>
      <div
        onClick={() => !disabled && onChange(!checked)}
        style={{
          width: 16, height: 16, borderRadius: 4, flexShrink: 0,
          border: `1.5px solid ${checked || indeterminate ? T.accent : T.borderStrong}`,
          background: checked || indeterminate ? T.accent : T.bg,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.12s", cursor: "pointer",
        }}
      >
        {indeterminate && !checked && (
          <div style={{ width: 8, height: 2, background: "#fff", borderRadius: 1 }} />
        )}
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {label && <span style={{ fontSize: 13, color: T.text }}>{label}</span>}
    </label>
  )
}

function Radio({ checked, onChange, label, disabled }) {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1 }}>
      <div
        onClick={() => !disabled && onChange()}
        style={{
          width: 16, height: 16, borderRadius: "50%", flexShrink: 0,
          border: `1.5px solid ${checked ? T.accent : T.borderStrong}`,
          background: T.bg, display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.12s", cursor: "pointer",
        }}
      >
        {checked && <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.accent }} />}
      </div>
      {label && <span style={{ fontSize: 13, color: T.text }}>{label}</span>}
    </label>
  )
}

function Slider({ value, onChange, min = 0, max = 100, step = 1, disabled }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div style={{ position: "relative", height: 20, display: "flex", alignItems: "center" }}>
      <div style={{ position: "relative", flex: 1, height: 4, borderRadius: 9999, background: T.bgMuted, border: `1px solid ${T.border}` }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${pct}%`, background: T.accent, borderRadius: 9999, transition: "width 0.05s" }} />
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        disabled={disabled}
        onChange={e => onChange(Number(e.target.value))}
        style={{ position: "absolute", width: "100%", height: 20, opacity: 0, cursor: disabled ? "not-allowed" : "pointer", margin: 0 }}
      />
      <div style={{
        position: "absolute", left: `calc(${pct}% - 8px)`,
        width: 16, height: 16, borderRadius: "50%",
        background: T.bg, border: `2px solid ${T.accent}`,
        boxShadow: T.shadowMd, transition: "left 0.05s", pointerEvents: "none",
      }} />
    </div>
  )
}

function Input({ label, placeholder, hint, error, type = "text", prefix, suffix, disabled }) {
  const [f, setF] = useState(false)
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: T.textSec }}>{label}</label>}
      <div style={{
        display: "flex", alignItems: "center",
        borderRadius: 6, border: `1px solid ${error ? T.danger : f ? T.accent : T.border}`,
        background: disabled ? T.bgSubtle : T.bg,
        boxShadow: f && !error ? `0 0 0 3px ${T.accentSubtle}` : "none",
        transition: "all 0.12s", overflow: "hidden",
      }}>
        {prefix && <div style={{ padding: "0 10px", fontSize: 13, color: T.textTer, background: T.bgSubtle, borderRight: `1px solid ${T.border}`, alignSelf: "stretch", display: "flex", alignItems: "center" }}>{prefix}</div>}
        <input type={type} placeholder={placeholder} disabled={disabled} onFocus={() => setF(true)} onBlur={() => setF(false)} style={{ flex: 1, padding: "7px 10px", fontSize: 13, border: "none", background: "transparent", color: T.text, outline: "none", fontFamily: "inherit", cursor: disabled ? "not-allowed" : "text" }} />
        {suffix && <div style={{ padding: "0 10px", fontSize: 12, color: T.textTer, borderLeft: `1px solid ${T.border}`, alignSelf: "stretch", display: "flex", alignItems: "center" }}>{suffix}</div>}
      </div>
      {(hint || error) && <span style={{ fontSize: 11, color: error ? T.danger : T.textTer }}>{error || hint}</span>}
    </div>
  )
}

function Select({ label, options, value, onChange }) {
  const [f, setF] = useState(false)
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: T.textSec }}>{label}</label>}
      <div style={{ position: "relative" }}>
        <select value={value} onChange={e => onChange(e.target.value)} onFocus={() => setF(true)} onBlur={() => setF(false)} style={{ width: "100%", padding: "7px 32px 7px 10px", fontSize: 13, borderRadius: 6, border: `1px solid ${f ? T.accent : T.border}`, background: T.bg, color: T.text, outline: "none", fontFamily: "inherit", cursor: "pointer", appearance: "none", boxShadow: f ? `0 0 0 3px ${T.accentSubtle}` : "none", transition: "all 0.12s" }}>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <div style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: T.textTer, fontSize: 10 }}>▼</div>
      </div>
    </div>
  )
}

function Textarea({ label, placeholder, hint, rows = 3 }) {
  const [f, setF] = useState(false)
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: T.textSec }}>{label}</label>}
      <textarea placeholder={placeholder} rows={rows} onFocus={() => setF(true)} onBlur={() => setF(false)} style={{ padding: "7px 10px", fontSize: 13, borderRadius: 6, border: `1px solid ${f ? T.accent : T.border}`, background: T.bg, color: T.text, outline: "none", fontFamily: "inherit", resize: "vertical", boxShadow: f ? `0 0 0 3px ${T.accentSubtle}` : "none", transition: "all 0.12s", lineHeight: 1.6 }} />
      {hint && <span style={{ fontSize: 11, color: T.textTer }}>{hint}</span>}
    </div>
  )
}

function Btn({ variant = "primary", size = "md", children, disabled, icon }) {
  const [h, setH] = useState(false)
  const sz = { sm: { padding: "5px 10px", fontSize: 12 }, md: { padding: "7px 14px", fontSize: 13 }, lg: { padding: "9px 18px", fontSize: 14 } }[size]
  const v = {
    primary:   { bg: h ? T.accentHover : T.accent, text: "#fff", border: "transparent" },
    secondary: { bg: h ? T.bgMuted : T.bgSubtle, text: T.text, border: T.border },
    ghost:     { bg: h ? T.bgMuted : "transparent", text: T.textSec, border: "transparent" },
    danger:    { bg: h ? "#a04848" : T.danger, text: "#fff", border: "transparent" },
    outline:   { bg: "transparent", text: T.accent, border: T.accentBorder },
  }[variant]
  return (
    <button onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} disabled={disabled} style={{ ...sz, borderRadius: 6, fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 6, background: v.bg, color: v.text, border: `1px solid ${v.border}`, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1, transition: "all 0.12s", fontFamily: "inherit", letterSpacing: "-0.01em" }}>
      {icon && <span style={{ fontSize: 12 }}>{icon}</span>}{children}
    </button>
  )
}

function Badge({ variant = "default", children }) {
  const s = {
    default: { bg: T.bgMuted, text: T.textSec, border: T.border },
    success: { bg: T.successSubtle, text: T.success, border: T.successBorder },
    warning: { bg: T.warningSubtle, text: T.warning, border: T.warningBorder },
    danger:  { bg: T.dangerSubtle, text: T.danger, border: T.dangerBorder },
    accent:  { bg: T.accentSubtle, text: T.accent, border: T.accentBorder },
  }[variant]
  return <span style={{ display: "inline-flex", alignItems: "center", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 500, background: s.bg, color: s.text, border: `1px solid ${s.border}` }}>{children}</span>
}

function Tag({ children, onClose, variant = "default" }) {
  const s = {
    default: { bg: T.bgMuted, text: T.textSec, border: T.border },
    accent:  { bg: T.accentSubtle, text: T.accent, border: T.accentBorder },
  }[variant]
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 8px", borderRadius: 4, fontSize: 12, fontWeight: 500, background: s.bg, color: s.text, border: `1px solid ${s.border}` }}>
      {children}
      {onClose && <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: s.text, opacity: 0.5, padding: "0 1px", fontSize: 12, lineHeight: 1, fontFamily: "inherit" }}>×</button>}
    </span>
  )
}

function Progress({ value, max = 100, variant = "default", size = "md", label }) {
  const pct = Math.min(100, (value / max) * 100)
  const color = variant === "success" ? T.success : variant === "warning" ? T.warning : variant === "danger" ? T.danger : T.accent
  const h = size === "sm" ? 4 : size === "lg" ? 10 : 6
  return (
    <div>
      {label && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span style={{ fontSize: 12, color: T.textSec }}>{label}</span><span style={{ fontSize: 12, color: T.textTer, fontVariantNumeric: "tabular-nums" }}>{pct.toFixed(0)}%</span></div>}
      <div style={{ height: h, borderRadius: 9999, background: T.bgMuted, border: `1px solid ${T.border}`, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 9999, transition: "width 0.3s ease" }} />
      </div>
    </div>
  )
}

function Tooltip({ content, children }) {
  const [show, setShow] = useState(false)
  return (
    <div style={{ position: "relative", display: "inline-flex" }} onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <div style={{ position: "absolute", bottom: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)", background: T.text, color: "#fff", padding: "4px 8px", borderRadius: 5, fontSize: 11, whiteSpace: "nowrap", boxShadow: T.shadowLg, pointerEvents: "none", zIndex: 10 }}>
          {content}
          <div style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: `4px solid ${T.text}` }} />
        </div>
      )}
    </div>
  )
}

function Avatar({ name, size = 32 }) {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()
  return <div style={{ width: size, height: size, borderRadius: "50%", background: T.accentSubtle, border: `1px solid ${T.accentBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.34, fontWeight: 600, color: T.accent, flexShrink: 0 }}>{initials}</div>
}

function AvatarGroup({ names }) {
  return (
    <div style={{ display: "flex" }}>
      {names.map((n, i) => <div key={n} style={{ marginLeft: i > 0 ? -8 : 0, zIndex: names.length - i }}><Tooltip content={n}><Avatar name={n} size={28} /></Tooltip></div>)}
    </div>
  )
}

function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", borderBottom: `1px solid ${T.border}` }}>
      {tabs.map(t => <button key={t.id} onClick={() => onChange(t.id)} style={{ padding: "8px 16px", fontSize: 13, fontWeight: active === t.id ? 500 : 400, color: active === t.id ? T.text : T.textSec, background: "none", border: "none", cursor: "pointer", borderBottom: `2px solid ${active === t.id ? T.accent : "transparent"}`, marginBottom: -1, fontFamily: "inherit", transition: "all 0.12s" }}>{t.label}</button>)}
    </div>
  )
}

function Segmented({ options, value, onChange }) {
  return (
    <div style={{ display: "inline-flex", background: T.bgMuted, border: `1px solid ${T.border}`, borderRadius: 7, padding: 3, gap: 2 }}>
      {options.map(o => <button key={o.value} onClick={() => onChange(o.value)} style={{ padding: "5px 12px", borderRadius: 5, fontSize: 12, fontWeight: 500, background: value === o.value ? T.bg : "transparent", color: value === o.value ? T.text : T.textSec, border: value === o.value ? `1px solid ${T.border}` : "1px solid transparent", boxShadow: value === o.value ? T.shadowMd : "none", cursor: "pointer", transition: "all 0.12s", fontFamily: "inherit" }}>{o.label}</button>)}
    </div>
  )
}

function Breadcrumb({ items }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      {items.map((item, i) => <span key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>{i > 0 && <span style={{ color: T.textTer, fontSize: 11 }}>/</span>}<span style={{ fontSize: 12, color: i === items.length - 1 ? T.text : T.textSec, fontWeight: i === items.length - 1 ? 500 : 400, cursor: i < items.length - 1 ? "pointer" : "default" }}>{item}</span></span>)}
    </div>
  )
}

function Alert({ variant = "default", title, children, onClose }) {
  const s = {
    default: { bg: T.bgSubtle, border: T.border, text: T.text, icon: "ℹ" },
    success: { bg: T.successSubtle, border: T.successBorder, text: T.success, icon: "✓" },
    warning: { bg: T.warningSubtle, border: T.warningBorder, text: T.warning, icon: "⚠" },
    danger:  { bg: T.dangerSubtle, border: T.dangerBorder, text: T.danger, icon: "✕" },
    accent:  { bg: T.accentSubtle, border: T.accentBorder, text: T.accent, icon: "✦" },
  }[variant]
  return (
    <div style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 8, padding: "12px 14px", display: "flex", gap: 10, alignItems: "flex-start" }}>
      <span style={{ fontSize: 13, color: s.text, flexShrink: 0, marginTop: 1 }}>{s.icon}</span>
      <div style={{ flex: 1 }}>
        {title && <div style={{ fontSize: 13, fontWeight: 600, color: T.text, marginBottom: 2 }}>{title}</div>}
        <div style={{ fontSize: 12, color: T.textSec, lineHeight: 1.5 }}>{children}</div>
      </div>
      {onClose && <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: T.textTer, fontSize: 14, padding: 0, lineHeight: 1, fontFamily: "inherit" }}>×</button>}
    </div>
  )
}

function Spinner({ size = 16, color = T.accent }) {
  return <div style={{ width: size, height: size, borderRadius: "50%", border: `2px solid ${T.border}`, borderTopColor: color, animation: "spin 0.7s linear infinite" }} />
}

function Skeleton({ width, height = 14, borderRadius = 6 }) {
  return <div style={{ width: width || "100%", height, borderRadius, background: `linear-gradient(90deg, ${T.bgMuted} 25%, ${T.bgSubtle} 50%, ${T.bgMuted} 75%)`, backgroundSize: "200% 100%", animation: "shimmer 1.4s ease infinite" }} />
}

function Divider({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, height: 1, background: T.border }} />
      {label && <span style={{ fontSize: 11, color: T.textTer, whiteSpace: "nowrap" }}>{label}</span>}
      {label && <div style={{ flex: 1, height: 1, background: T.border }} />}
    </div>
  )
}

function Kbd({ children }) {
  return <kbd style={{ display: "inline-flex", alignItems: "center", padding: "2px 6px", borderRadius: 4, fontSize: 11, fontWeight: 500, background: T.bgSubtle, color: T.textSec, border: `1px solid ${T.border}`, boxShadow: "0 1px 0 rgba(0,0,0,0.08)", fontFamily: "inherit" }}>{children}</kbd>
}

function Card({ title, subtitle, children, footer }) {
  return (
    <div style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: 8, boxShadow: T.shadowMd, overflow: "hidden" }}>
      {(title || subtitle) && <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}><div>{title && <div style={{ fontSize: 13, fontWeight: 600, color: T.text, letterSpacing: "-0.01em" }}>{title}</div>}{subtitle && <div style={{ fontSize: 11, color: T.textTer, marginTop: 1 }}>{subtitle}</div>}</div></div>}
      <div style={{ padding: 16 }}>{children}</div>
      {footer && <div style={{ padding: "10px 16px", borderTop: `1px solid ${T.border}`, background: T.bgSubtle }}>{footer}</div>}
    </div>
  )
}

export default function ComponentShowcase() {
  const [tog1, setTog1] = useState(true)
  const [tog2, setTog2] = useState(false)
  const [tog3] = useState(true)
  const [chk1, setChk1] = useState(true)
  const [chk2, setChk2] = useState(false)
  const [chk3] = useState(true)
  const [radio, setRadio] = useState("b")
  const [slide1, setSlide1] = useState(42)
  const [slide2, setSlide2] = useState(75)
  const [selVal, setSelVal] = useState("option1")
  const [activeTab, setActiveTab] = useState("overview")
  const [seg, setSeg] = useState("week")
  const [tags, setTags] = useState(["Palmux", "React", "Go"])
  const [alerts, setAlerts] = useState({ success: true, warning: true, danger: true, accent: true })

  return (
    <div style={{ fontFamily: T.font, background: T.bgMuted, minHeight: "100vh", padding: 28 }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } } @keyframes shimmer { 0% { background-position: 200% 0 } 100% { background-position: -200% 0 } } * { box-sizing: border-box; } input[type=range] { -webkit-appearance: none; appearance: none; }`}</style>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 20, fontWeight: 600, color: T.text, letterSpacing: "-0.03em" }}>UI Components</div>
        <div style={{ fontSize: 12, color: T.textTer, marginTop: 3 }}>Fog palette · Geist + Noto Sans JP · Light</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Card title="Toggle Switch"><div style={{ display: "flex", flexDirection: "column", gap: 14 }}><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ fontSize: 13, color: T.text }}>通知を有効にする</span><Toggle checked={tog1} onChange={setTog1} /></div><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ fontSize: 13, color: T.text }}>ダークモード</span><Toggle checked={tog2} onChange={setTog2} /></div><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ fontSize: 13, color: T.textSec }}>無効（disabled）</span><Toggle checked={tog3} onChange={() => {}} disabled /></div><Divider label="サイズ" /><div style={{ display: "flex", alignItems: "center", gap: 12 }}><Toggle checked={tog1} onChange={setTog1} size="sm" /><span style={{ fontSize: 11, color: T.textTer }}>sm</span><Toggle checked={tog1} onChange={setTog1} size="md" /><span style={{ fontSize: 11, color: T.textTer }}>md</span></div></div></Card>
          <Card title="Checkbox"><div style={{ display: "flex", flexDirection: "column", gap: 10 }}><Checkbox checked={chk1} onChange={setChk1} label="自動保存を有効にする" /><Checkbox checked={chk2} onChange={setChk2} label="メール通知を受け取る" /><Checkbox checked={false} indeterminate label="一部選択（indeterminate）" /><Checkbox checked={chk3} onChange={() => {}} label="無効（disabled）" disabled /></div></Card>
          <Card title="Radio"><div style={{ display: "flex", flexDirection: "column", gap: 10 }}>{[{v:"a",l:"毎日"},{v:"b",l:"毎週"},{v:"c",l:"毎月"}].map(o => <Radio key={o.v} checked={radio === o.v} onChange={() => setRadio(o.v)} label={o.l} />)}</div></Card>
          <Card title="Segmented Control"><div style={{ display: "flex", flexDirection: "column", gap: 10 }}><Segmented value={seg} onChange={setSeg} options={[{value:"day",label:"日"},{value:"week",label:"週"},{value:"month",label:"月"}]} /><Segmented value={seg} onChange={setSeg} options={[{value:"day",label:"Day"},{value:"week",label:"Week"},{value:"month",label:"Month"},{value:"year",label:"Year"}]} /></div></Card>
          <Card title="Tabs"><Tabs active={activeTab} onChange={setActiveTab} tabs={[{id:"overview",label:"概要"},{id:"files",label:"ファイル"},{id:"settings",label:"設定"}]} /><div style={{ paddingTop: 14, fontSize: 13, color: T.textSec }}>{activeTab === "overview" && "概要パネルのコンテンツ"}{activeTab === "files" && "ファイル一覧のコンテンツ"}{activeTab === "settings" && "設定パネルのコンテンツ"}</div></Card>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Card title="Slider"><div style={{ display: "flex", flexDirection: "column", gap: 20 }}><div><Label sub={`${slide1}%`}>ストレージ上限</Label><Slider value={slide1} onChange={setSlide1} /></div><div><Label sub={`${slide2} GB`}>転送レート制限</Label><Slider value={slide2} onChange={setSlide2} max={200} /></div><div><Label>無効（disabled）</Label><Slider value={60} onChange={() => {}} disabled /></div></div></Card>
          <Card title="Progress"><div style={{ display: "flex", flexDirection: "column", gap: 14 }}><Progress value={slide1} label="ストレージ使用量" /><Progress value={65} variant="success" label="アップロード進捗" /><Progress value={slide2} variant="warning" label="CPU使用率" max={200} /><Progress value={88} variant="danger" label="メモリ使用率" /><Divider label="サイズ" /><Progress value={55} size="sm" /><Progress value={55} size="md" /><Progress value={55} size="lg" /></div></Card>
          <Card title="Input / Form"><div style={{ display: "flex", flexDirection: "column", gap: 12 }}><Input label="ホスト名" placeholder="prod-web-01" hint="英数字とハイフンのみ" /><Input label="エラー例" placeholder="invalid" error="この値は使用できません" /><Input label="Prefix付き" placeholder="example.com" prefix="https://" /><Input label="Suffix付き" placeholder="0" suffix="GB" type="number" /><Input label="無効" placeholder="editing disabled" disabled /><Select label="インスタンスタイプ" value={selVal} onChange={setSelVal} options={[{value:"option1",label:"Small (2 vCPU / 4 GB)"},{value:"option2",label:"Medium (4 vCPU / 8 GB)"},{value:"option3",label:"Large (8 vCPU / 16 GB)"}]} /><Textarea label="メモ" placeholder="任意のメモを入力…" hint="Markdown対応" /></div></Card>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Card title="Buttons"><div style={{ display: "flex", flexDirection: "column", gap: 10 }}><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><Btn>Primary</Btn><Btn variant="secondary">Secondary</Btn><Btn variant="ghost">Ghost</Btn><Btn variant="outline">Outline</Btn><Btn variant="danger">Danger</Btn></div><div style={{ display: "flex", gap: 6, alignItems: "center" }}><Btn size="sm">Small</Btn><Btn size="md">Medium</Btn><Btn size="lg">Large</Btn></div><div style={{ display: "flex", gap: 6 }}><Btn icon="↑">アップロード</Btn><Btn variant="secondary" icon="⊕">追加</Btn><Btn disabled>Disabled</Btn></div></div></Card>
          <Card title="Badge / Tag"><div style={{ display: "flex", flexDirection: "column", gap: 12 }}><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><Badge>Default</Badge><Badge variant="success">Active</Badge><Badge variant="warning">Syncing</Badge><Badge variant="danger">Error</Badge><Badge variant="accent">Info</Badge></div><Divider label="タグ（クローズ可）" /><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{tags.map(t => <Tag key={t} variant="accent" onClose={() => setTags(tags.filter(x => x !== t))}>{t}</Tag>)}{tags.length === 0 && <span style={{ fontSize: 12, color: T.textTer }}>全て削除されました</span>}</div></div></Card>
          <Card title="Alert / Banner"><div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{alerts.accent && <Alert variant="accent" title="アップデート利用可能" onClose={() => setAlerts(a => ({...a, accent: false}))}>バージョン 2.1.0 がリリースされました。</Alert>}{alerts.success && <Alert variant="success" title="保存しました" onClose={() => setAlerts(a => ({...a, success: false}))}>設定が正常に保存されました。</Alert>}{alerts.warning && <Alert variant="warning" title="容量不足" onClose={() => setAlerts(a => ({...a, warning: false}))}>ストレージが 80% を超えています。</Alert>}{alerts.danger && <Alert variant="danger" title="接続エラー" onClose={() => setAlerts(a => ({...a, danger: false}))}>サーバーへの接続が失敗しました。</Alert>}</div></Card>
          <Card title="Misc"><div style={{ display: "flex", flexDirection: "column", gap: 16 }}><div><Label>Avatar</Label><div style={{ display: "flex", alignItems: "center", gap: 10 }}>{[24,32,40].map(s => <Avatar key={s} name="TJSTKM" size={s} />)}<AvatarGroup names={["Alice Chen", "Bob Tanaka", "Carol Kim"]} /></div></div><Divider /><div><Label>Tooltip（ホバーで表示）</Label><div style={{ display: "flex", gap: 10 }}><Tooltip content="クリックしてコピー"><Btn size="sm" variant="secondary">コピー</Btn></Tooltip><Tooltip content="削除は取り消せません"><Btn size="sm" variant="danger">削除</Btn></Tooltip></div></div><Divider /><div><Label>Breadcrumb</Label><Breadcrumb items={["ホーム", "プロジェクト", "Palmux", "設定"]} /></div><Divider /><div><Label>Keyboard Shortcut</Label><div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}><Kbd>⌘</Kbd><Kbd>K</Kbd><span style={{ fontSize: 11, color: T.textTer }}>検索</span><span style={{ color: T.border }}> | </span><Kbd>⌘</Kbd><Kbd>S</Kbd><span style={{ fontSize: 11, color: T.textTer }}>保存</span></div></div><Divider /><div><Label>Spinner</Label><div style={{ display: "flex", gap: 14, alignItems: "center" }}><Spinner size={14} /><Spinner size={20} /><Spinner size={28} /><Spinner size={20} color={T.success} /><Spinner size={20} color={T.danger} /></div></div><Divider /><div><Label>Skeleton</Label><div style={{ display: "flex", flexDirection: "column", gap: 8 }}><Skeleton height={14} width="60%" /><Skeleton height={11} width="90%" /><Skeleton height={11} width="75%" /><Skeleton height={32} borderRadius={8} /></div></div></div></Card>
        </div>
      </div>
    </div>
  )
}
