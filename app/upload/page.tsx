"use client";
import { useState, useRef, useCallback } from "react";
import Navbar from "../components/Navbar";
import { Upload, Camera, CheckCircle, AlertCircle, Info, ArrowRight, RotateCcw, Zap } from "lucide-react";

type Step = "info" | "upload" | "processing" | "result";

function StepIndicator({ current }: { current: number }) {
  const steps = ["Patient Info", "Upload Image", "AI Analysis", "Results"];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 32 }}>
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: done ? "#3dff8f" : active ? "rgba(61,255,143,0.15)" : "var(--bg-card)",
                border: `2px solid ${done ? "#3dff8f" : active ? "#3dff8f" : "var(--border)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700,
                color: done ? "#0a0f0d" : active ? "#3dff8f" : "var(--text-muted)",
                transition: "all 0.3s",
              }}>
                {done ? "✓" : i + 1}
              </div>
              <span style={{
                fontSize: 11,
                color: active ? "var(--accent-green)" : done ? "var(--text-secondary)" : "var(--text-muted)",
                whiteSpace: "nowrap",
                fontWeight: active ? 600 : 400,
              }}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{
                flex: 1,
                height: 2,
                background: done ? "#3dff8f44" : "var(--border)",
                margin: "0 8px",
                marginBottom: 20,
                transition: "background 0.3s",
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function MockAnalysisResult({ onReset }: { onReset: () => void }) {
  const soh = 62;
  const gran = 55, slough = 32, eschar = 13;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* SOH Result */}
      <div style={{
        background: "linear-gradient(135deg, rgba(61,255,143,0.08), rgba(45,224,200,0.05))",
        border: "1px solid rgba(61,255,143,0.2)",
        borderRadius: 14,
        padding: 24,
        display: "flex", alignItems: "center", gap: 20,
      }} className="fade-in-1">
        <div style={{ position: "relative", width: 96, height: 96, flexShrink: 0 }}>
          <svg width={96} height={96} style={{ transform: "rotate(-90deg)" }}>
            <circle cx={48} cy={48} r={38} fill="none" stroke="var(--border)" strokeWidth={7} />
            <circle
              cx={48} cy={48} r={38} fill="none"
              stroke="#3dff8f" strokeWidth={7} strokeLinecap="round"
              strokeDasharray={238.76}
              strokeDashoffset={238.76 - (soh / 100) * 238.76}
              style={{ transition: "stroke-dashoffset 1s ease" }}
            />
          </svg>
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22, color: "#3dff8f" }}>{soh}</span>
            <span style={{ fontSize: 10, color: "var(--text-muted)" }}>SOH</span>
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 6 }}>
            Moderate Healing Progress
          </div>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
            State of Health score is <strong style={{ color: "#3dff8f" }}>62%</strong>. Granulation tissue is dominant — 
            wound is healing but slough presence warrants continued treatment.
          </p>
        </div>
      </div>

      {/* Tissue breakdown */}
      <div className="card fade-in-2" style={{ padding: 20 }}>
        <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, marginBottom: 14 }}>Tissue Classification</div>
        {[
          { label: "Granulation (healing)", pct: gran, color: "#3dff8f", icon: "✓" },
          { label: "Slough (non-viable)", pct: slough, color: "#ffb347", icon: "⚠" },
          { label: "Eschar (necrotic)", pct: eschar, color: "#ff5c5c", icon: "✗" },
        ].map(({ label, pct, color, icon }) => (
          <div key={label} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
              <span style={{ color: "var(--text-secondary)" }}>{icon} {label}</span>
              <span style={{ color, fontWeight: 600 }}>{pct}%</span>
            </div>
            <div style={{ height: 6, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
              <div style={{
                width: `${pct}%`, height: "100%",
                background: color, borderRadius: 3,
                transition: "width 1s ease",
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* Dimensions */}
      <div className="card fade-in-3" style={{ padding: 20 }}>
        <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, marginBottom: 12 }}>Wound Dimensions</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { label: "Width", value: "3.4 cm" },
            { label: "Height", value: "2.7 cm" },
            { label: "Area", value: "9.2 cm²" },
          ].map(({ label, value }) => (
            <div key={label} style={{
              background: "var(--bg-card2)",
              border: "1px solid var(--border)",
              borderRadius: 10, padding: "12px 14px",
              textAlign: "center",
            }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 3 }}>{value}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Success notice */}
      <div style={{
        background: "rgba(61,255,143,0.06)",
        border: "1px solid rgba(61,255,143,0.2)",
        borderRadius: 10, padding: "12px 16px",
        display: "flex", gap: 10, alignItems: "center",
        fontSize: 13, color: "var(--accent-green)",
      }} className="fade-in-4">
        <CheckCircle size={15} />
        Results saved to patient record and sent to assigned clinician.
      </div>

      <button onClick={onReset} style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        padding: "12px 20px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        color: "var(--text-secondary)",
        fontSize: 14, cursor: "pointer",
      }}>
        <RotateCcw size={14} /> Submit Another Image
      </button>
    </div>
  );
}

export default function UploadPage() {
  const [step, setStep] = useState<Step>("info");
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [patientId, setPatientId] = useState("");
  const [woundSite, setWoundSite] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    const reader = new FileReader();
    reader.onload = e => setPreview(e.target?.result as string);
    reader.readAsDataURL(f);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith("image/")) handleFile(f);
  }, []);

  const simulateAnalysis = () => {
    setStep("processing");
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 5;
      if (p >= 100) { p = 100; clearInterval(interval); setTimeout(() => setStep("result"), 400); }
      setProgress(Math.min(100, p));
    }, 300);
  };

  const analysisSteps = [
    "Calibrating color channels…",
    "Running wound segmentation (OpenCV)…",
    "Classifying tissue types…",
    "Calculating SOH score…",
    "Comparing with historical data…",
    "Generating clinical report…",
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar />

      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle at 60% 30%, rgba(45,224,200,0.04) 0%, transparent 50%)",
      }} />

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "40px 24px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ marginBottom: 32 }} className="fade-in-1">
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, letterSpacing: "-0.02em", marginBottom: 6 }}>
            Submit Wound Image
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
            Upload a photo for AI-powered analysis. Results are ready within seconds.
          </p>
        </div>

        <StepIndicator current={["info", "upload", "processing", "result"].indexOf(step)} />

        {/* Step: Patient Info */}
        {step === "info" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }} className="fade-in-2">
            <div className="card" style={{ padding: 24 }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, marginBottom: 18 }}>Patient Details</div>

              {[
                { label: "Patient ID", placeholder: "e.g. P-00123", value: patientId, onChange: setPatientId },
                { label: "Wound Site", placeholder: "e.g. Left heel, Sacrum…", value: woundSite, onChange: setWoundSite },
              ].map(({ label, placeholder, value, onChange }) => (
                <div key={label} style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>{label}</label>
                  <input
                    value={value}
                    onChange={e => onChange(e.target.value)}
                    placeholder={placeholder}
                    style={{
                      width: "100%",
                      background: "var(--bg-card2)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                      padding: "10px 14px",
                      color: "var(--text-primary)",
                      fontSize: 14, outline: "none",
                    }}
                  />
                </div>
              ))}

              {/* Tip */}
              <div style={{
                background: "rgba(45,224,200,0.06)",
                border: "1px solid rgba(45,224,200,0.15)",
                borderRadius: 8, padding: "10px 14px",
                display: "flex", gap: 8, alignItems: "flex-start",
                fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5,
              }}>
                <Info size={14} color="#2de0c8" style={{ flexShrink: 0, marginTop: 1 }} />
                Place a standard coin or QR calibration card next to the wound before photographing. This helps Mendly calculate precise wound dimensions.
              </div>
            </div>

            <button
              onClick={() => setStep("upload")}
              disabled={!patientId || !woundSite}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "14px 24px",
                background: patientId && woundSite ? "linear-gradient(135deg, #3dff8f, #2de0c8)" : "var(--bg-card)",
                border: "none", borderRadius: 10,
                color: patientId && woundSite ? "#0a0f0d" : "var(--text-muted)",
                fontSize: 15, fontWeight: 700,
                cursor: patientId && woundSite ? "pointer" : "not-allowed",
                transition: "all 0.2s",
                fontFamily: "Syne, sans-serif",
              }}
            >
              Continue <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* Step: Upload */}
        {step === "upload" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }} className="fade-in-2">
            <div className="card" style={{ padding: 24 }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, marginBottom: 16 }}>Upload Wound Photo</div>

              {/* Drop zone */}
              <div
                onClick={() => inputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                style={{
                  border: `2px dashed ${dragOver ? "#3dff8f" : file ? "rgba(61,255,143,0.4)" : "var(--border)"}`,
                  borderRadius: 12,
                  padding: "36px 24px",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  gap: 12,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: dragOver ? "rgba(61,255,143,0.04)" : "var(--bg-card2)",
                  overflow: "hidden",
                  position: "relative",
                  minHeight: 200,
                }}
              >
                {preview ? (
                  <>
                    <img src={preview} alt="preview" style={{
                      maxHeight: 220, maxWidth: "100%",
                      objectFit: "contain", borderRadius: 8,
                    }} />
                    <span style={{ fontSize: 12, color: "var(--accent-green)" }}>✓ {file?.name}</span>
                  </>
                ) : (
                  <>
                    <div style={{
                      width: 52, height: 52, borderRadius: 12,
                      background: "rgba(61,255,143,0.1)",
                      border: "1px solid rgba(61,255,143,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {dragOver ? <Upload size={22} color="#3dff8f" /> : <Camera size={22} color="#3dff8f" />}
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontWeight: 600, marginBottom: 4 }}>
                        {dragOver ? "Drop to upload" : "Click or drag an image here"}
                      </div>
                      <div style={{ fontSize: 13, color: "var(--text-muted)" }}>JPG, PNG, HEIC · Max 20MB</div>
                    </div>
                  </>
                )}
              </div>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
              />

              {/* Capture guide */}
              <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { icon: "📐", tip: "Hold phone perpendicular to wound" },
                  { icon: "☀️", tip: "Use good, even lighting" },
                  { icon: "🪙", tip: "Include a coin for scale reference" },
                  { icon: "🔍", tip: "Keep wound fully in frame" },
                ].map(({ icon, tip }) => (
                  <div key={tip} style={{
                    display: "flex", gap: 8, alignItems: "center",
                    background: "var(--bg-card2)",
                    border: "1px solid var(--border)",
                    borderRadius: 8, padding: "8px 12px",
                    fontSize: 12, color: "var(--text-secondary)",
                  }}>
                    <span>{icon}</span> {tip}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={simulateAnalysis}
              disabled={!file}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "14px 24px",
                background: file ? "linear-gradient(135deg, #3dff8f, #2de0c8)" : "var(--bg-card)",
                border: "none", borderRadius: 10,
                color: file ? "#0a0f0d" : "var(--text-muted)",
                fontSize: 15, fontWeight: 700,
                cursor: file ? "pointer" : "not-allowed",
                transition: "all 0.2s",
                fontFamily: "Syne, sans-serif",
              }}
            >
              <Zap size={16} /> Analyse with Mendly AI
            </button>
          </div>
        )}

        {/* Step: Processing */}
        {step === "processing" && (
          <div className="card fade-in-2" style={{ padding: 32, textAlign: "center" }}>
            <div style={{
              width: 72, height: 72, margin: "0 auto 20px",
              background: "rgba(61,255,143,0.1)",
              border: "1px solid rgba(61,255,143,0.3)",
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Zap size={28} color="#3dff8f" />
            </div>

            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>
              Analysing Image…
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 24 }}>
              {analysisSteps[Math.min(Math.floor(progress / 17), analysisSteps.length - 1)]}
            </div>

            {/* Progress bar */}
            <div style={{
              height: 6, background: "var(--border)",
              borderRadius: 3, overflow: "hidden", marginBottom: 10,
            }}>
              <div style={{
                width: `${progress}%`, height: "100%",
                background: "linear-gradient(90deg, #3dff8f, #2de0c8)",
                borderRadius: 3,
                transition: "width 0.3s ease",
              }} />
            </div>
            <div style={{ fontSize: 13, color: "var(--accent-green)", fontWeight: 600 }}>
              {Math.round(progress)}%
            </div>
          </div>
        )}

        {/* Step: Result */}
        {step === "result" && <MockAnalysisResult onReset={() => { setStep("info"); setFile(null); setPreview(null); setPatientId(""); setWoundSite(""); setProgress(0); }} />}
      </main>
    </div>
  );
}
