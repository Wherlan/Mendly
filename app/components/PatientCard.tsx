"use client";
import { Patient, alertConfig } from "../lib/data";
import SOHRing from "./SOHRing";
import { TrendingDown, TrendingUp, Minus, ChevronRight } from "lucide-react";

interface PatientCardProps {
  patient: Patient;
  onClick: () => void;
  index: number;
}

export default function PatientCard({ patient, onClick, index }: PatientCardProps) {
  const cfg = alertConfig[patient.alertLevel];
  const isDown = patient.sohChange < 0;
  const isUp = patient.sohChange > 0;

  return (
    <div
      onClick={onClick}
      className={`fade-in-${Math.min(index + 1, 6)}`}
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${patient.alertLevel === "critical" ? "rgba(255,92,92,0.3)" : "var(--border)"}`,
        borderRadius: 14,
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = cfg.color + "55";
        (e.currentTarget as HTMLDivElement).style.background = "#131e17";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = patient.alertLevel === "critical" ? "rgba(255,92,92,0.3)" : "var(--border)";
        (e.currentTarget as HTMLDivElement).style.background = "var(--bg-card)";
      }}
    >
      {/* Left accent bar */}
      <div style={{
        position: "absolute",
        left: 0, top: 0, bottom: 0,
        width: 3,
        background: cfg.color,
        borderRadius: "14px 0 0 14px",
        opacity: patient.alertLevel === "stable" ? 0.4 : 1,
      }} />

      {/* SOH Ring */}
      <SOHRing value={patient.currentSOH} size={64} strokeWidth={5} />

      {/* Patient info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 15 }}>
            {patient.name}
          </span>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>· {patient.age}y</span>
          {/* Alert badge */}
          <span style={{
            fontSize: 11,
            fontWeight: 600,
            padding: "2px 8px",
            borderRadius: 100,
            background: cfg.bg,
            color: cfg.color,
            border: `1px solid ${cfg.color}33`,
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}>
            <span className="pulse-dot" style={{
              width: 5, height: 5,
              borderRadius: "50%",
              background: cfg.dot,
              display: patient.alertLevel === "stable" ? "none" : "inline-block",
            }} />
            {cfg.label}
          </span>
        </div>
        <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 6 }}>
          {patient.woundType} · {patient.woundLocation}
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 12, color: "var(--text-muted)" }}>
          <span>👩‍⚕️ {patient.assignedNurse}</span>
          <span>🕐 {patient.lastUpdated}</span>
        </div>
      </div>

      {/* SOH change */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 4,
        flexShrink: 0,
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          fontFamily: "Syne, sans-serif",
          fontWeight: 700,
          fontSize: 18,
          color: isDown ? "#ff5c5c" : isUp ? "#3dff8f" : "var(--text-secondary)",
        }}>
          {isDown ? <TrendingDown size={16} /> : isUp ? <TrendingUp size={16} /> : <Minus size={16} />}
          {isDown ? "" : "+"}{patient.sohChange}%
        </div>
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>24h change</div>
      </div>

      <ChevronRight size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
    </div>
  );
}
