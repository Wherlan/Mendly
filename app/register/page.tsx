"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import { CheckCircle, ArrowRight, ArrowLeft, User, Heart, MapPin, Phone } from "lucide-react";

type Step = 0 | 1 | 2 | 3;

function ProgressBar({ step }: { step: number }) {
  const labels = ["Personal", "Medical", "Contact", "Confirm"];
  return (
    <div style={{ marginBottom: 36 }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
        {labels.map((l, i) => (
          <div key={l} style={{ display: "flex", alignItems: "center", flex: i < labels.length - 1 ? 1 : 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
              <div style={{
                width: 30, height: 30, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700,
                background: i < step ? "#3dff8f" : i === step ? "rgba(61,255,143,0.15)" : "var(--bg-card)",
                border: `2px solid ${i <= step ? "#3dff8f" : "var(--border)"}`,
                color: i < step ? "#0a0f0d" : i === step ? "#3dff8f" : "var(--text-muted)",
                transition: "all 0.3s",
              }}>{i < step ? "✓" : i + 1}</div>
              <span style={{ fontSize: 11, color: i === step ? "var(--accent-green)" : "var(--text-muted)", whiteSpace: "nowrap", fontWeight: i === step ? 600 : 400 }}>{l}</span>
            </div>
            {i < labels.length - 1 && (
              <div style={{ flex: 1, height: 2, background: i < step ? "rgba(61,255,143,0.4)" : "var(--border)", margin: "0 6px", marginBottom: 20, transition: "background 0.3s" }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({ label, placeholder, type = "text", value, onChange, half = false }: {
  label: string; placeholder: string; type?: string;
  value: string; onChange: (v: string) => void; half?: boolean;
}) {
  return (
    <div style={{ gridColumn: half ? "span 1" : "span 2" }}>
      <label style={{ display: "block", fontSize: 13, color: "var(--text-secondary)", marginBottom: 6, fontWeight: 500 }}>{label}</label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{
          width: "100%", background: "var(--bg-card2)",
          border: "1px solid var(--border)", borderRadius: 9,
          padding: "11px 14px", color: "var(--text-primary)", fontSize: 14, outline: "none",
          transition: "border-color 0.2s",
        }}
        onFocus={e => (e.target.style.borderColor = "rgba(61,255,143,0.4)")}
        onBlur={e => (e.target.style.borderColor = "var(--border)")}
      />
    </div>
  );
}

function SelectField({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ gridColumn: "span 2" }}>
      <label style={{ display: "block", fontSize: 13, color: "var(--text-secondary)", marginBottom: 6, fontWeight: 500 }}>{label}</label>
      <select
        value={value} onChange={e => onChange(e.target.value)}
        style={{
          width: "100%", background: "var(--bg-card2)",
          border: "1px solid var(--border)", borderRadius: 9,
          padding: "11px 14px", color: value ? "var(--text-primary)" : "var(--text-muted)",
          fontSize: 14, outline: "none",
        }}
      >
        <option value="">Select…</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

export default function RegisterPage() {
  const [step, setStep] = useState<Step>(0);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [form, setForm] = useState({
    firstName: "", lastName: "", dob: "", gender: "",
    woundType: "", woundLocation: "", woundDuration: "", medicalHistory: "",
    phone: "", email: "", emergencyName: "", emergencyPhone: "",
    assignedNurse: "", facility: "",
  });

  const set = (k: keyof typeof form) => (v: string) => setForm(p => ({ ...p, [k]: v }));

  const stepIcons = [<User key="u" size={20} />, <Heart key="h" size={20} />, <Phone key="p" size={20} />, <MapPin key="m" size={20} />];
  const stepTitles = ["Personal Information", "Medical Details", "Contact & Emergency", "Assignment & Confirm"];
  const stepDescs = [
    "Basic patient details for their record.",
    "Wound type and relevant medical history.",
    "How to reach the patient and their emergency contact.",
    "Assign a clinician and confirm registration.",
  ];

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
        <Navbar />
        <div style={{
          maxWidth: 520, margin: "80px auto", padding: "0 24px",
          display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 20,
        }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%",
            background: "rgba(61,255,143,0.1)", border: "1px solid rgba(61,255,143,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <CheckCircle size={32} color="#3dff8f" />
          </div>
          <h1 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 28, letterSpacing: "-0.02em" }}>Patient Registered</h1>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
            <strong style={{ color: "var(--text-primary)" }}>{form.firstName} {form.lastName}</strong> has been successfully added to the system.
            Their assigned clinician has been notified.
          </p>
          <div style={{
            background: "var(--bg-card)", border: "1px solid var(--border)",
            borderRadius: 12, padding: "16px 20px", width: "100%", textAlign: "left",
          }}>
            {[
              ["Patient ID", `MND-${Math.floor(Math.random() * 9000 + 1000)}`],
              ["Wound Type", form.woundType || "—"],
              ["Assigned To", form.assignedNurse || "—"],
              ["Facility", form.facility || "—"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)", fontSize: 14 }}>
                <span style={{ color: "var(--text-muted)" }}>{k}</span>
                <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="/dashboard" style={{
              padding: "11px 22px", borderRadius: 10,
              background: "linear-gradient(135deg,#3dff8f,#2de0c8)",
              color: "#0a0f0d", fontWeight: 700, fontSize: 14,
              textDecoration: "none", fontFamily: "Syne,sans-serif",
            }}>Go to Dashboard</a>
            <button onClick={() => { setSubmitted(false); setStep(0); setForm({ firstName:"",lastName:"",dob:"",gender:"",woundType:"",woundLocation:"",woundDuration:"",medicalHistory:"",phone:"",email:"",emergencyName:"",emergencyPhone:"",assignedNurse:"",facility:"" }); }} style={{
              padding: "11px 22px", borderRadius: 10,
              border: "1px solid var(--border)", background: "var(--bg-card)",
              color: "var(--text-secondary)", fontSize: 14, cursor: "pointer",
            }}>Register Another</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar />
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle at 70% 20%, rgba(45,224,200,0.04) 0%, transparent 50%)",
      }} />
      <main style={{ maxWidth: 680, margin: "0 auto", padding: "40px 24px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ marginBottom: 32 }} className="fade-in-1">
          <h1 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 28, letterSpacing: "-0.02em", marginBottom: 6 }}>Register New Patient</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Complete all four steps to enrol a patient into Mendly's monitoring system.</p>
        </div>

        <ProgressBar step={step} />

        {/* Step card */}
        <div className="card fade-in-2" style={{ padding: 28, marginBottom: 16 }}>
          {/* Step header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 11,
              background: "rgba(61,255,143,0.1)", border: "1px solid rgba(61,255,143,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--accent-green)",
            }}>{stepIcons[step]}</div>
            <div>
              <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 17 }}>{stepTitles[step]}</div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{stepDescs[step]}</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {step === 0 && <>
              <Field label="First Name" placeholder="Amara" value={form.firstName} onChange={set("firstName")} half />
              <Field label="Last Name" placeholder="Osei" value={form.lastName} onChange={set("lastName")} half />
              <Field label="Date of Birth" placeholder="" type="date" value={form.dob} onChange={set("dob")} />
              <SelectField label="Gender" options={["Male", "Female", "Non-binary", "Prefer not to say"]} value={form.gender} onChange={set("gender")} />
            </>}

            {step === 1 && <>
              <SelectField label="Wound Type" options={["Diabetic Foot Ulcer", "Pressure Injury", "Venous Leg Ulcer", "Burn Wound", "Surgical Site", "Traumatic Wound", "Other"]} value={form.woundType} onChange={set("woundType")} />
              <Field label="Wound Location" placeholder="e.g. Left heel, Sacrum" value={form.woundLocation} onChange={set("woundLocation")} />
              <SelectField label="Duration of Wound" options={["Less than 1 week", "1–4 weeks", "1–3 months", "3–6 months", "More than 6 months"]} value={form.woundDuration} onChange={set("woundDuration")} />
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ display: "block", fontSize: 13, color: "var(--text-secondary)", marginBottom: 6, fontWeight: 500 }}>Relevant Medical History</label>
                <textarea
                  value={form.medicalHistory}
                  onChange={e => set("medicalHistory")(e.target.value)}
                  placeholder="e.g. Type 2 diabetes, peripheral neuropathy, immunosuppressant therapy…"
                  rows={4}
                  style={{
                    width: "100%", background: "var(--bg-card2)",
                    border: "1px solid var(--border)", borderRadius: 9,
                    padding: "11px 14px", color: "var(--text-primary)",
                    fontSize: 14, outline: "none", resize: "vertical",
                  }}
                />
              </div>
            </>}

            {step === 2 && <>
              <Field label="Phone Number" placeholder="+234 800 000 0000" type="tel" value={form.phone} onChange={set("phone")} half />
              <Field label="Email Address" placeholder="patient@email.com" type="email" value={form.email} onChange={set("email")} half />
              <Field label="Emergency Contact Name" placeholder="Next of kin" value={form.emergencyName} onChange={set("emergencyName")} />
              <Field label="Emergency Contact Phone" placeholder="+234 800 000 0001" type="tel" value={form.emergencyPhone} onChange={set("emergencyPhone")} half />
            </>}

            {step === 3 && <>
              <SelectField label="Assigned Clinician" options={["Dr. N. Adeyemi", "Dr. F. Nwachukwu", "Dr. A. Ibrahim", "Dr. C. Okafor"]} value={form.assignedNurse} onChange={set("assignedNurse")} />
              <SelectField label="Facility" options={["REMSOL Nursing HQ", "Lagos Island General", "Yaba Clinic", "Ikoyi Medical Centre"]} value={form.facility} onChange={set("facility")} />

              {/* Summary */}
              <div style={{ gridColumn: "span 2" }}>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 10, fontWeight: 600 }}>Registration Summary</div>
                <div style={{ background: "var(--bg-card2)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
                  {[
                    ["Name", `${form.firstName} ${form.lastName}`],
                    ["Date of Birth", form.dob || "—"],
                    ["Wound Type", form.woundType || "—"],
                    ["Location", form.woundLocation || "—"],
                    ["Phone", form.phone || "—"],
                    ["Email", form.email || "—"],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", borderBottom: "1px solid var(--border)", fontSize: 13 }}>
                      <span style={{ color: "var(--text-muted)" }}>{k}</span>
                      <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>}
          </div>
        </div>

        {/* Nav buttons */}
        <div style={{ display: "flex", gap: 10, justifyContent: "space-between" }}>
          {step > 0 ? (
            <button onClick={() => setStep(s => (s - 1) as Step)} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "12px 20px", borderRadius: 10,
              border: "1px solid var(--border)", background: "var(--bg-card)",
              color: "var(--text-secondary)", fontSize: 14, cursor: "pointer",
            }}><ArrowLeft size={15} /> Back</button>
          ) : <div />}

          {step < 3 ? (
            <button onClick={() => setStep(s => (s + 1) as Step)} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "12px 24px", borderRadius: 10,
              background: "linear-gradient(135deg,#3dff8f,#2de0c8)",
              border: "none", color: "#0a0f0d", fontWeight: 700, fontSize: 14,
              cursor: "pointer", fontFamily: "Syne,sans-serif",
            }}>Continue <ArrowRight size={15} /></button>
          ) : (
            <button onClick={() => setSubmitted(true)} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "12px 28px", borderRadius: 10,
              background: "linear-gradient(135deg,#3dff8f,#2de0c8)",
              border: "none", color: "#0a0f0d", fontWeight: 700, fontSize: 15,
              cursor: "pointer", fontFamily: "Syne,sans-serif",
            }}><CheckCircle size={16} /> Register Patient</button>
          )}
        </div>
      </main>
    </div>
  );
}
