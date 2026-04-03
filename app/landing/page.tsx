"use client";
import Link from "next/link";
import { Activity, ArrowRight, Zap, ShieldCheck, TrendingUp, Users, Eye, Clock } from "lucide-react";

function NavBar() {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      background: "rgba(10,15,13,0.8)", backdropFilter: "blur(14px)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, background: "linear-gradient(135deg,#3dff8f,#2de0c8)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Activity size={17} color="#0a0f0d" strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: "-0.02em" }}>Mendly</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {["Features", "How It Works", "For Clinicians"].map(l => (
            <a key={l} href="#" style={{ fontSize: 14, color: "var(--text-secondary)", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/dashboard" style={{
            padding: "8px 18px", borderRadius: 9,
            border: "1px solid var(--border)",
            color: "var(--text-secondary)", fontSize: 14,
            textDecoration: "none", fontWeight: 500,
          }}>Log In</Link>
          <Link href="/register" style={{
            padding: "8px 18px", borderRadius: 9,
            background: "linear-gradient(135deg,#3dff8f,#2de0c8)",
            color: "#0a0f0d", fontSize: 14,
            textDecoration: "none", fontWeight: 700,
            fontFamily: "Syne,sans-serif",
          }}>Get Started</Link>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "120px 32px 80px",
      textAlign: "center",
      position: "relative",
    }}>
      {/* Glow blobs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "15%", left: "50%", transform: "translateX(-50%)",
          width: 700, height: 400,
          background: "radial-gradient(ellipse, rgba(61,255,143,0.07) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
        <div style={{
          position: "absolute", bottom: "10%", left: "15%",
          width: 400, height: 300,
          background: "radial-gradient(ellipse, rgba(45,224,200,0.05) 0%, transparent 70%)",
        }} />
      </div>

      {/* Badge */}
      <div className="fade-in-1" style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "6px 14px", borderRadius: 100,
        background: "rgba(61,255,143,0.08)",
        border: "1px solid rgba(61,255,143,0.2)",
        fontSize: 12, color: "var(--accent-green)", fontWeight: 600,
        marginBottom: 28,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3dff8f" }} className="pulse-dot" />
        Now in Pilot Testing · REMSOL Nursing Services
      </div>

      <h1 className="fade-in-2" style={{
        fontFamily: "Syne,sans-serif", fontWeight: 800,
        fontSize: "clamp(42px, 7vw, 80px)",
        letterSpacing: "-0.04em", lineHeight: 1.05,
        maxWidth: 820,
        background: "linear-gradient(160deg, #e8f0eb 30%, #3dff8f 70%, #2de0c8 100%)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        marginBottom: 24,
      }}>
        Wounds heal faster when you can see them clearly.
      </h1>

      <p className="fade-in-3" style={{
        fontSize: 18, color: "var(--text-secondary)",
        maxWidth: 560, lineHeight: 1.7, marginBottom: 40,
      }}>
        Mendly uses computer vision to track wound healing in real time — scoring tissue health, detecting deterioration, and alerting clinicians before it becomes a crisis.
      </p>

      <div className="fade-in-4" style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/dashboard" style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "14px 28px", borderRadius: 12,
          background: "linear-gradient(135deg,#3dff8f,#2de0c8)",
          color: "#0a0f0d", fontWeight: 700, fontSize: 16,
          textDecoration: "none", fontFamily: "Syne,sans-serif",
        }}>
          View Clinician Dashboard <ArrowRight size={17} />
        </Link>
        <Link href="/upload" style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "14px 28px", borderRadius: 12,
          border: "1px solid var(--border)",
          color: "var(--text-secondary)", fontSize: 16,
          textDecoration: "none",
        }}>
          Upload a Wound Image
        </Link>
      </div>

      {/* Trust line */}
      <p className="fade-in-5" style={{ marginTop: 40, fontSize: 13, color: "var(--text-muted)" }}>
        Trained on open-access clinical datasets · Built for HIPAA-compliant environments
      </p>
    </section>
  );
}

const features = [
  { icon: <Eye size={22} />, title: "AI Tissue Classification", desc: "Automatically segments and classifies granulation, slough, and eschar tissue in every image — with pixel-level accuracy.", color: "#3dff8f" },
  { icon: <TrendingUp size={22} />, title: "Healing Trajectory", desc: "State of Health scores are tracked over time. Mendly detects regression before the human eye can, triggering early alerts.", color: "#2de0c8" },
  { icon: <Zap size={22} />, title: "Instant SOH Score", desc: "Results within seconds of upload. No waiting, no manual scoring. The AI does the heavy lifting so nurses can focus on care.", color: "#ffb347" },
  { icon: <Users size={22} />, title: "Smart Triage Queue", desc: "Patients are automatically ranked by urgency. Critical deteriorations surface at the top — stable patients collapse to the bottom.", color: "#c084fc" },
  { icon: <ShieldCheck size={22} />, title: "Secure & Compliant", desc: "All images are encrypted in transit and at rest. Built with health data privacy standards baked in from day one.", color: "#ff5c5c" },
  { icon: <Clock size={22} />, title: "Remote Monitoring", desc: "Patients upload from home via a guided mobile interface. Clinicians review asynchronously, reducing unnecessary in-person visits.", color: "#3dff8f" },
];

