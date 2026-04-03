"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Upload, LayoutDashboard, Bell, BarChart2, UserPlus } from "lucide-react";

export default function Navbar() {
  const path = usePathname();

  const links = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/upload", label: "Upload", icon: Upload },
    { href: "/register", label: "Register", icon: UserPlus },
    { href: "/notifications", label: "Alerts", icon: Bell },
    { href: "/analytics", label: "Analytics", icon: BarChart2 },
  ];

  return (
    <nav style={{
      background: "rgba(10,15,13,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border)",
      position: "sticky", top: 0, zIndex: 50,
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "0 24px",
        height: 60, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link href="/landing" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{
            width: 32, height: 32,
            background: "linear-gradient(135deg, #3dff8f, #2de0c8)",
            borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Activity size={16} color="#0a0f0d" strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
            Mendly
          </span>
        </Link>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 4 }}>
          {links.map(({ href, label, icon: Icon }) => {
            const active = path.startsWith(href);
            return (
              <Link key={href} href={href} style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "7px 13px", borderRadius: 10, textDecoration: "none",
                fontSize: 13, fontWeight: 500, transition: "all 0.2s",
                background: active ? "rgba(61,255,143,0.1)" : "transparent",
                color: active ? "var(--accent-green)" : "var(--text-secondary)",
                border: active ? "1px solid rgba(61,255,143,0.2)" : "1px solid transparent",
              }}>
                <Icon size={14} />{label}
              </Link>
            );
          })}
        </div>

        {/* User pill */}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "6px 12px", background: "var(--bg-card)",
          border: "1px solid var(--border)", borderRadius: 100,
          fontSize: 13, color: "var(--text-secondary)",
        }}>
          <div style={{
            width: 22, height: 22,
            background: "linear-gradient(135deg, #3dff8f40, #2de0c840)",
            borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, fontWeight: 700, color: "var(--accent-green)",
          }}>F</div>
          Dr. F. Nwachukwu
        </div>
      </div>
    </nav>
  );
}
