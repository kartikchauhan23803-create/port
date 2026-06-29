import { useState } from "react";
import { SL, H2, GH, TiltCard } from "./UI.jsx";
import { C, EDUCATION, CERTS } from "../data.js";

function EduCard({ edu, on, i }) {
  const [tab, setTab] = useState("awards");

  return (
    <div style={{
      opacity: on ? 1 : 0,
      transform: on ? "translateY(0)" : "translateY(42px)",
      transition: `opacity .8s ease ${0.15 * i + 0.2}s, transform .8s ease ${0.15 * i + 0.2}s`,
    }}>
      <TiltCard>
        <div style={{
          background: C.card,
          border: `1px solid ${C.brd}`,
          borderRadius: 22,
          padding: "30px",
          boxShadow: "0 24px 64px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.05)",
          position: "relative", overflow: "hidden",
          minHeight: 340,
        }}>
          {/* Top accent line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 3,
            background: `linear-gradient(90deg,transparent,${edu.color},transparent)`,
            borderRadius: "22px 22px 0 0",
          }} />

          {/* GPA badge */}
          <div style={{
            position: "absolute", top: 16, right: 16,
            background: `${edu.color}22`, border: `1px solid ${edu.color}44`,
            borderRadius: 8, padding: "4px 10px",
            fontSize: 11, color: edu.color,
            fontFamily: "'JetBrains Mono',monospace", fontWeight: 700,
          }}>
            GPA {edu.gpa}/4.0
          </div>

          {/* School icon */}
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: `${edu.color}20`, border: `1.5px solid ${edu.color}40`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 15, fontWeight: 700, color: edu.color,
            fontFamily: "'Space Grotesk',sans-serif", marginBottom: 16,
          }}>
            {edu.icon}
          </div>

          <h3 style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: 18, fontWeight: 700, color: C.txt, margin: "0 0 3px",
          }}>
            {edu.degree}
          </h3>
          <p style={{
            fontSize: 12, color: edu.color, margin: "0 0 2px",
            fontWeight: 600, letterSpacing: ".04em",
          }}>
            {edu.focus}
          </p>
          <p style={{
            fontSize: 11, color: C.dim,
            fontFamily: "'JetBrains Mono',monospace", margin: "0 0 16px",
          }}>
            {edu.school} · {edu.years}
          </p>

          {/* Thesis / highlight */}
          <div style={{
            background: `${edu.color}0D`, border: `1px solid ${edu.color}22`,
            borderRadius: 10, padding: "10px 13px", marginBottom: 16,
          }}>
            <p style={{ fontSize: 12, color: C.mid, lineHeight: 1.6, margin: 0, fontStyle: "italic" }}>
              {edu.thesis}
            </p>
          </div>

          {/* Tab switcher */}
          <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
            {["awards", "courses"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                background: tab === t ? `${edu.color}22` : "transparent",
                border: `1px solid ${tab === t ? edu.color + "44" : C.brd}`,
                borderRadius: 8, padding: "4px 12px",
                fontSize: 10, color: tab === t ? edu.color : C.dim,
                fontFamily: "'JetBrains Mono',monospace",
                cursor: "pointer", letterSpacing: ".08em",
                textTransform: "uppercase",
                transition: "all .2s ease",
              }}>
                {t}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {tab === "awards" ? (
            <div>
              {edu.awards.map(a => (
                <div key={a} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 10, color: C.yel }}>★</span>
                  <span style={{ fontSize: 12, color: C.mid }}>{a}</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {edu.courses.map(c => (
                <span key={c} style={{
                  fontSize: 10, padding: "3px 9px", borderRadius: 100,
                  background: `${edu.color}12`, border: `1px solid ${edu.color}28`,
                  color: edu.color, fontFamily: "'JetBrains Mono',monospace",
                }}>
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>
      </TiltCard>
    </div>
  );
}

export default function Education({ on }) {
  return (
    <section id="education" style={{ position: "relative", zIndex: 1, padding: "110px 20px" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}>
        <SL n="03" t="Education" />
        <H2>Academic <GH grad={`linear-gradient(90deg,${C.pri},${C.pnk})`}>Journey</GH></H2>
        <p style={{ textAlign: "center", color: C.mid, fontSize: 15, margin: "0 0 56px" }}>
          Tops technologies · Frontend + Cloude Netwoking · Shree Darshan School
        </p>

        {/* Education cards — 3-col for wide, 2-col for mid, 1-col for mobile */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
          marginBottom: 44,
        }}>
          {EDUCATION.map((edu, i) => (
            <EduCard key={edu.degree} edu={edu} on={on} i={i} />
          ))}
        </div>

        {/* Education timeline */}
        <div style={{
          opacity: on ? 1 : 0,
          transition: "opacity .8s ease .7s",
          marginBottom: 44,
        }}>
          <p style={{
            fontSize: 11, color: C.dim, textAlign: "center",
            letterSpacing: ".15em", marginBottom: 24,
            fontFamily: "'JetBrains Mono',monospace",
          }}>
            ACADEMIC TIMELINE
          </p>
          <div style={{
            background: C.card, border: `1px solid ${C.brd}`,
            borderRadius: 18, padding: "24px 32px",
            display: "flex", alignItems: "center", gap: 0,
            overflowX: "auto",
          }}>
            {[
              { year: "2022", label: "Shree Darshan School", color: C.yel },
              { year: "2025", label: "B.voc(Hardware & Networking)", color: C.cyn },
              // { year: "2018", label: "Airbnb", color: C.pnk },
              // { year: "2020", label: "Stanford M.S.", color: C.pri },
              // { year: "2022", label: "Stripe → Meta", color: C.grn },
              // { year: "2026", label: "Present", color: C.pri },
            ].map((node, idx, arr) => (
              <div key={node.year} style={{ display: "flex", alignItems: "center", flex: idx < arr.length - 1 ? 1 : 0 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flexShrink: 0 }}>
                  <div style={{
                    width: 12, height: 12, borderRadius: "50%",
                    background: node.color,
                    boxShadow: `0 0 10px ${node.color},0 0 20px ${node.color}50`,
                  }} />
                  <span style={{ fontSize: 11, color: node.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>
                    {node.year}
                  </span>
                  <span style={{ fontSize: 10, color: C.dim, whiteSpace: "nowrap", maxWidth: 70, textAlign: "center" }}>
                    {node.label}
                  </span>
                </div>
                {idx < arr.length - 1 && (
                  <div style={{
                    flex: 1, height: 1, minWidth: 24,
                    background: `linear-gradient(90deg,${node.color}60,${arr[idx+1].color}60)`,
                    margin: "0 4px", marginBottom: 42,
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div style={{ opacity: on ? 1 : 0, transition: "opacity .8s ease .85s" }}>
          <p style={{
            fontSize: 11, color: C.dim, textAlign: "center",
            letterSpacing: ".15em", marginBottom: 20,
            fontFamily: "'JetBrains Mono',monospace",
          }}>
            CERTIFICATIONS
          </p>
          <div className="cert-grid" style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14,
          }}>
            {CERTS.map((cert, i) => (
              <div key={cert.name} style={{
                background: C.card, border: `1px solid ${C.brd}`,
                borderRadius: 14, padding: "16px 18px",
                display: "flex", alignItems: "center", gap: 12,
                animation: on ? `scaleIn .5s ease ${0.85 + i * 0.1}s both` : "none",
                transition: "border-color .25s ease, box-shadow .25s ease",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = cert.color + "55";
                  e.currentTarget.style.boxShadow = `0 8px 32px ${cert.color}18`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = C.brd;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{
                  width: 34, height: 34, borderRadius: "50%",
                  background: `${cert.color}18`, border: `1.5px solid ${cert.color}40`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, color: cert.color, flexShrink: 0,
                }}>
                  ✓
                </div>
                <div>
                  <p style={{
                    fontSize: 12, fontWeight: 600, color: C.txt, margin: 0,
                    fontFamily: "'Space Grotesk',sans-serif", lineHeight: 1.3,
                  }}>
                    {cert.name}
                  </p>
                  <p style={{ fontSize: 11, color: C.dim, margin: "3px 0 0" }}>
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
