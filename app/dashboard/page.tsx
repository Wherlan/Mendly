"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import PatientCard from "../components/PatientCard";
import PatientDetail from "../components/PatientDetail";
import { patients, Patient, AlertLevel } from "../lib/data";
import { Search, SlidersHorizontal, AlertTriangle, TrendingUp, Users, Activity } from "lucide-react";

const filterLabels: { key: AlertLevel | "all"; label: string }[] = [
  { key: "all", label: "All Patients" },
  { key: "critical", label: "🔴 Critical" },
  { key: "warning", label: "🟠 Warning" },
  { key: "stable", label: "🔵 Stable" },
  { key: "improving", label: "🟢 Improving" },
];

function StatCard({ icon, label, value, sub, color }: { icon: React.ReactNode; label: string; value: string | number; sub: string; color: string }) {
  return (
    <div className="card fade-in-1" style={{ padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{
        width: 42, height: 42, borderRadius: 10,
        background: color + "15",
        border: `1px solid ${color}33`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color,
        flexShrink: 0,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 3 }}>{label}</div>
        <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>{sub}</div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<AlertLevel | "all">("all");
  const [selected, setSelected] = useState<Patient | null>(null);

  const filtered = patients
    .filter(p => filter === "all" || p.alertLevel === filter)
    .filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.woundType.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const order = { critical: 0, warning: 1, stable: 2, improving: 3 };
      return order[a.alertLevel] - order[b.alertLevel];
    });

  const criticalCount = patients.filter(p => p.alertLevel === "critical").length;
  const improvingCount = patients.filter(p => p.alertLevel === "improving").length;
  const avgSOH = Math.round(patients.reduce((s, p) => s + p.currentSOH, 0) / patients.length);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar />

      {/* Subtle background grid */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle at 20% 20%, rgba(61,255,143,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(45,224,200,0.03) 0%, transparent 50%)",
      }} />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ marginBottom: 28 }} className="fade-in-1">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div style={{
              width: 8, height: 8, borderRadius: "50%",
              background: "#3dff8f",
              boxShadow: "0 0 8px #3dff8f",
            }} className="pulse-dot" />
            <span style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 500 }}>Live Triage Queue</span>
          </div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 30, letterSpacing: "-0.02em" }}>
            Clinician Dashboard
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 4 }}>
            Friday, April 3 · {patients.length} patients monitored
          </p>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 28 }}>
          <StatCard icon={<AlertTriangle size={18} />} label="Critical Alerts" value={criticalCount} sub="Needs review" color="#ff5c5c" />
          <StatCard icon={<Users size={18} />} label="Total Patients" value={patients.length} sub="Active cases" color="#2de0c8" />
          <StatCard icon={<Activity size={18} />} label="Avg SOH Score" value={`${avgSOH}%`} sub="Across all patients" color="#ffb347" />
          <StatCard icon={<TrendingUp size={18} />} label="Improving" value={improvingCount} sub="On healing trajectory" color="#3dff8f" />
        </div>

        {/* Search + filters */}
        <div className="fade-in-2" style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          {/* Search */}
          <div style={{
            flex: 1, minWidth: 220,
            display: "flex", alignItems: "center", gap: 10,
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 10, padding: "10px 14px",
          }}>
            <Search size={15} color="var(--text-muted)" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or wound type…"
              style={{
                background: "none", border: "none", outline: "none",
                color: "var(--text-primary)", fontSize: 14, width: "100%",
              }}
            />
          </div>

          {/* Filter pills */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <SlidersHorizontal size={14} color="var(--text-muted)" />
            {filterLabels.map(({ key, label }) => (
              <button key={key} onClick={() => setFilter(key)} style={{
                padding: "8px 14px", borderRadius: 100,
                border: `1px solid ${filter === key ? "rgba(61,255,143,0.4)" : "var(--border)"}`,
                background: filter === key ? "rgba(61,255,143,0.08)" : "var(--bg-card)",
                color: filter === key ? "var(--accent-green)" : "var(--text-secondary)",
                fontSize: 13, cursor: "pointer", fontWeight: filter === key ? 600 : 400,
                transition: "all 0.2s",
              }}>{label}</button>
            ))}
          </div>
        </div>

        {/* Patient list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "48px 0",
              color: "var(--text-muted)", fontSize: 15,
            }}>No patients match your filter.</div>
          ) : (
            filtered.map((p, i) => (
              <PatientCard key={p.id} patient={p} index={i} onClick={() => setSelected(p)} />
            ))
          )}
        </div>
      </main>

      {/* Detail modal */}
      {selected && <PatientDetail patient={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
