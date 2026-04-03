"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import { patients } from "../lib/data";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid,
} from "recharts";
import { TrendingUp, TrendingDown, Users, Activity, Download, Calendar } from "lucide-react";

// ── Derived data ───────────────────────────────────────────────
const avgSOH = Math.round(patients.reduce((s, p) => s + p.currentSOH, 0) / patients.length);

const woundTypeDist = [
  { name: "Diabetic Foot", value: 1, color: "#ff5c5c" },
  { name: "Pressure Injury", value: 1, color: "#ffb347" },
  { name: "Venous Ulcer", value: 1, color: "#2de0c8" },
  { name: "Surgical Site", value: 1, color: "#3dff8f" },
  { name: "Burn Wound", value: 1, color: "#c084fc" },
];

const weeklySOH = [
  { week: "Mar 6", avg: 52, critical: 2 },
  { week: "Mar 13", avg: 55, critical: 1 },
  { week: "Mar 20", avg: 57, critical: 1 },
  { week: "Mar 27", avg: 54, critical: 2 },
  { week: "Apr 3", avg: avgSOH, critical: 1 },
];

const healingVelocity = patients.map(p => ({
  name: p.name.split(" ")[0],
  change: p.sohChange,
  current: p.currentSOH,
}));

const tissueAvg = {
  granulation: Math.round(patients.reduce((s, p) => s + p.images[0].granulation, 0) / patients.length),
  slough: Math.round(patients.reduce((s, p) => s + p.images[0].slough, 0) / patients.length),
  eschar: Math.round(patients.reduce((s, p) => s + p.images[0].eschar, 0) / patients.length),
};

const uploadsPerWeek = [
  { week: "Mar 6", uploads: 8 },
  { week: "Mar 13", uploads: 11 },
  { week: "Mar 20", uploads: 9 },
  { week: "Mar 27", uploads: 14 },
  { week: "Apr 3", uploads: 12 },
];

// ── Sub-components ─────────────────────────────────────────────
function KpiCard({ icon, label, value, sub, color, trend }: {
  icon: React.ReactNode; label: string; value: string; sub: string; color: string; trend?: "up" | "down" | null;
}) {
  return (
    <div className="card" style={{ padding: "20px 22px", display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 44, height: 44, borderRadius: 11, background: color + "15", border: `1px solid ${color}33`, display: "flex", alignItems: "center", justifyContent: "center", color, flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 3 }}>{label}</div>
        <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 26, lineHeight: 1, marginBottom: 3 }}>{value}</div>
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{sub}</div>
      </div>
      {trend && <div style={{ color: trend === "up" ? "#3dff8f" : "#ff5c5c" }}>
        {trend === "up" ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
      </div>}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 17, marginBottom: 16, color: "var(--text-primary)" }}>{children}</h2>
  );
}

const tooltipStyle = {
  contentStyle: { background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 },
  labelStyle: { color: "var(--text-secondary)" },
};

type Range = "7d" | "30d" | "90d";

