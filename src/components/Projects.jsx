import { SL, H2, GH, FlipCard, Tag, Btn } from "./UI.jsx";
import { C, PROJECTS } from "../data.js";

export default function Projects({ on }) {
  const faceBase = {
    background: C.card,
    border: `1px solid ${C.brd}`,
    borderRadius: 22,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  };

  return (
    <section id="projects" style={{ position: "relative", zIndex: 1, padding: "110px 20px" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}>
        <SL n="04" t="Projects" />
        <H2>Featured <GH grad={`linear-gradient(90deg,${C.pri},${C.pnk})`}>Work</GH></H2>
        <p style={{ textAlign: "center", color: C.mid, fontSize: 15, margin: "0 0 56px" }}>
          Hover each card to flip and explore the details
        </p>

        <div className="proj-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 26,
        }}>
          {PROJECTS.map((p, i) => (
            <div key={p.name} style={{
              opacity: on ? 1 : 0,
              transform: on ? "translateY(0) scale(1)" : "translateY(44px) scale(0.94)",
              transition: `opacity .7s ease ${0.12 * i + 0.15}s, transform .7s ease ${0.12 * i + 0.15}s`,
            }}>
              <FlipCard h={380}
                front={
                  <div style={faceBase}>
                    <div style={{
                      height: 160, background: p.grad,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 56, position: "relative", flexShrink: 0,
                    }}>
                      {p.icon}
                      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.12)" }} />
                    </div>
                    <div style={{ padding: "20px 24px 26px", flex: 1, display: "flex", flexDirection: "column" }}>
                      <span style={{
                        fontFamily: "'JetBrains Mono',monospace",
                        fontSize: 10, color: C.pri, letterSpacing: ".16em", marginBottom: 8,
                      }}>
                        {p.tag}
                      </span>
                      <h3 style={{
                        fontFamily: "'Space Grotesk',sans-serif",
                        fontSize: 22, fontWeight: 700, color: C.txt, margin: "0 0 14px",
                      }}>
                        {p.name}
                      </h3>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                        {p.tech.slice(0, 3).map(t => <Tag key={t}>{t}</Tag>)}
                      </div>
                      <p style={{
                        fontSize: 11, color: C.dim, marginTop: 14, marginBottom: 0,
                        fontFamily: "'JetBrains Mono',monospace",
                      }}>
                        Hover to flip ↻
                      </p>
                    </div>
                  </div>
                }
                back={
                  <div style={{
                    ...faceBase,
                    padding: 28,
                    background: "linear-gradient(135deg,rgba(8,8,22,.97),rgba(18,10,38,.97))",
                    justifyContent: "space-between",
                  }}>
                    <div>
                      <span style={{
                        fontFamily: "'JetBrains Mono',monospace",
                        fontSize: 10, color: C.pri, letterSpacing: ".16em",
                      }}>
                        {p.tag}
                      </span>
                      <h3 style={{
                        fontFamily: "'Space Grotesk',sans-serif",
                        fontSize: 22, fontWeight: 700, color: C.txt, margin: "8px 0 14px",
                      }}>
                        {p.name}
                      </h3>
                      <p style={{ fontSize: 14, lineHeight: 1.74, color: C.mid, margin: "0 0 20px" }}>
                        {p.desc}
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {p.tech.map(t => <Tag key={t} color={C.cyn}>{t}</Tag>)}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                      <Btn>Live Demo</Btn>
                      <Btn fill={false}>GitHub</Btn>
                    </div>
                  </div>
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
