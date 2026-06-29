import { useState, useRef } from "react";
import { C } from "../data.js";

/* ─── Section Label ──────────────────────────── */
export function SL({ n, t }) {
  return (
    <p style={{
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 11,
      color: C.pri,
      letterSpacing: ".22em",
      textAlign: "center",
      marginBottom: 10,
      textTransform: "uppercase",
    }}>
      {n} / {t}
    </p>
  );
}

/* ─── Heading H2 ─────────────────────────────── */
export function H2({ children, style = {} }) {
  return (
    <h2 style={{
      fontFamily: "'Space Grotesk',sans-serif",
      fontSize: "clamp(26px,5vw,48px)",
      fontWeight: 700,
      color: C.txt,
      textAlign: "center",
      margin: "0 0 14px",
      letterSpacing: "-.025em",
      ...style,
    }}>
      {children}
    </h2>
  );
}

/* ─── Gradient Highlight ─────────────────────── */
export function GH({ children, grad }) {
  return (
    <span style={{
      background: grad || `linear-gradient(90deg,${C.pri},${C.sec})`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}>
      {children}
    </span>
  );
}

/* ─── Glow Button (cyan/professional) ────────── */
export function Btn({ children, fill = true, onClick, style = {} }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        padding: "11px 28px",
        borderRadius: 6,
        fontFamily: "'Space Grotesk',sans-serif",
        fontWeight: 600,
        fontSize: 14,
        cursor: "pointer",
        border: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        transition: "all 0.25s ease",
        letterSpacing: ".03em",
        ...(fill
          ? {
              background: h
                ? "linear-gradient(135deg,#00E8FF,#00D4FF)"
                : "linear-gradient(135deg,#00D4FF,#009FCC)",
              color: "#050A14",
              fontWeight: 700,
              boxShadow: h
                ? "0 0 28px rgba(0,212,255,.60),0 0 64px rgba(0,212,255,.18)"
                : "0 0 14px rgba(0,212,255,.28)",
              transform: h ? "translateY(-2px) scale(1.03)" : "none",
            }
          : {
              background: "transparent",
              color: C.txt,
              border: `1.5px solid ${h ? C.pri : C.brd}`,
              boxShadow: h ? "0 0 20px rgba(0,212,255,.18)" : "none",
              transform: h ? "translateY(-2px)" : "none",
            }),
        ...style,
      }}
    >
      {children}
    </button>
  );
}

/* ─── Tech Tag ────────────────────────────────── */
export function Tag({ children, color = C.pri }) {
  const rgb =
    color === C.sec ? "0,255,136"
    : color === C.pnk ? "255,107,53"
    : color === C.yel ? "255,184,0"
    : color === C.blu ? "26,111,255"
    : color === C.org ? "255,107,53"
    : "0,212,255";
  return (
    <span style={{
      fontSize: 11,
      padding: "3px 11px",
      borderRadius: 4,
      background: `rgba(${rgb},0.10)`,
      border: `1px solid rgba(${rgb},0.28)`,
      color,
      fontFamily: "'JetBrains Mono',monospace",
      letterSpacing: ".04em",
    }}>
      {children}
    </span>
  );
}

/* ─── Tilt Card ───────────────────────────────── */
export function TiltCard({ children, style = {} }) {
  const ref = useRef(null);
  const onMove = e => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${-y * 11}deg) rotateY(${x * 11}deg) translateZ(10px)`;
    ref.current.style.transition = "transform 0.08s ease";
  };
  const onLeave = () => {
    ref.current.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateZ(0)";
    ref.current.style.transition = "transform 0.55s ease";
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transformStyle: "preserve-3d", willChange: "transform", ...style }}
    >
      {children}
    </div>
  );
}

/* ─── Flip Card ───────────────────────────────── */
export function FlipCard({ front, back, h = 360 }) {
  const [fl, setFl] = useState(false);
  return (
    <div
      style={{ perspective: "1200px", height: h, cursor: "pointer" }}
      onMouseEnter={() => setFl(true)}
      onMouseLeave={() => setFl(false)}
    >
      <div style={{
        position: "relative",
        width: "100%",
        height: "100%",
        transformStyle: "preserve-3d",
        transform: fl ? "rotateY(180deg)" : "rotateY(0)",
        transition: "transform 0.68s cubic-bezier(0.4,0.2,0.2,1)",
      }}>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
          {front}
        </div>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          {back}
        </div>
      </div>
    </div>
  );
}

/* ─── Skill Bar ───────────────────────────────── */
export function SkillBar({ name, pct, color, on, delay = 0 }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 14, color: C.txt, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500 }}>
          {name}
        </span>
        <span style={{
          fontSize: 12, color, fontFamily: "'JetBrains Mono',monospace",
          fontWeight: 600, minWidth: 36, textAlign: "right",
        }}>
          {on ? `${pct}%` : "0%"}
        </span>
      </div>
      <div style={{
        height: 5, background: "rgba(255,255,255,0.05)",
        borderRadius: 2, overflow: "hidden", position: "relative",
      }}>
        <div style={{
          height: "100%",
          width: on ? `${pct}%` : "0%",
          background: `linear-gradient(90deg,${color}55,${color})`,
          borderRadius: 2,
          transition: `width 1.6s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
          position: "relative",
        }}>
          <div style={{
            position: "absolute", right: -1, top: "50%", transform: "translateY(-50%)",
            width: 7, height: 7, borderRadius: "50%", background: color,
            boxShadow: `0 0 8px ${color},0 0 16px ${color}55`,
            opacity: on ? 1 : 0,
            transition: `opacity .3s ease ${delay + 1.4}s`,
          }}/>
        </div>
      </div>
    </div>
  );
}
