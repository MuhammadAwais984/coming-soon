"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

// ─── Countdown Hook ────────────────────────────────────────────────────────────
function useCountdown(targetDate: string) {
  const calculate = useCallback(() => {
    const diff = new Date(targetDate).getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  }, [targetDate]);

  const [time, setTime] = useState(calculate);
  useEffect(() => {
    const id = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(id);
  }, [calculate]);
  return time;
}

// ─── Countdown Block ───────────────────────────────────────────────────────────
function CountBlock({ value, label }: { value: number; label: string }) {
  return (
    <div style={styles.countBlock}>
      <span style={styles.countNumber}>{String(value).padStart(2, "0")}</span>
      <span style={styles.countLabel}>{label}</span>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ComingSoonPage() {
  // Set your actual launch date here
  const LAUNCH_DATE = "2025-09-01T00:00:00";
  const time = useCountdown(LAUNCH_DATE);

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.6; }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes scanline {
          0%   { top: -4px; }
          100% { top: 100%; }
        }

        * { box-sizing: border-box; }

        .fade-1 { animation: fadeUp .8s ease both .1s; }
        .fade-2 { animation: fadeUp .8s ease both .35s; }
        .fade-3 { animation: fadeUp .8s ease both .6s; }
        .fade-4 { animation: fadeUp .8s ease both .85s; }
        .fade-5 { animation: fadeUp .8s ease both 1.1s; }

        .notify-btn {
          background: #C8A96E;
          color: #0a0a0a;
          border: none;
          padding: 14px 32px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          font-size: 15px;
          letter-spacing: .05em;
          cursor: pointer;
          transition: background .2s, transform .15s;
          white-space: nowrap;
        }
        .notify-btn:hover {
          background: #e0c080;
          transform: translateY(-1px);
        }

        .social-link {
          color: #888;
          text-decoration: none;
          font-size: 13px;
          letter-spacing: .08em;
          text-transform: uppercase;
          transition: color .2s;
        }
        .social-link:hover { color: #C8A96E; }

        input::placeholder { color: #555; }
        input:focus { outline: none; border-color: #C8A96E !important; }
      `}</style>

      <main style={styles.page}>
        {/* Decorative grid */}
        <div style={styles.gridOverlay} aria-hidden="true" />
        {/* Accent glow */}
        <div style={styles.glow} aria-hidden="true" />

        <div style={styles.container}>
          {/* ── Logo / Brand ──────────────────────────────── */}
          <header className="fade-1" style={styles.header}>
            <Image
              src={"/web-app-manifest-192x192.png"}
              alt="RHF pakistan logo"
              width={100}
              height={100}
            />
            <div style={styles.logoMark}>Regional Heritage Food</div>
            <span style={styles.logoSub}>PAKISTAN</span>
          </header>

          {/* ── Headline ──────────────────────────────────── */}
          <section style={{ textAlign: "center" }}>
            <p className="fade-2" style={styles.eyebrow}>
              ◆ &nbsp;Something remarkable is being built&nbsp; ◆
            </p>
            <h1 className="fade-2" style={styles.headline}>
              We're Coming
              <br />
              <span style={styles.headlineAccent}>Soon.</span>
            </h1>
            <p className="fade-3" style={styles.subtext}>
              RHF Pakistan is preparing to launch. Our platform is being
              carefully tested and will be live at{" "}
              <strong style={{ color: "#C8A96E" }}>rhfpakistan.com</strong> very
              soon.
            </p>
          </section>

          {/* ── Divider ───────────────────────────────────── */}
          <div className="fade-4" style={styles.divider} />
        </div>
      </main>
    </>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#080808",
    color: "#f0ece4",
    fontFamily: "'DM Sans', sans-serif",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    padding: "40px 20px",
  },
  gridOverlay: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(200,169,110,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,.04) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
    pointerEvents: "none",
  },
  glow: {
    position: "absolute",
    top: "-20%",
    left: "50%",
    transform: "translateX(-50%)",
    width: "700px",
    height: "400px",
    background:
      "radial-gradient(ellipse at center, rgba(200,169,110,.12) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  container: {
    position: "relative",
    zIndex: 1,
    maxWidth: "680px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "36px",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
  },
  logoMark: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "52px",
    fontWeight: 900,
    letterSpacing: "0.12em",
    background:
      "linear-gradient(135deg, #C8A96E 0%, #f0d898 50%, #C8A96E 100%)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    animation: "shimmer 3s linear infinite",
    textAlign: "center",
  },
  logoSub: {
    fontSize: "11px",
    letterSpacing: "0.5em",
    color: "#888",
    textTransform: "uppercase" as const,
  },
  eyebrow: {
    fontSize: "12px",
    letterSpacing: "0.2em",
    color: "#C8A96E",
    textTransform: "uppercase" as const,
    margin: 0,
    opacity: 0.8,
  },
  headline: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(52px, 10vw, 88px)",
    fontWeight: 900,
    lineHeight: 1.05,
    margin: "16px 0 0",
    color: "#f0ece4",
  },
  headlineAccent: {
    background:
      "linear-gradient(135deg, #C8A96E 0%, #f0d898 50%, #C8A96E 100%)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    animation: "shimmer 3s linear infinite",
  },
  subtext: {
    color: "#9a9490",
    fontSize: "16px",
    lineHeight: 1.7,
    maxWidth: "540px",
    margin: "20px auto 0",
  },
  countdown: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(255,255,255,.03)",
    border: "1px solid rgba(200,169,110,.15)",
    padding: "28px 40px",
    width: "100%",
    justifyContent: "center",
  },
  countBlock: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: "72px",
  },
  countNumber: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(36px, 7vw, 56px)",
    fontWeight: 700,
    color: "#C8A96E",
    lineHeight: 1,
  },
  countLabel: {
    fontSize: "10px",
    letterSpacing: "0.15em",
    color: "#666",
    textTransform: "uppercase" as const,
    marginTop: "6px",
  },
  countDivider: {
    fontSize: "40px",
    color: "rgba(200,169,110,.3)",
    fontFamily: "'Playfair Display', serif",
    paddingBottom: "18px",
  },
  form: {
    display: "flex",
    width: "100%",
    gap: "0",
  },
  input: {
    flex: 1,
    background: "rgba(255,255,255,.04)",
    border: "1px solid rgba(200,169,110,.25)",
    borderRight: "none",
    color: "#f0ece4",
    fontSize: "15px",
    padding: "14px 20px",
    fontFamily: "'DM Sans', sans-serif",
    transition: "border-color .2s",
  },
  successMsg: {
    color: "#6fcf8a",
    fontSize: "14px",
    margin: "-20px 0 0",
    letterSpacing: ".04em",
  },
  errorMsg: {
    color: "#e07070",
    fontSize: "14px",
    margin: "-20px 0 0",
    letterSpacing: ".04em",
  },
  divider: {
    width: "100%",
    height: "1px",
    background:
      "linear-gradient(90deg, transparent, rgba(200,169,110,.3), transparent)",
  },
  footer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
  },
  footerContact: {
    fontSize: "14px",
    color: "#777",
    margin: 0,
  },
  socialLinks: {
    display: "flex",
    gap: "28px",
    flexWrap: "wrap" as const,
    justifyContent: "center",
  },
  copyright: {
    fontSize: "12px",
    color: "#444",
    margin: "8px 0 0",
    letterSpacing: ".04em",
  },
};
