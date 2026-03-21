import { useState } from "react"
import {
  LineChart, Line, AreaChart, Area,
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  ResponsiveContainer,
} from "recharts"
import {
  Server, Database, HardDrive, Wifi, AlertCircle, CheckCircle,
  Clock, Upload, Download, Cpu, Layers, Folder, FileText,
  Settings, User, Bell, Search, Plus, Trash2, Edit2, Eye,
  ArrowUp, ArrowDown, RefreshCw, Shield, Terminal, Globe,
  ChevronRight, MoreHorizontal, Activity, Box,
} from "lucide-react"

const T = {
  bg: "#ffffff", bgSubtle: "#f9f9f8", bgMuted: "#f2f1ef",
  border: "#e8e7e5", borderStrong: "#d0cecc",
  text: "#1a1917", textSec: "#706e6b", textTer: "#a09e9b",
  accent: "#6e7fc4", accentHover: "#5768ad", accentSubtle: "#f4f5fb", accentBorder: "#d4d8ef",
  success: "#5c9e7e", successSubtle: "#f3f9f6", successBorder: "#c1ddd1",
  warning: "#b08a3e", warningSubtle: "#fdf8ee", warningBorder: "#e8d4a0",
  danger:  "#c06060", dangerSubtle:  "#fdf3f3", dangerBorder:  "#e8bfbf",
  shadowMd: "0 1px 4px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
  font: "'Geist', 'Noto Sans JP', system-ui, sans-serif",
  chart: ["#6e7fc4", "#5c9e7e", "#b08a3e", "#c06060", "#9b7fc4", "#4a9ec4"],
}

const C = {
  blue: T.chart[0], green: T.chart[1], amber: T.chart[2],
  red: T.chart[3], purple: T.chart[4], cyan: T.chart[5],
  grid: T.border, tick: T.textTer,
}

const timeseriesData = [
  { t: "00:00", cpu: 32, mem: 61, net: 18 },
  { t: "04:00", cpu: 28, mem: 58, net: 12 },
  { t: "08:00", cpu: 55, mem: 64, net: 45 },
  { t: "10:00", cpu: 71, mem: 70, net: 82 },
  { t: "12:00", cpu: 68, mem: 72, net: 76 },
  { t: "14:00", cpu: 74, mem: 75, net: 91 },
  { t: "16:00", cpu: 62, mem: 71, net: 67 },
  { t: "18:00", cpu: 48, mem: 68, net: 53 },
  { t: "20:00", cpu: 41, mem: 65, net: 38 },
  { t: "24:00", cpu: 35, mem: 62, net: 22 },
]

const barData = [
  { name: "Mon", upload: 42, download: 120 },
  { name: "Tue", upload: 68, download: 185 },
  { name: "Wed", upload: 55, download: 140 },
  { name: "Thu", upload: 91, download: 210 },
  { name: "Fri", upload: 78, download: 195 },
  { name: "Sat", upload: 30, download: 88 },
  { name: "Sun", upload: 24, download: 64 },
]

const storageData = [
  { name: "システム", value: 28, color: C.blue },
  { name: "ユーザー", value: 42, color: C.green },
  { name: "バックアップ", value: 18, color: C.amber },
  { name: "ログ", value: 8, color: C.red },
  { name: "その他", value: 4, color: C.purple },
]

const sparkData = [
  [3,5,4,7,6,8,9,7,10,11,9,12],
  [12,10,11,8,9,7,6,8,5,7,6,4],
  [5,5,6,6,7,7,8,8,9,9,10,10],
  [8,6,9,5,10,7,8,6,11,9,8,10],
].map(d => d.map(v => ({ v })))

function Card({ title, subtitle, children, action }) {
  return (
    <div style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: 8, boxShadow: T.shadowMd, overflow: "hidden" }}>
      {(title || subtitle || action) && (
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            {title && <div style={{ fontSize: 13, fontWeight: 600, color: T.text, letterSpacing: "-0.01em" }}>{title}</div>}
            {subtitle && <div style={{ fontSize: 11, color: T.textTer, marginTop: 1 }}>{subtitle}</div>}
          </div>
          {action}
        </div>
      )}
      <div style={{ padding: 16 }}>{children}</div>
    </div>
  )
}

function SectionLabel({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 600, color: T.textTer, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 14, paddingBottom: 8, borderBottom: `1px solid ${T.border}` }}>{children}</div>
}

function ChartTooltip({ active, payload, label, unit = "" }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 14px", boxShadow: T.shadowMd, fontFamily: T.font }}>
      {label && <div style={{ fontSize: 11, color: T.textTer, marginBottom: 8, fontWeight: 500 }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, marginBottom: i < payload.length - 1 ? 4 : 0 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: p.color, flexShrink: 0 }} />
          <span style={{ color: T.textSec }}>{p.name}</span>
          <span style={{ fontWeight: 600, marginLeft: "auto", paddingLeft: 16, fontVariantNumeric: "tabular-nums" }}>{p.value}{unit}</span>
        </div>
      ))}
    </div>
  )
}

