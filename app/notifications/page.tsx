"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import { AlertTriangle, TrendingDown, TrendingUp, CheckCircle, Info, Bell, BellOff, Filter, Check } from "lucide-react";

type NotifType = "critical" | "warning" | "improvement" | "system" | "info";

interface Notification {
  id: string;
  type: NotifType;
  title: string;
  body: string;
  patient?: string;
  time: string;
  read: boolean;
}

const initialNotifs: Notification[] = [
  { id: "n1", type: "critical", title: "Critical SOH Drop — Amara Osei", body: "SOH score fell from 43% to 28% in the last 24 hours. Eschar tissue has expanded to 40% of wound bed. Immediate review required.", patient: "Amara Osei", time: "2 hours ago", read: false },
  { id: "n2", type: "warning", title: "Declining Trend — Chukwuemeka Bello", body: "SOH has dropped by 8% over 7 days. Slough ratio increasing. Treatment plan adjustment recommended.", patient: "Chukwuemeka Bello", time: "5 hours ago", read: false },
  { id: "n3", type: "improvement", title: "Strong Recovery — Taiwo Fashola", body: "SOH improved by 12% since last scan. Granulation tissue now at 78%. Patient is healing ahead of projected timeline.", patient: "Taiwo Fashola", time: "6 hours ago", read: false },
  { id: "n4", type: "system", title: "AI Model Update — v2.4.1", body: "The tissue classification model has been updated with improved eschar detection accuracy (+4.2%). All future scans will use the new model.", time: "Yesterday, 09:14", read: true },
  { id: "n5", type: "info", title: "New Patient Registered", body: "Ifeoma Obiechina (Burn Wound — Right forearm) has been enrolled and assigned to Dr. N. Adeyemi.", patient: "Ifeoma Obiechina", time: "Yesterday, 11:30", read: true },
  { id: "n6", type: "warning", title: "Upload Overdue — Ngozi Adekunle", body: "Patient has not submitted a wound image in 8 days. Last scheduled upload was 3 days ago. Consider sending a reminder.", patient: "Ngozi Adekunle", time: "2 days ago", read: true },
  { id: "n7", type: "system", title: "Weekly Report Generated", body: "Your facility's weekly wound healing report is ready. 5 patients tracked, average SOH 59.8%, 2 critical cases.", time: "3 days ago", read: true },
  { id: "n8", type: "improvement", title: "Wound Closure Milestone — Taiwo Fashola", body: "Wound area has reduced by 22% over the past 3 weeks. Projected closure in 14–18 days at current healing rate.", patient: "Taiwo Fashola", time: "4 days ago", read: true },
  { id: "n9", type: "critical", title: "Infection Risk Flag — Amara Osei", body: "Elevated slough-to-granulation ratio detected. Clinical signs may indicate early infection. Culture swab recommended.", patient: "Amara Osei", time: "5 days ago", read: true },
  { id: "n10", type: "info", title: "Scheduled Maintenance", body: "Mendly servers will undergo a brief maintenance window on Sunday 6 April, 02:00–03:00 WAT. No data will be lost.", time: "6 days ago", read: true },
];

const typeConfig: Record<NotifType, { icon: React.ReactNode; color: string; bg: string; label: string }> = {
  critical:    { icon: <AlertTriangle size={16} />, color: "#ff5c5c", bg: "rgba(255,92,92,0.1)", label: "Critical" },
  warning:     { icon: <TrendingDown size={16} />, color: "#ffb347", bg: "rgba(255,179,71,0.1)", label: "Warning" },
  improvement: { icon: <TrendingUp size={16} />, color: "#3dff8f", bg: "rgba(61,255,143,0.1)", label: "Improvement" },
  system:      { icon: <Info size={16} />, color: "#2de0c8", bg: "rgba(45,224,200,0.1)", label: "System" },
  info:        { icon: <CheckCircle size={16} />, color: "#7a9982", bg: "rgba(122,153,130,0.1)", label: "Info" },
};

