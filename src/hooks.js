import { useState, useEffect, useRef } from "react";

/* ─── Typewriter hook ─────────────────────── */
export function useTypewriter(words, ts = 85, es = 42, pause = 2100) {
  const [display, setDisplay] = useState("");
  const wi  = useRef(0);
  const ci  = useRef(0);
  const ph  = useRef("type");

  useEffect(() => {
    let cancelled = false;
    let tid;

    const tick = () => {
      if (cancelled) return;
      const w = words[wi.current];

      if (ph.current === "type") {
        if (ci.current < w.length) {
          ci.current++;
          setDisplay(w.slice(0, ci.current));
          tid = setTimeout(tick, ts);
        } else {
          ph.current = "erase";
          tid = setTimeout(tick, pause);
        }
      } else {
        if (ci.current > 0) {
          ci.current--;
          setDisplay(w.slice(0, ci.current));
          tid = setTimeout(tick, es);
        } else {
          wi.current = (wi.current + 1) % words.length;
          ph.current = "type";
          tid = setTimeout(tick, 320);
        }
      }
    };

    tid = setTimeout(tick, 700);
    return () => { cancelled = true; clearTimeout(tid); };
  }, []);

  return display;
}

/* ─── Intersection observer hook ─────────── */
export function useVisibility(threshold = 0.15) {
  const [vis, setVis] = useState(new Set(["hero"]));
  const [act, setAct] = useState("hero");

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setVis(p => new Set([...p, e.target.id]));
          setAct(e.target.id);
        }
      });
    }, { threshold });

    setTimeout(() => {
      document.querySelectorAll("section[id]").forEach(s => obs.observe(s));
    }, 300);

    return () => obs.disconnect();
  }, []);

  return { vis, act };
}
