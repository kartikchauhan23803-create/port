import { useState } from "react";
import { SL, H2, GH, TiltCard, Btn } from "./UI.jsx";
import { C, SOCIAL_LINKS } from "../data.js";

export default function Contact({ on }) {
  const [f, setF] = useState({ name: "", email: "", subject: "", msg: "" });
  const [sent, setSent] = useState(false);

  const inp = {
    width: "100%", padding: "13px 17px",
    background: "rgba(255,255,255,0.04)",
    border: `1px solid ${C.brd}`,
    borderRadius: 12, color: C.txt, fontSize: 15,
    fontFamily: "'Inter',sans-serif",
    outline: "none", resize: "none", boxSizing: "border-box",
  };

  return (
    <section id="contact" style={{ position: "relative", zIndex: 1, padding: "110px 20px 160px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <SL n="06" t="Contact" />
        <H2>Let's <GH grad={`linear-gradient(90deg,${C.pnk},${C.pri})`}>Connect</GH></H2>
        <p style={{ textAlign: "center", color: C.mid, fontSize: 16, margin: "0 0 48px" }}>
          Have a project in mind? I'd love to hear about it.
        </p>

        <div style={{
          opacity: on ? 1 : 0,
          transform: on ? "translateY(0)" : "translateY(32px)",
          transition: "opacity .85s ease .15s, transform .85s ease .15s",
        }}>
          <TiltCard>
            <div style={{
              background: C.card,
              border: `1px solid ${C.brd}`,
              borderRadius: 26, padding: 42,
              boxShadow: "0 34px 84px rgba(0,0,0,.58),0 0 64px rgba(124,109,255,.07)",
            }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "46px 0" }}>
                  <div style={{ fontSize: 52, marginBottom: 18 }}>✨</div>
                  <h3 style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: 24, fontWeight: 700, color: C.txt, margin: "0 0 10px",
                  }}>
                    Message Sent!
                  </h3>
                  <p style={{ color: C.mid, fontSize: 15 }}>
                    Thanks for reaching out. I'll reply within 24 hours.
                  </p>
                </div>
              ) : (
                <div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                    <input
                      className="ci"
                      placeholder="Your Name"
                      value={f.name}
                      onChange={e => setF({ ...f, name: e.target.value })}
                      style={inp}
                    />
                    <input
                      className="ci"
                      placeholder="your@email.com"
                      type="email"
                      value={f.email}
                      onChange={e => setF({ ...f, email: e.target.value })}
                      style={inp}
                    />
                  </div>
                  <input
                    className="ci"
                    placeholder="Subject"
                    value={f.subject}
                    onChange={e => setF({ ...f, subject: e.target.value })}
                    style={{ ...inp, display: "block", marginBottom: 14 }}
                  />
                  <textarea
                    className="ci"
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={f.msg}
                    onChange={e => setF({ ...f, msg: e.target.value })}
                    style={{ ...inp, display: "block", marginBottom: 24 }}
                  />
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <Btn onClick={() => { if (f.name && f.email && f.msg) setSent(true); }}>
                      Send Message →
                    </Btn>
                    <span style={{ fontSize: 12, color: C.dim }}>Usually responds in &lt; 24h</span>
                  </div>
                </div>
              )}
            </div>
          </TiltCard>
        </div>

        {/* Social links */}
        <div style={{ display: "flex", justifyContent: "center", gap: 28, marginTop: 44, flexWrap: "wrap" }}>
          {["GitHub", "LinkedIn", "Twitter", "Read.cv", "Netlify"].map(s => (
            <a
              key={s}
              href={SOCIAL_LINKS[s]}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: C.dim, fontSize: 13,
                fontFamily: "'Space Grotesk',sans-serif",
                transition: "color .2s ease",
                letterSpacing: ".03em",
                textDecoration: "none",
              }}
              onMouseEnter={e => e.currentTarget.style.color = C.pri}
              onMouseLeave={e => e.currentTarget.style.color = C.dim}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
