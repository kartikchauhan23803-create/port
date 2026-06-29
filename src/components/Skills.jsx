import { useState } from "react";
import { SL, H2, GH, TiltCard, SkillBar } from "./UI.jsx";
import { C, SKILLS_FRONTEND, SKILLS_BACKEND, CSS_SKILLS } from "../data.js";

/* ─── CSS Skill Badge ──────────────── */
function CssBadge({ item, on, delay }) {
  const [hov, setHov] = useState(false);
  const levelColors = {
    Expert:   C.grn,
    Advanced: C.cyn,
    Good:     C.pri,
  };
  const col = levelColors[item.level] || C.pri;

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? `${item.color}12` : C.card,
        border: `1px solid ${hov ? item.color + "44" : C.brd}`,
        borderRadius: 14,
        padding: "16px 18px",
        display: "flex", alignItems: "center", gap: 14,
        opacity: on ? 1 : 0,
        transform: on ? "translateY(0)" : "translateY(20px)",
        transition: `opacity .6s ease ${delay}s, transform .6s ease ${delay}s, border-color .2s ease, background .2s ease`,
        cursor: "default",
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 12,
        background: `${item.color}18`, border: `1px solid ${item.color}35`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, color: item.color, flexShrink: 0,
        transition: "transform .3s ease",
        transform: hov ? "rotate(15deg) scale(1.1)" : "none",
      }}>
        {item.icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{
          fontSize: 13, fontWeight: 600, color: C.txt, margin: "0 0 3px",
          fontFamily: "'Space Grotesk',sans-serif",
        }}>
          {item.label}
        </p>
        <span style={{
          fontSize: 10, padding: "2px 8px", borderRadius: 100,
          background: `${col}18`, border: `1px solid ${col}33`,
          color: col, fontFamily: "'JetBrains Mono',monospace",
        }}>
          {item.level}
        </span>
      </div>
    </div>
  );
}