function FeaturesSection() {
  return (
    <section style={{ padding: "100px 32px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: "var(--accent-green)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>What Mendly Does</p>
        <h2 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: "clamp(28px,4vw,44px)", letterSpacing: "-0.03em", marginBottom: 16 }}>
          Every feature built around one goal:<br />faster, safer healing.
        </h2>
        <p style={{ color: "var(--text-secondary)", fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
          From the moment an image is uploaded to the moment a nurse sees a flag — Mendly handles the entire analytical pipeline.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px,1fr))", gap: 18 }}>
        {features.map(({ icon, title, desc, color }, i) => (
          <div key={title} className={`card fade-in-${Math.min(i + 1, 6)}`} style={{ padding: 28, transition: "border-color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = color + "44")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}>
            <div style={{
              width: 46, height: 46, borderRadius: 12,
              background: color + "15", border: `1px solid ${color}33`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color, marginBottom: 18,
            }}>{icon}</div>
            <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 17, marginBottom: 10 }}>{title}</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", title: "Patient Captures", desc: "Using the Mendly mobile portal, the patient photographs their wound following the guided overlay — ensuring correct angle, distance, and lighting." },
    { n: "02", title: "AI Analyses", desc: "The Python microservice runs colour calibration, OpenCV segmentation, and tissue classification in seconds. The SOH score is computed and stored." },
    { n: "03", title: "Clinician Reviews", desc: "The triage dashboard surfaces any regressions. The assigned nurse sees a ranked queue — worst cases first, with timeline charts and tissue breakdowns." },
    { n: "04", title: "Care is Adjusted", desc: "Armed with data, the clinician updates the treatment plan remotely or flags for an in-person visit — all documented in the patient's record." },
  ];

  return (
    <section style={{ padding: "100px 32px", background: "var(--bg-card)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: "var(--accent-teal)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>How It Works</p>
          <h2 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: "clamp(28px,4vw,44px)", letterSpacing: "-0.03em" }}>
            From snapshot to clinical decision in under 60 seconds.
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {steps.map(({ n, title, desc }, i) => (
            <div key={n} style={{
              display: "flex", gap: 32, alignItems: "flex-start",
              padding: "32px 0",
              borderBottom: i < steps.length - 1 ? "1px solid var(--border)" : "none",
            }}>
              <div style={{
                fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 36,
                color: "var(--border-light)", flexShrink: 0, lineHeight: 1, minWidth: 56,
              }}>{n}</div>
              <div>
                <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 10, color: "var(--accent-green)" }}>{title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section style={{ padding: "100px 32px", textAlign: "center" }}>
      <div style={{
        maxWidth: 640, margin: "0 auto",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: 24, padding: "56px 48px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 400, height: 200,
          background: "radial-gradient(ellipse, rgba(61,255,143,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          width: 52, height: 52, margin: "0 auto 20px",
          background: "linear-gradient(135deg,#3dff8f,#2de0c8)",
          borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Activity size={24} color="#0a0f0d" strokeWidth={2.5} />
        </div>
        <h2 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 32, letterSpacing: "-0.03em", marginBottom: 14 }}>
          Ready to transform wound care at your facility?
        </h2>
        <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
          Join REMSOL and other early partners piloting Mendly. Get access to the full platform — dashboard, upload portal, and AI analytics.
        </p>
        <Link href="/register" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "14px 32px", borderRadius: 12,
          background: "linear-gradient(135deg,#3dff8f,#2de0c8)",
          color: "#0a0f0d", fontWeight: 700, fontSize: 16,
          textDecoration: "none", fontFamily: "Syne,sans-serif",
        }}>
          Register Your Facility <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "32px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexWrap: "wrap", gap: 16,
      maxWidth: 1200, margin: "0 auto",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 28, height: 28, background: "linear-gradient(135deg,#3dff8f,#2de0c8)", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Activity size={13} color="#0a0f0d" strokeWidth={2.5} />
        </div>
        <span style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 16 }}>Mendly</span>
      </div>
      <p style={{ fontSize: 13, color: "var(--text-muted)" }}>© 2026 Mendly. Built for better healing.</p>
      <div style={{ display: "flex", gap: 20 }}>
        {["Privacy", "Terms", "Contact"].map(l => (
          <a key={l} href="#" style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "none" }}>{l}</a>
        ))}
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <NavBar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <CTASection />
      <Footer />
    </div>
  );
}
