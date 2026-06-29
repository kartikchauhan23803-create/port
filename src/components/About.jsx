import { SL, H2, GH, TiltCard } from "./UI.jsx";
import { C, PROFILE } from "../data.js";

export default function About({ on }) {
  return (
    <section id="about" style={{ position: "relative", zIndex: 1, padding: "110px 20px" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <SL n="01" t="About" />
        <H2>Crafting the Future,&nbsp;<GH>One Pixel at a Time</GH></H2>
        <p style={{ textAlign: "center", color: C.mid, fontSize: 15, margin: "0 0 56px" }}>
          Developer · Designer · Creative Technologist
        </p>

        <div className="about-grid" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "start",
        }}>
          {/* Bio */}
          <div style={{
            opacity: on ? 1 : 0,
            transform: on ? "translateX(0)" : "translateX(-44px)",
            transition: "opacity .85s ease .1s, transform .85s ease .1s",
          }}>
            <p style={{ fontSize: 16, lineHeight: 1.82, color: C.mid, marginBottom: 22 }}>
              I'm a frontend developer and I believe the best software feels inevitable — natural,
              intuitive, and beautiful.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.82, color: C.mid, marginBottom: 38 }}>
              When not writing code I'm exploring generative art, contributing to open-source 3D
              libraries, speaking at conferences, or pushing the limits of what browsers can do.
            </p>

            {/* Animated stat counters */}
            <div style={{ display: "flex", gap: 32, marginBottom: 36, flexWrap: "wrap" }}>
              {PROFILE.stats.map(([n, l]) => (
                <div key={l} style={{ animation: on ? "floatNum 3s ease-in-out infinite" : "none" }}>
                  <div style={{
                    fontSize: 34, fontWeight: 700,
                    fontFamily: "'Space Grotesk',sans-serif",
                    background: `linear-gradient(135deg,${C.pri},${C.cyn})`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    lineHeight: 1,
                  }}>
                    {n}
                  </div>
                  <div style={{ fontSize: 12, color: C.dim, letterSpacing: ".05em", marginTop: 5 }}>
                    {l}
                  </div>
                </div>
              ))}
            </div>

            {/* Fun facts */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {PROFILE.fun.slice(0, 4).map(([ic, tx]) => (
                <div key={tx} style={{
                  display: "flex", alignItems: "center", gap: 7,
                  background: C.card, border: `1px solid ${C.brd}`,
                  borderRadius: 100, padding: "6px 14px",
                  transition: "border-color .2s ease",
                }}>
                  <span style={{ fontSize: 14 }}>{ic}</span>
                  <span style={{ fontSize: 12, color: C.mid }}>{tx}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Card */}
          <div style={{
            opacity: on ? 1 : 0,
            transform: on ? "translateX(0)" : "translateX(44px)",
            transition: "opacity .85s ease .3s, transform .85s ease .3s",
          }}>
            <TiltCard>
              <div style={{
                background: C.card,
                border: `1px solid ${C.brd}`,
                borderRadius: 22,
                padding: 34,
                boxShadow: "0 28px 68px rgba(0,0,0,.58),inset 0 1px 0 rgba(255,255,255,.05)",
                position: "relative",
              }}>
                {/* Online dot */}
                <div style={{
                  position: "absolute", top: 18, right: 18,
                  width: 10, height: 10, borderRadius: "50%",
                  background: C.grn,
                  boxShadow: `0 0 10px ${C.grn},0 0 22px ${C.grn}`,
                  animation: "pulse 2.2s ease-in-out infinite",
                }} />

                {/* Avatar */}
                <div style={{
                  width: 100, height: 100, borderRadius: "40%",
                  overflow: "hidden",
                  background: `linear-gradient(135deg,${C.pri},${C.cyn})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 20,
                }}>
                  <img
                    src={PROFILE.avatar || "/avatar.svg"}
                    alt={PROFILE.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                <h3 style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: 22, fontWeight: 700, color: C.txt, margin: "0 0 4px",
                }}>
                  {PROFILE.name}
                </h3>
                <p style={{ fontSize: 13, color: C.pri, margin: "0 0 22px", letterSpacing: ".06em" }}>
                  {PROFILE.role}
                </p>

                {[
                  ["📍", PROFILE.location],
                  ["🎓", PROFILE.education],
                  ["💼", PROFILE.availability],
                  ["🌐", PROFILE.languages],
                  ["📧", PROFILE.email],
                ].map(([ic, tx]) => (
                  <div key={tx} style={{
                    display: "flex", alignItems: "center",
                    gap: 10, fontSize: 13, color: C.mid, marginBottom: 11,
                  }}>
                    <span>{ic}</span>
                    <span>{tx}</span>
                  </div>
                ))}

                {/* Divider */}
                <div style={{
                  height: 1, background: `linear-gradient(90deg,transparent,${C.brd},transparent)`,
                  margin: "18px 0",
                }} />

                {/* Beyond code */}
                <p style={{
                  fontSize: 11, color: C.pnk, letterSpacing: ".14em",
                  fontFamily: "'JetBrains Mono',monospace", marginBottom: 14,
                }}>
                  BEYOND CODE
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {PROFILE.fun.map(([ic, tx]) => (
                    <div key={tx} style={{ display: "flex", gap: 7, alignItems: "center" }}>
                      <span style={{ fontSize: 14 }}>{ic}</span>
                      <span style={{ fontSize: 11, color: C.mid, lineHeight: 1.4 }}>{tx}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
