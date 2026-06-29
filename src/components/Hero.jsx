import { Btn } from "./UI.jsx";
import { C, TECH_MARQUEE } from "../data.js";

export default function Hero({ typed }) {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" style={{
      height: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "0 20px",
      position: "relative", zIndex: 1,
    }}>
      {/* Terminal prompt badge */}
      <div className="ha ha1" style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "rgba(0,212,255,0.06)",
        border: "1px solid rgba(0,212,255,0.22)",
        borderRadius: 5,
        padding: "7px 18px", marginBottom: 28,
      }}>
        <span style={{ color: C.sec, fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>●</span>
        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: C.pri, letterSpacing: ".14em" }}>
          ~/Kartik Chauhan $&nbsp;
        </span>
        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: C.mid, letterSpacing: ".10em" }}>
          open portfolio.exe
        </span>
      </div>

      <h1 className="ha ha2" style={{
        fontFamily: "'Space Grotesk',sans-serif",
        fontSize: "clamp(46px,8.5vw,92px)",
        fontWeight: 700, color: C.txt,
        margin: "0 0 10px", lineHeight: 1.03, letterSpacing: "-.03em",
      }}>
        Kartik Chauhan
      </h1>

      {/* Typewriter role */}
      <div className="ha ha3" style={{
        fontSize: "clamp(17px,3.2vw,32px)",
        fontFamily: "'JetBrains Mono',monospace",
        fontWeight: 500, minHeight: "1.5em", marginBottom: 26,
        color: C.pri,
      }}>
        <span style={{ color: C.sec }}>{'>'}</span>&nbsp;{typed}
        <span className="cursor" style={{ color: C.pri }}>▌</span>
      </div>

      <p className="ha ha4" style={{
        maxWidth: 520, margin: "0 auto 42px",
        fontSize: 16, lineHeight: 1.80, color: C.mid,
      }}>
        I build scalable, high-performance applications at the intersection of
        engineering excellence and thoughtful design — software that's fast,
        reliable, and a pleasure to use.
      </p>

      <div className="ha ha5" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
        <Btn onClick={() => go("projects")}>View Projects →</Btn>
        <Btn fill={false} onClick={() => go("contact")}>Get in Touch</Btn>
      </div>

      {/* Status bar */}
      <div className="ha ha6" style={{
        position: "absolute", bottom: 130,
        display: "flex", alignItems: "center", gap: 22,
        fontSize: 11, fontFamily: "'JetBrains Mono',monospace",
      }}>
        {[
          { dot: C.sec, label: "Available for work" },
          { dot: C.pri, label: "Frontend developer" },
          { dot: C.yel, label: "Fresher" },
        ].map(({ dot, label }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 7, color: C.mid }}>
            <div style={{
              width: 7, height: 7, borderRadius: "50%",
              background: dot, boxShadow: `0 0 8px ${dot}`,
              animation: "pulse 2.4s ease-in-out infinite",
            }} />
            {label}
          </div>
        ))}
      </div>

      {/* Tech marquee */}
      <div className="ha ha6" style={{
        position: "absolute", bottom: 80, left: 0, right: 0,
        overflow: "hidden",
        maskImage: "linear-gradient(90deg,transparent,#fff 14%,#fff 86%,transparent)",
        WebkitMaskImage: "linear-gradient(90deg,transparent,#fff 14%,#fff 86%,transparent)",
      }}>
        <div style={{
          display: "flex", gap: 34,
          animation: "marquee 30s linear infinite",
          width: "max-content",
        }}>
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((t, i) => (
            <span key={i} style={{
              fontSize: 11, color: C.dim,
              fontFamily: "'JetBrains Mono',monospace",
              whiteSpace: "nowrap", letterSpacing: ".06em",
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 24, left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center",
        gap: 6, color: C.dim, fontSize: 10,
        fontFamily: "'JetBrains Mono',monospace",
        letterSpacing: ".14em",
        animation: "scrollBob 2s ease-in-out infinite",
      }}>
        <span>SCROLL</span>
        <div style={{ width: 1, height: 28, background: `linear-gradient(${C.pri},transparent)` }} />
      </div>
    </section>
  );
}
