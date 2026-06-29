import { useRef, useEffect } from "react";
import "./index.css";

import ThreeBackground from "./components/ThreeBackground.jsx";
import Nav             from "./components/Nav.jsx";
import Hero            from "./components/Hero.jsx";
import About           from "./components/About.jsx";
import Education       from "./components/Education.jsx";
import Projects        from "./components/Projects.jsx";
import Skills          from "./components/Skills.jsx";
import Contact         from "./components/Contact.jsx";

import { useTypewriter, useVisibility } from "./hooks.js";
import { C } from "./data.js";

export default function App() {
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const { vis, act } = useVisibility();

  const typed = useTypewriter([
    "Software Developer",
    "Full Stack Engineer",
    "IT Systems Architect",
    "Cloud & DevOps Expert",
    "Open Source Contributor",
  ]);

  useEffect(() => {
    const h = e => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  return (
    <>
      <ThreeBackground mouseRef={mouseRef} />
      <Nav active={act} />

      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero        typed={typed} />
        <About       on={vis.has("about")} />
        <Education   on={vis.has("education")} />
        <Projects    on={vis.has("projects")} />
        <Skills      on={vis.has("skills")} />
        <Contact     on={vis.has("contact")} />
      </main>

      {/* Section dividers */}
      <style>{`
        section + section {
          border-top: 1px solid rgba(0,212,255,0.06);
        }
      `}</style>

      <footer style={{
        position: "relative", zIndex: 1,
        textAlign: "center", padding: "22px 20px",
        fontSize: 12, color: C.mid,
        borderTop: "1px solid rgba(0,212,255,0.09)",
        fontFamily: "'JetBrains Mono',monospace",
        background: "rgba(5,10,20,.88)",
        backdropFilter: "blur(12px)",
        letterSpacing: ".06em",
      }}>
        <span style={{ color: C.sec }}>{'>'}</span>
        &nbsp;© 2026 Kartik Chauhan&nbsp;
        <span style={{ color: C.dim }}>·</span>
        &nbsp;Built with React + Vite + Three.js&nbsp;
        <span style={{ color: C.pri }}>✦</span>
      </footer>
    </>
  );
}