export default function AnalyticsPage() {
  const [range, setRange] = useState<Range>("30d");

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", backgroundImage: "radial-gradient(circle at 30% 60%, rgba(45,224,200,0.03) 0%, transparent 50%)" }} />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32 }} className="fade-in-1">
          <div>
            <h1 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 28, letterSpacing: "-0.02em", marginBottom: 6 }}>Reports & Analytics</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Facility-wide healing intelligence · April 2026</p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {/* Range selector */}
            <div style={{ display: "flex", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 9, overflow: "hidden" }}>
              {(["7d", "30d", "90d"] as Range[]).map(r => (
                <button key={r} onClick={() => setRange(r)} style={{
                  padding: "8px 14px", border: "none",
                  background: range === r ? "rgba(61,255,143,0.12)" : "transparent",
                  color: range === r ? "var(--accent-green)" : "var(--text-muted)",
                  fontSize: 13, cursor: "pointer", fontWeight: range === r ? 600 : 400,
                  borderRight: r !== "90d" ? "1px solid var(--border)" : "none",
                }}>{r}</button>
              ))}
            </div>
            <button style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "8px 14px", borderRadius: 9,
              border: "1px solid var(--border)", background: "var(--bg-card)",
              color: "var(--text-secondary)", fontSize: 13, cursor: "pointer",
            }}><Download size={13} /> Export PDF</button>
          </div>
        </div>

        {/* KPI row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 32 }} className="fade-in-2">
          <KpiCard icon={<Users size={19} />} label="Active Patients" value="5" sub="Monitored this period" color="#2de0c8" trend="up" />
          <KpiCard icon={<Activity size={19} />} label="Avg SOH Score" value={`${avgSOH}%`} sub="Across all wounds" color="#ffb347" />
          <KpiCard icon={<TrendingUp size={19} />} label="Improving" value="2" sub="On healing trajectory" color="#3dff8f" trend="up" />
          <KpiCard icon={<Calendar size={19} />} label="Scans This Month" value="54" sub="Images analysed" color="#c084fc" trend="up" />
        </div>

        {/* Charts row 1 */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18, marginBottom: 18 }} className="fade-in-3">

          {/* Weekly SOH trend */}
          <div className="card" style={{ padding: "22px 20px" }}>
            <SectionTitle>Average SOH — Weekly Trend</SectionTitle>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklySOH}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <YAxis domain={[40, 80]} tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} width={28} />
                <Tooltip {...tooltipStyle} itemStyle={{ color: "#3dff8f" }} />
                <Line type="monotone" dataKey="avg" stroke="#3dff8f" strokeWidth={2.5} dot={{ fill: "#3dff8f", r: 4, strokeWidth: 0 }} name="Avg SOH" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Wound type distribution */}
          <div className="card" style={{ padding: "22px 20px" }}>
            <SectionTitle>Wound Type Mix</SectionTitle>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={woundTypeDist} cx="50%" cy="50%" innerRadius={48} outerRadius={72} dataKey="value" paddingAngle={3}>
                  {woundTypeDist.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip {...tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", flexDirection: "column", gap: 5, marginTop: 8 }}>
              {woundTypeDist.map(({ name, color }) => (
                <div key={name} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "var(--text-secondary)" }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: color, flexShrink: 0 }} />
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts row 2 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }} className="fade-in-4">

          {/* Healing velocity */}
          <div className="card" style={{ padding: "22px 20px" }}>
            <SectionTitle>24h SOH Change by Patient</SectionTitle>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={healingVelocity} barSize={26}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} width={28} />
                <Tooltip {...tooltipStyle} itemStyle={{ color: "#fff" }} />
                <Bar dataKey="change" name="SOH Δ" radius={[4, 4, 0, 0]}>
                  {healingVelocity.map((d, i) => (
                    <Cell key={i} fill={d.change >= 0 ? "#3dff8f" : "#ff5c5c"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly uploads */}
          <div className="card" style={{ padding: "22px 20px" }}>
            <SectionTitle>Weekly Image Uploads</SectionTitle>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={uploadsPerWeek} barSize={26}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} width={24} />
                <Tooltip {...tooltipStyle} itemStyle={{ color: "#2de0c8" }} />
                <Bar dataKey="uploads" name="Uploads" fill="#2de0c840" stroke="#2de0c8" strokeWidth={1.5} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tissue average breakdown */}
        <div className="card fade-in-5" style={{ padding: "22px 24px" }}>
          <SectionTitle>Facility-Wide Tissue Breakdown (Latest Scans)</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
            {[
              { label: "Granulation (Healthy)", pct: tissueAvg.granulation, color: "#3dff8f", icon: "✓", desc: "Healing tissue — target for growth" },
              { label: "Slough (Non-viable)", pct: tissueAvg.slough, color: "#ffb347", icon: "⚠", desc: "Requires debridement to clear" },
              { label: "Eschar (Necrotic)", pct: tissueAvg.eschar, color: "#ff5c5c", icon: "✗", desc: "Indicates tissue death — critical concern" },
            ].map(({ label, pct, color, icon, desc }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ position: "relative", width: 88, height: 88, margin: "0 auto 14px" }}>
                  <svg width={88} height={88} style={{ transform: "rotate(-90deg)" }}>
                    <circle cx={44} cy={44} r={34} fill="none" stroke="var(--border)" strokeWidth={7} />
                    <circle cx={44} cy={44} r={34} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round"
                      strokeDasharray={213.6} strokeDashoffset={213.6 - (pct / 100) * 213.6} />
                  </svg>
                  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 18, color }}>{pct}%</span>
                  </div>
                </div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{icon} {label}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Patient table */}
        <div className="card fade-in-6" style={{ padding: "22px 24px", marginTop: 18 }}>
          <SectionTitle>Patient SOH Summary</SectionTitle>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["Patient", "Wound Type", "Current SOH", "24h Change", "Status"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {patients.sort((a, b) => a.currentSOH - b.currentSOH).map(p => (
                <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-card2)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                  <td style={{ padding: "12px 12px" }}>
                    <div style={{ fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{p.age}y · {p.woundLocation}</div>
                  </td>
                  <td style={{ padding: "12px 12px", color: "var(--text-secondary)" }}>{p.woundType}</td>
                  <td style={{ padding: "12px 12px" }}>
                    <span style={{
                      fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 16,
                      color: p.currentSOH < 40 ? "#ff5c5c" : p.currentSOH < 65 ? "#ffb347" : "#3dff8f",
                    }}>{p.currentSOH}%</span>
                  </td>
                  <td style={{ padding: "12px 12px", color: p.sohChange < 0 ? "#ff5c5c" : "#3dff8f", fontWeight: 600 }}>
                    {p.sohChange > 0 ? "+" : ""}{p.sohChange}%
                  </td>
                  <td style={{ padding: "12px 12px" }}>
                    <span style={{
                      padding: "3px 10px", borderRadius: 100, fontSize: 12, fontWeight: 600,
                      background: p.alertLevel === "critical" ? "rgba(255,92,92,0.1)" : p.alertLevel === "warning" ? "rgba(255,179,71,0.1)" : p.alertLevel === "improving" ? "rgba(61,255,143,0.1)" : "rgba(122,153,130,0.1)",
                      color: p.alertLevel === "critical" ? "#ff5c5c" : p.alertLevel === "warning" ? "#ffb347" : p.alertLevel === "improving" ? "#3dff8f" : "#7a9982",
                    }}>{p.alertLevel.charAt(0).toUpperCase() + p.alertLevel.slice(1)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
