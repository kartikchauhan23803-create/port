import { useState, useEffect } from "react";
import { C } from "../data.js";

const links = [
  { id: "hero",       l: "Home"       },
  { id: "about",      l: "About"      },
  { id: "education",  l: "Education"  },
  { id: "projects",   l: "Projects"   },
  { id: "skills",     l: "Skills"     },
  { id: "contact",    l: "Contact"    },
];

export default function Nav({ active }) {
  const [sc, setSc] = useState(false);
  useEffect(() => {
    const f = () => setSc(window.scrollY > 40);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 clamp(16px,3vw,56px)", height: 60,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: sc ? "rgba(5,10,20,0.96)" : "transparent",
      backdropFilter: sc ? "blur(20px)" : "none",
      borderBottom: sc ? "1px solid rgba(0,212,255,0.12)" : "1px solid transparent",
      transition: "all .3s ease",
    }}>
      {/* Logo — terminal style */}
      <div
        onClick={() => go("hero")}
        style={{
          fontFamily: "'JetBrains Mono',monospace",
          fontWeight: 700, fontSize: 16,
          color: C.pri,
          letterSpacing: ".06em", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6,
        }}
      >
        <span style={{ color: C.sec }}>{'<'}</span>
        AM
        <span style={{ color: C.sec }}>{'/>'}</span>
      </div>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: 2 }}>
        {links.map(({ id, l }) => (
          <button
            key={id}
            onClick={() => go(id)}
            style={{
              background: active === id ? "rgba(0,212,255,0.08)" : "none",
              border: "none", cursor: "pointer",
              padding: "6px 12px", borderRadius: 4,
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 500, fontSize: 13,
              color: active === id ? C.pri : C.mid,
              transition: "color .2s ease, background .2s ease",
              letterSpacing: ".01em",
              borderBottom: active === id ? `1px solid ${C.pri}` : "1px solid transparent",
            }}
          >
            {l}
          </button>
        ))}
      </div>
    </nav>
  );
}