export default function Skills({ on }) {
  const [activeTab, setActiveTab] = useState("frontend");

  return (
    <section id="skills" style={{ position: "relative", zIndex: 1, padding: "110px 20px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <SL n="05" t="Skills" />
        <H2>Tools of the <GH grad={`linear-gradient(90deg,${C.cyn},${C.pri})`}>Trade</GH></H2>
        <p style={{ textAlign: "center", color: C.mid, fontSize: 15, margin: "0 0 44px" }}>
          Technologies I reach for every day
        </p>

        {/* ── Tab bar ── */}
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 44 }}>
          {[
            { id: "frontend", label: "Frontend" },
            { id: "backend",  label: "Backend" },
            { id: "css",      label: "CSS Mastery" },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id
                  ? `linear-gradient(135deg,${C.pri},${C.cyn})`
                  : "transparent",
                border: `1px solid ${activeTab === tab.id ? "transparent" : C.brd}`,
                borderRadius: 100,
                padding: "9px 24px",
                fontSize: 13, fontWeight: 600, cursor: "pointer",
                color: activeTab === tab.id ? "#fff" : C.mid,
                fontFamily: "'Space Grotesk',sans-serif",
                transition: "all .25s ease",
                boxShadow: activeTab === tab.id ? `0 0 22px ${C.pri}50` : "none",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Frontend / Backend skill bars ── */}
        {(activeTab === "frontend" || activeTab === "backend") && (
          <div className="skills-outer" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, alignItems: "start",
          }}>
            {/* Left card */}
            <div style={{
              opacity: on ? 1 : 0,
              transform: on ? "translateX(0)" : "translateX(-30px)",
              transition: "opacity .8s ease .1s, transform .8s ease .1s",
            }}>
              <TiltCard>
                <div style={{
                  background: C.card, border: `1px solid ${C.brd}`,
                  borderRadius: 22, padding: "36px 34px",
                  boxShadow: "0 28px 72px rgba(0,0,0,.52)",
                }}>
                  <p style={{
                    fontSize: 11, color: C.pri, letterSpacing: ".16em",
                    fontFamily: "'JetBrains Mono',monospace", marginBottom: 28,
                  }}>
                    {activeTab === "frontend" ? "FRONTEND STACK" : "BACKEND STACK"}
                  </p>
                  {(activeTab === "frontend" ? SKILLS_FRONTEND : SKILLS_BACKEND).map((s, i) => (
                    <SkillBar key={s.name} {...s} on={on} delay={0.1 * i + 0.3} />
                  ))}
                </div>
              </TiltCard>
            </div>

            {/* Right: fun facts + tech strip */}
            <div style={{
              display: "flex", flexDirection: "column", gap: 22,
              opacity: on ? 1 : 0,
              transform: on ? "translateX(0)" : "translateX(30px)",
              transition: "opacity .8s ease .25s, transform .8s ease .25s",
            }}>
              <TiltCard>
                <div style={{
                  background: C.card, border: `1px solid ${C.brd}`,
                  borderRadius: 22, padding: "32px 34px",
                  boxShadow: "0 28px 72px rgba(0,0,0,.52)",
                }}>
                  <p style={{
                    fontSize: 11, color: C.pnk, letterSpacing: ".16em",
                    fontFamily: "'JetBrains Mono',monospace", marginBottom: 22,
                  }}>
                    QUICK STATS
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                    {[
                      ["50k+", "Lines of CSS", C.pri],
                      ["99",   "Lighthouse",   C.grn],
                      ["12+",  "Design Systems", C.cyn],
                      ["0",    "!important 😤",  C.pnk],
                    ].map(([val, label, col]) => (
                      <div key={label} style={{
                        background: `${col}0C`, border: `1px solid ${col}22`,
                        borderRadius: 14, padding: "16px",
                        textAlign: "center",
                      }}>
                        <div style={{
                          fontSize: 26, fontWeight: 700,
                          fontFamily: "'Space Grotesk',sans-serif",
                          background: `linear-gradient(135deg,${col},${col}BB)`,
                          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                          lineHeight: 1, marginBottom: 6,
                        }}>
                          {val}
                        </div>
                        <div style={{ fontSize: 11, color: C.dim }}>{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>

              {/* Tech pill strip */}
              <div style={{
                background: C.card, border: `1px solid ${C.brd}`,
                borderRadius: 22, padding: "24px 28px",
              }}>
                <p style={{
                  fontSize: 11, color: C.dim, letterSpacing: ".14em",
                  fontFamily: "'JetBrains Mono',monospace", marginBottom: 14,
                }}>
                  ALSO COMFORTABLE WITH
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Prisma","Vite","Vitest","Playwright","Figma","Storybook","ESLint","GitHub Actions"].map(t => (
                    <span key={t} style={{
                      padding: "5px 12px", borderRadius: 100,
                      background: "rgba(255,255,255,.025)",
                      border: "1px solid rgba(255,255,255,.065)",
                      fontSize: 11, color: C.dim,
                      fontFamily: "'JetBrains Mono',monospace",
                      letterSpacing: ".03em",
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── CSS Mastery tab ── */}
        {activeTab === "css" && (
          <div>
            <div className="css-grid" style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 32,
            }}>
              {CSS_SKILLS.map((item, i) => (
                <CssBadge key={item.label} item={item} on={on} delay={0.06 * i + 0.1} />
              ))}
            </div>

            {/* CSS code snippet preview */}
            <div style={{
              opacity: on ? 1 : 0,
              transition: "opacity .8s ease .7s",
            }}>
              <TiltCard>
                <div style={{
                  background: "rgba(6,4,18,0.96)",
                  border: `1px solid ${C.brd}`,
                  borderRadius: 18, overflow: "hidden",
                  boxShadow: "0 24px 64px rgba(0,0,0,.55)",
                }}>
                  {/* Window bar */}
                  <div style={{
                    background: "rgba(255,255,255,.03)",
                    borderBottom: `1px solid ${C.brd}`,
                    padding: "10px 16px",
                    display: "flex", alignItems: "center", gap: 7,
                  }}>
                    {["#FF5F57","#FFBD2E","#28CA41"].map(col => (
                      <div key={col} style={{ width: 12, height: 12, borderRadius: "50%", background: col }} />
                    ))}
                    <span style={{
                      fontSize: 11, color: C.dim,
                      fontFamily: "'JetBrains Mono',monospace",
                      marginLeft: 10,
                    }}>
                      styles.css
                    </span>
                  </div>
                  <pre style={{
                    margin: 0, padding: "22px 28px",
                    fontSize: 12, lineHeight: 1.72,
                    fontFamily: "'JetBrains Mono',monospace",
                    overflowX: "auto",
                    color: C.mid,
                  }}>
{`.hero {
  `}<span style={{color:C.cyn}}>display</span>{`: `}<span style={{color:C.yel}}>grid</span>{`;
  `}<span style={{color:C.cyn}}>place-items</span>{`: `}<span style={{color:C.yel}}>center</span>{`;
  `}<span style={{color:C.cyn}}>min-block-size</span>{`: `}<span style={{color:C.yel}}>100dvh</span>{`;
  `}<span style={{color:C.cyn}}>background</span>{`: `}<span style={{color:C.pri}}>conic-gradient</span>{`(
    `}<span style={{color:C.pnk}}>from 0deg at 50% 60%</span>{`,
    `}<span style={{color:C.grn}}>hsl</span>{`(260 80% 12%) `}<span style={{color:C.yel}}>0deg</span>{`,
    `}<span style={{color:C.grn}}>hsl</span>{`(320 70% 8%)  `}<span style={{color:C.yel}}>180deg</span>{`
  );
}

@layer utilities {
  .glass {
    `}<span style={{color:C.cyn}}>backdrop-filter</span>{`: `}<span style={{color:C.yel}}>blur(24px)</span>{`;
    `}<span style={{color:C.cyn}}>background</span>{`: `}<span style={{color:C.pri}}>color-mix</span>{`(
      `}<span style={{color:C.pnk}}>in oklch</span>{`,
      `}<span style={{color:C.yel}}>transparent 88%</span>{`,
      `}<span style={{color:C.grn}}>white</span>{`
    );
  }
}`}
                  </pre>
                </div>
              </TiltCard>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