function Sparkline({ data, color, width = 80, height = 32 }) {
  return (
    <ResponsiveContainer width={width} height={height}>
      <AreaChart data={data} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
        <defs>
          <linearGradient id={`sg${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.18} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} fill={`url(#sg${color.replace("#","")})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

function MetricCard({ label, value, unit, delta, deltaLabel, color, spark, Icon }) {
  const pos = delta >= 0
  return (
    <div style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: 8, boxShadow: T.shadowMd, padding: "14px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, color: T.textTer, fontWeight: 500, letterSpacing: "0.03em", textTransform: "uppercase" }}>{label}</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: T.text, letterSpacing: "-0.03em", marginTop: 4, fontVariantNumeric: "tabular-nums" }}>{value}<span style={{ fontSize: 13, fontWeight: 400, color: T.textSec, marginLeft: 3 }}>{unit}</span></div>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: T.bgSubtle, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={15} color={color} strokeWidth={1.8} />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {pos ? <ArrowUp size={11} color={T.success} /> : <ArrowDown size={11} color={T.danger} />}
          <span style={{ fontSize: 11, color: pos ? T.success : T.danger, fontWeight: 500 }}>{pos?"+":""}{delta}%</span>
          <span style={{ fontSize: 11, color: T.textTer }}>{deltaLabel}</span>
        </div>
        <Sparkline data={spark} color={color} />
      </div>
    </div>
  )
}

function IconSpec({ Icon, label, variant = "default" }) {
  const v = {
    default: { bg: T.bgSubtle, color: T.textSec, border: T.border },
    accent:  { bg: T.accentSubtle, color: T.accent, border: T.accentBorder },
    success: { bg: T.successSubtle, color: T.success, border: T.successBorder },
    warning: { bg: T.warningSubtle, color: T.warning, border: T.warningBorder },
    danger:  { bg: T.dangerSubtle, color: T.danger, border: T.dangerBorder },
  }[variant]
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ width: 36, height: 36, borderRadius: 8, background: v.bg, border: `1px solid ${v.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={16} color={v.color} strokeWidth={1.8} />
      </div>
      <span style={{ fontSize: 10, color: T.textTer, textAlign: "center" }}>{label}</span>
    </div>
  )
}

export default function ChartsIcons() {
  const [activeArea, setActiveArea] = useState(null)

  const latencyData = timeseriesData.map((d, i) => ({
    t: d.t,
    p50: +(8  + i*0.5 + Math.sin(i)*2).toFixed(1),
    p95: +(18 + i*0.8 + Math.cos(i)*3).toFixed(1),
    p99: +(32 + i*1.2 + Math.sin(i*0.7)*5).toFixed(1),
  }))

  return (
    <div style={{ fontFamily: T.font, background: T.bgMuted, minHeight: "100vh", padding: 24 }}>
      <style>{`* { box-sizing: border-box; }`}</style>
      <div style={{ marginBottom: 22 }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: T.text, letterSpacing: "-0.03em" }}>Charts & Icons</div>
        <div style={{ fontSize: 12, color: T.textTer, marginTop: 2 }}>Fog palette — recharts + lucide-react</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 18 }}>
        <MetricCard label="CPU 使用率" value="68" unit="%" delta={4.2} deltaLabel="vs 昨日" color={C.blue} spark={sparkData[0]} Icon={Cpu} />
        <MetricCard label="メモリ" value="71" unit="%" delta={-1.8} deltaLabel="vs 昨日" color={C.green} spark={sparkData[1]} Icon={Database} />
        <MetricCard label="ストレージ" value="4.2" unit="PB" delta={0.6} deltaLabel="今週" color={C.amber} spark={sparkData[2]} Icon={HardDrive} />
        <MetricCard label="ネットワーク" value="2.4" unit="Gbps" delta={12.1} deltaLabel="vs 昨日" color={C.purple} spark={sparkData[3]} Icon={Wifi} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card title="リソース使用率（24時間）" subtitle="CPU / メモリ / ネットワーク" action={<div style={{ display: "flex", gap: 4 }}>{[{key:"cpu",label:"CPU",color:C.blue},{key:"mem",label:"MEM",color:C.green},{key:"net",label:"NET",color:C.purple}].map(s => <button key={s.key} onClick={() => setActiveArea(activeArea === s.key ? null : s.key)} style={{ padding: "3px 8px", borderRadius: 4, fontSize: 11, fontWeight: 500, cursor: "pointer", background: activeArea === s.key ? s.color : T.bgSubtle, color: activeArea === s.key ? "#fff" : T.textSec, border: `1px solid ${activeArea === s.key ? "transparent" : T.border}`, fontFamily: T.font, transition: "all 0.12s" }}>{s.label}</button>)}</div>}>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={timeseriesData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>{[["cpu",C.blue],["mem",C.green],["net",C.purple]].map(([k,c]) => <linearGradient key={k} id={`ag-${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={c} stopOpacity={0.15} /><stop offset="95%" stopColor={c} stopOpacity={0} /></linearGradient>)}</defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize: 10, fill: C.tick, fontFamily: T.font }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: C.tick, fontFamily: T.font }} axisLine={false} tickLine={false} unit="%" />
              <RTooltip content={<ChartTooltip unit="%" />} />
              {[{key:"cpu",color:C.blue},{key:"mem",color:C.green},{key:"net",color:C.purple}].map(({key,color}) => (!activeArea || activeArea === key) && <Area key={key} type="monotone" dataKey={key} name={key.toUpperCase()} stroke={color} strokeWidth={1.8} fill={`url(#ag-${key})`} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />)}
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card title="ストレージ内訳" subtitle="合計 4.2 PB">
          <ResponsiveContainer width="100%" height={160}><PieChart><Pie data={storageData} cx="50%" cy="50%" innerRadius={46} outerRadius={72} dataKey="value" paddingAngle={2} strokeWidth={0}>{storageData.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><RTooltip content={<ChartTooltip unit="%" />} /></PieChart></ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>{storageData.map(d => <div key={d.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><div style={{ display: "flex", alignItems: "center", gap: 7 }}><div style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} /><span style={{ fontSize: 12, color: T.textSec }}>{d.name}</span></div><span style={{ fontSize: 12, fontWeight: 500, color: T.text, fontVariantNumeric: "tabular-nums" }}>{d.value}%</span></div>)}</div>
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card title="転送量（週次）" subtitle="Upload / Download GB">
          <ResponsiveContainer width="100%" height={200}><BarChart data={barData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={10} barGap={3}><CartesianGrid strokeDasharray="3 3" stroke={C.grid} vertical={false} /><XAxis dataKey="name" tick={{ fontSize: 10, fill: C.tick, fontFamily: T.font }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 10, fill: C.tick, fontFamily: T.font }} axisLine={false} tickLine={false} unit=" GB" /><RTooltip content={<ChartTooltip unit=" GB" />} /><Bar dataKey="upload" name="Upload" fill={C.blue} radius={[3,3,0,0]} /><Bar dataKey="download" name="Download" fill={C.green} radius={[3,3,0,0]} /></BarChart></ResponsiveContainer>
        </Card>
        <Card title="レイテンシ推移" subtitle="p50 / p95 / p99 ms">
          <ResponsiveContainer width="100%" height={200}><LineChart data={latencyData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" stroke={C.grid} vertical={false} /><XAxis dataKey="t" tick={{ fontSize: 10, fill: C.tick, fontFamily: T.font }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 10, fill: C.tick, fontFamily: T.font }} axisLine={false} tickLine={false} unit="ms" /><RTooltip content={<ChartTooltip unit="ms" />} /><Line type="monotone" dataKey="p50" name="p50" stroke={C.blue} strokeWidth={1.8} dot={false} /><Line type="monotone" dataKey="p95" name="p95" stroke={C.amber} strokeWidth={1.8} dot={false} strokeDasharray="4 2" /><Line type="monotone" dataKey="p99" name="p99" stroke={C.red} strokeWidth={1.8} dot={false} strokeDasharray="2 2" /></LineChart></ResponsiveContainer>
        </Card>
      </div>
      <Card title="Icons — lucide-react スタイルガイド" subtitle="strokeWidth=1.8 を基準値とする">
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div><SectionLabel>サイズスケール</SectionLabel><div style={{ display: "flex", alignItems: "center", gap: 20 }}>{[12,14,16,18,20,24].map(s => <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}><Server size={s} color={T.textSec} strokeWidth={1.8} /><span style={{ fontSize: 10, color: T.textTer }}>{s}px</span></div>)}<span style={{ fontSize: 12, color: T.textTer, marginLeft: 8 }}>インライン: 14 / ボタン: 14-16 / ヘッダー: 18 / ランドマーク: 24</span></div></div>
          <div><SectionLabel>カラーバリアント — コンテナ付き</SectionLabel><div style={{ display: "flex", gap: 12 }}><IconSpec Icon={Server} label="default" /><IconSpec Icon={Activity} label="accent" variant="accent" /><IconSpec Icon={CheckCircle} label="success" variant="success" /><IconSpec Icon={Clock} label="warning" variant="warning" /><IconSpec Icon={AlertCircle} label="danger" variant="danger" /></div></div>
          <div><SectionLabel>カタログ</SectionLabel><div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>{[[Server,"Server"],[Database,"Database"],[HardDrive,"HardDrive"],[Wifi,"Wifi"],[Cpu,"Cpu"],[Layers,"Layers"],[Terminal,"Terminal"],[Globe,"Globe"],[Shield,"Shield"],[Folder,"Folder"],[FileText,"FileText"],[Box,"Box"],[Upload,"Upload"],[Download,"Download"],[RefreshCw,"RefreshCw"],[Search,"Search"],[Settings,"Settings"],[Bell,"Bell"],[User,"User"],[Plus,"Plus"],[Trash2,"Trash2"],[Edit2,"Edit2"],[Eye,"Eye"],[Activity,"Activity"]].map(([Icon, label]) => <IconSpec key={label} Icon={Icon} label={label} />)}</div></div>
        </div>
      </Card>
    </div>
  )
}