type FilterType = "all" | NotifType;

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(initialNotifs);
  const [filter, setFilter] = useState<FilterType>("all");

  const unreadCount = notifs.filter(n => !n.read).length;

  const markAllRead = () => setNotifs(ns => ns.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifs(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));
  const dismiss = (id: string) => setNotifs(ns => ns.filter(n => n.id !== id));

  const filtered = notifs.filter(n => filter === "all" || n.type === filter);

  const filterTabs: { key: FilterType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "critical", label: "🔴 Critical" },
    { key: "warning", label: "🟠 Warnings" },
    { key: "improvement", label: "🟢 Improvements" },
    { key: "system", label: "🔵 System" },
    { key: "info", label: "⚪ Info" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", backgroundImage: "radial-gradient(circle at 80% 10%, rgba(255,92,92,0.03) 0%, transparent 50%)" }} />

      <main style={{ maxWidth: 820, margin: "0 auto", padding: "40px 24px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }} className="fade-in-1">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <h1 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 28, letterSpacing: "-0.02em" }}>Notifications</h1>
              {unreadCount > 0 && (
                <span style={{
                  padding: "3px 10px", borderRadius: 100,
                  background: "rgba(255,92,92,0.12)", color: "#ff5c5c",
                  border: "1px solid rgba(255,92,92,0.25)",
                  fontSize: 12, fontWeight: 700,
                }}>{unreadCount} unread</span>
              )}
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Alerts, patient updates, and system messages — all in one place.</p>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            {unreadCount > 0 && (
              <button onClick={markAllRead} style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 14px", borderRadius: 9,
                border: "1px solid var(--border)", background: "var(--bg-card)",
                color: "var(--text-secondary)", fontSize: 13, cursor: "pointer",
              }}><Check size={13} /> Mark all read</button>
            )}
          </div>
        </div>

        {/* Filter tabs */}
        <div className="fade-in-2" style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
          <Filter size={14} color="var(--text-muted)" style={{ alignSelf: "center" }} />
          {filterTabs.map(({ key, label }) => (
            <button key={key} onClick={() => setFilter(key)} style={{
              padding: "7px 14px", borderRadius: 100,
              border: `1px solid ${filter === key ? "rgba(61,255,143,0.4)" : "var(--border)"}`,
              background: filter === key ? "rgba(61,255,143,0.08)" : "var(--bg-card)",
              color: filter === key ? "var(--accent-green)" : "var(--text-secondary)",
              fontSize: 13, cursor: "pointer", fontWeight: filter === key ? 600 : 400,
              transition: "all 0.2s",
            }}>{label}</button>
          ))}
        </div>

        {/* Notification list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
              <BellOff size={32} style={{ marginBottom: 12, opacity: 0.4 }} />
              <p>No notifications in this category.</p>
            </div>
          ) : (
            filtered.map((n, i) => {
              const cfg = typeConfig[n.type];
              return (
                <div key={n.id} className={`fade-in-${Math.min(i + 1, 6)}`} style={{
                  background: n.read ? "var(--bg-card)" : "#131e17",
                  border: `1px solid ${n.read ? "var(--border)" : n.type === "critical" ? "rgba(255,92,92,0.25)" : "var(--border-light)"}`,
                  borderRadius: 13, padding: "16px 18px",
                  display: "flex", gap: 14, alignItems: "flex-start",
                  transition: "all 0.2s",
                  position: "relative",
                }}>
                  {/* Unread dot */}
                  {!n.read && (
                    <div style={{
                      position: "absolute", top: 16, right: 16,
                      width: 7, height: 7, borderRadius: "50%",
                      background: cfg.color,
                    }} className="pulse-dot" />
                  )}

                  {/* Icon */}
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                    background: cfg.bg, border: `1px solid ${cfg.color}33`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: cfg.color,
                  }}>{cfg.icon}</div>

                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5, flexWrap: "wrap" }}>
                      <span style={{
                        fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 14,
                        color: n.read ? "var(--text-primary)" : "#e8f0eb",
                      }}>{n.title}</span>
                      <span style={{
                        fontSize: 11, padding: "1px 7px", borderRadius: 100,
                        background: cfg.bg, color: cfg.color, fontWeight: 600,
                      }}>{cfg.label}</span>
                    </div>
                    <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 10 }}>{n.body}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>🕐 {n.time}</span>
                      {n.patient && <span style={{ fontSize: 12, color: "var(--text-muted)" }}>👤 {n.patient}</span>}
                      <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                        {!n.read && (
                          <button onClick={() => markRead(n.id)} style={{
                            padding: "4px 10px", borderRadius: 6,
                            border: "1px solid var(--border)", background: "transparent",
                            color: "var(--text-muted)", fontSize: 12, cursor: "pointer",
                          }}>Mark read</button>
                        )}
                        <button onClick={() => dismiss(n.id)} style={{
                          padding: "4px 10px", borderRadius: 6,
                          border: "1px solid var(--border)", background: "transparent",
                          color: "var(--text-muted)", fontSize: 12, cursor: "pointer",
                        }}>Dismiss</button>
                        {n.patient && (
                          <a href="/dashboard" style={{
                            padding: "4px 10px", borderRadius: 6,
                            border: `1px solid ${cfg.color}44`,
                            background: cfg.bg, color: cfg.color,
                            fontSize: 12, textDecoration: "none", fontWeight: 600,
                          }}>View Patient →</a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Empty state after all dismissed */}
        {notifs.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <Bell size={40} style={{ color: "var(--text-muted)", marginBottom: 16 }} />
            <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>All clear</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>No notifications to show. You're all caught up.</p>
          </div>
        )}
      </main>
    </div>
  );
}
