"use client";
import { useState } from "react";
import { Patient, alertConfig } from "../lib/data";
import SOHRing from "./SOHRing";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";

interface PatientDetailProps {
  patient: Patient;
  onClose: () => void;
}

function TissueBar({ g, s, e }: { g: number; s: number; e: number }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-muted)", marginBottom: 6 }}>
        <span style={{ color: "#3dff8f" }}>● Granulation {g}%</span>
        <span style={{ color: "#ffb347" }}>● Slough {s}%</span>
        <span style={{ color: "#ff5c5c" }}>● Eschar {e}%</span>
      </div>
      <div style={{ display: "flex", height: 8, borderRadius: 4, overflow: "hidden", gap: 1 }}>
        <div style={{ width: `${g}%`, background: "#3dff8f", transition: "width 0.6s ease" }} />
        <div style={{ width: `${s}%`, background: "#ffb347", transition: "width 0.6s ease" }} />
        <div style={{ width: `${e}%`, background: "#ff5c5c", transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
}

export default function PatientDetail({ patient, onClose }: PatientDetailProps) {
  const [imgIndex, setImgIndex] = useState(0);
  const cfg = alertConfig[patient.alertLevel];
  const img = patient.images[imgIndex];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(0,0,0,0.7)",
      backdropFilter: "blur(6px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
    }} onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-light)",
          borderRadius: 20,
          width: "100%",
          maxWidth: 820,
          maxHeight: "90vh",
          overflowY: "auto",
          padding: 28,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          animation: "fadeInUp 0.3s ease",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700 }}>{patient.name}</h2>
              <span style={{
                padding: "3px 10px", borderRadius: 100,
                background: cfg.bg, color: cfg.color,
                fontSize: 12, fontWeight: 600,
              }}>{cfg.label}</span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
              {patient.woundType} · {patient.woundLocation} · Age {patient.age} · {patient.assignedNurse}
            </p>
          </div>
          <button onClick={onClose} style={{
            background: "var(--bg-card2)", border: "1px solid var(--border)",
            borderRadius: 8, padding: 8, cursor: "pointer", color: "var(--text-secondary)",
            display: "flex", alignItems: "center",
          }}>
            <X size={16} />
          </button>
        </div>

        {/* Main content grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

          {/* Image viewer */}
          <div style={{
            background: "#0d1610",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)" }}>Wound Image</span>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{img.date}</span>
            </div>

            {/* Fake wound image */}
            <div style={{
              background: "linear-gradient(135deg, #1a2a1e, #0f1a12)",
              borderRadius: 10,
              height: 180,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              border: "1px solid var(--border)",
              position: "relative",
            }}>
              <span style={{ fontSize: 56 }}>{img.imageLabel}</span>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                {img.dimensions.width} × {img.dimensions.height} cm
              </span>
              <div style={{
                position: "absolute", top: 8, right: 8,
                background: "rgba(0,0,0,0.5)",
                borderRadius: 6, padding: "3px 6px",
                fontSize: 11, color: "var(--text-muted)",
              }}>
                <Maximize2 size={10} style={{ display: "inline" }} /> Segmented
              </div>
            </div>

            {/* Tissue bar */}
            <TissueBar g={img.granulation} s={img.slough} e={img.eschar} />

            {/* Image nav */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <button
                onClick={() => setImgIndex(Math.max(0, imgIndex - 1))}
                disabled={imgIndex === 0}
                style={{
                  background: imgIndex === 0 ? "transparent" : "var(--bg-card2)",
                  border: "1px solid var(--border)",
                  borderRadius: 8, padding: "6px 10px",
                  cursor: imgIndex === 0 ? "not-allowed" : "pointer",
                  color: imgIndex === 0 ? "var(--text-muted)" : "var(--text-secondary)",
                  display: "flex", alignItems: "center", gap: 4, fontSize: 13,
                }}
              >
                <ChevronLeft size={14} /> Older
              </button>

              {/* Thumbnail strip */}
              <div style={{ display: "flex", gap: 6 }}>
                {patient.images.map((im, i) => (
                  <button key={im.id} onClick={() => setImgIndex(i)} style={{
                    width: 28, height: 28, borderRadius: 6,
                    background: i === imgIndex ? cfg.color + "22" : "var(--bg-card2)",
                    border: `1px solid ${i === imgIndex ? cfg.color : "var(--border)"}`,
                    fontSize: 14, cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>{im.imageLabel}</button>
                ))}
              </div>

              <button
                onClick={() => setImgIndex(Math.min(patient.images.length - 1, imgIndex + 1))}
                disabled={imgIndex === patient.images.length - 1}
                style={{
                  background: imgIndex === patient.images.length - 1 ? "transparent" : "var(--bg-card2)",
                  border: "1px solid var(--border)",
                  borderRadius: 8, padding: "6px 10px",
                  cursor: imgIndex === patient.images.length - 1 ? "not-allowed" : "pointer",
                  color: imgIndex === patient.images.length - 1 ? "var(--text-muted)" : "var(--text-secondary)",
                  display: "flex", alignItems: "center", gap: 4, fontSize: 13,
                }}
              >
                Newer <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* SOH + chart */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Current SOH */}
            <div style={{
              background: "#0d1610",
              border: "1px solid var(--border)",
              borderRadius: 14, padding: 20,
              display: "flex", alignItems: "center", gap: 20,
            }}>
              <SOHRing value={patient.currentSOH} size={80} strokeWidth={7} />
              <div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>Current State of Health</div>
                <div style={{
                  fontSize: 28, fontFamily: "Syne, sans-serif", fontWeight: 800,
                  color: patient.sohChange < 0 ? "#ff5c5c" : "#3dff8f",
                }}>
                  {patient.sohChange > 0 ? "+" : ""}{patient.sohChange}%
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>since last scan</div>
              </div>
            </div>

            {/* Chart */}
            <div style={{
              background: "#0d1610",
              border: "1px solid var(--border)",
              borderRadius: 14, padding: "18px 16px",
              flex: 1,
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 14 }}>
                SOH Trend
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <LineChart data={patient.sohHistory}>
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} width={28} />
                  <Tooltip
                    contentStyle={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                    labelStyle={{ color: "var(--text-secondary)" }}
                    itemStyle={{ color: cfg.color }}
                  />
                  <ReferenceLine y={50} stroke="var(--border-light)" strokeDasharray="3 3" />
                  <Line
                    type="monotone" dataKey="soh"
                    stroke={cfg.color} strokeWidth={2}
                    dot={{ fill: cfg.color, r: 4, strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: cfg.color }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Alert bar */}
        {(patient.alertLevel === "critical" || patient.alertLevel === "warning") && (
          <div style={{
            background: cfg.bg,
            border: `1px solid ${cfg.color}44`,
            borderRadius: 10,
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 13,
            color: cfg.color,
          }}>
            <span style={{ fontSize: 18 }}>⚠️</span>
            <span>
              {patient.alertLevel === "critical"
                ? `SOH dropped by ${Math.abs(patient.sohChange)}% in the last 24 hours. Immediate clinical review recommended.`
                : `SOH has declined by ${Math.abs(patient.sohChange)}% recently. Monitor closely and consider adjusting treatment plan.`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
