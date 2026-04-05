import { useEffect, useState } from "react";
import { useLang } from "../context/LangContext";
import { translations } from "../translations";

export default function Hero() {
  const { lang } = useLang();
  const T = translations[lang].hero;

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt  = (n) => String(n).padStart(2, "0");
  const clock = `${fmt(time.getHours())}:${fmt(time.getMinutes())}:${fmt(time.getSeconds())}`;
  const date  = `${time.getFullYear()}-${fmt(time.getMonth()+1)}-${fmt(time.getDate())}`;

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-orb hero-orb--1" />
      <div className="hero-orb hero-orb--2" />

      <div className="container hero-inner">

        {/* ── Left col ── */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            {T.badge}
          </div>
          <h1 className="hero-title">
            {T.titleBefore} <span className="accent">{T.titleAccent}</span>
            <br />{T.titleAfter}
          </h1>
          <p className="hero-sub">{T.sub}</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollTo("products")}>
              {T.btnProducts}
            </button>
            <button className="btn btn-outline-light" onClick={() => scrollTo("contact")}>
              {T.btnContact}
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">35+</span><span className="stat-label">{T.stat1}</span></div>
            <div className="stat"><span className="stat-num">4K</span><span className="stat-label">{T.stat2}</span></div>
            <div className="stat"><span className="stat-num">500m</span><span className="stat-label">{T.stat3}</span></div>
            <div className="stat"><span className="stat-num">24/7</span><span className="stat-label">{T.stat4}</span></div>
          </div>
        </div>

        {/* ── Right col — live feed ── */}
        <div className="hero-visual">
          <div className="livefeed">

            {/* ── Top bar ── */}
            <div className="lf-topbar">
              <div className="lf-rec"><span className="lf-recdot" />REC</div>
              <div className="lf-camid">CAM-04 · IPC-3601 · Entrance</div>
              <div className="lf-clock">
                <span className="lf-date">{date}</span>
                <span className="lf-time">{clock}</span>
              </div>
            </div>

            {/* ── Scene ── */}
            <div className="lf-scene">
              <div className="lf-sky" />
              {[...Array(18)].map((_, i) => (
                <div key={i} className="lf-star" style={{
                  top:  `${Math.sin(i * 137.5) * 40 + 20}%`,
                  left: `${((i * 61) % 100)}%`,
                  animationDelay: `${(i * 0.4) % 3}s`
                }} />
              ))}
              <div className="lf-skyline">
                <div className="lf-bld" style={{ height:"55%", width:"9%",  left:"2%"  }}><div className="lf-bld-top" /></div>
                <div className="lf-bld" style={{ height:"80%", width:"13%", left:"12%" }}><div className="lf-bld-top" /><div className="lf-antenna" /></div>
                <div className="lf-bld" style={{ height:"48%", width:"8%",  left:"26%" }}><div className="lf-bld-top" /></div>
                <div className="lf-bld" style={{ height:"70%", width:"11%", left:"60%" }}><div className="lf-bld-top" /></div>
                <div className="lf-bld" style={{ height:"90%", width:"15%", left:"72%" }}><div className="lf-bld-top" /><div className="lf-antenna" /></div>
                <div className="lf-bld" style={{ height:"40%", width:"7%",  right:"2%" }}><div className="lf-bld-top" /></div>
              </div>
              <div className="lf-street">
                <div className="lf-lane" />
                <div className="lf-lane lf-lane--r" />
              </div>
              <div className="lf-car">
                <div className="lf-car__light lf-car__light--l" />
                <div className="lf-car__light lf-car__light--r" />
                <div className="lf-car__body">
                  <div className="lf-car__roof" />
                  <div className="lf-car__wheel lf-car__wheel--f" />
                  <div className="lf-car__wheel lf-car__wheel--r" />
                </div>
              </div>
              <div className="lf-person">
                <div className="lf-person__head" />
                <div className="lf-person__body" />
                <div className="lf-person__legs" />
              </div>
              {[...Array(22)].map((_, i) => (
                <div key={i} className="lf-rain" style={{
                  left: `${(i * 47) % 100}%`,
                  animationDuration: `${0.6 + (i % 4) * 0.15}s`,
                  animationDelay:    `${(i * 0.13) % 1}s`,
                  opacity: 0.25 + (i % 3) * 0.1
                }} />
              ))}
              <div className="lf-box lf-box--car">
                <span className="lf-box__label">VEHICLE</span>
                <span className="lf-box__conf">99%</span>
              </div>
              <div className="lf-box lf-box--person">
                <span className="lf-box__label">PERSON</span>
                <span className="lf-box__conf">97%</span>
              </div>
              <div className="lf-scanline" />
              <div className="lf-vignette" />
            </div>

            {/* ── Bottom bar ── */}
            <div className="lf-bottombar">
              <span className="lf-tag lf-tag--on">● ONLINE</span>
              <span className="lf-tag">4K · 30fps</span>
              <span className="lf-tag">H.265+</span>
              <span className="lf-tag">IR 60m</span>
              <span className="lf-tag lf-tag--alert">⚠ MOTION</span>
              <span className="lf-tag lf-tag--hdd">💾 2.4TB</span>
            </div>
          </div>

          <div className="hero-float hero-float--1">🔒 H.265+ Compression</div>
          <div className="hero-float hero-float--2">🌙 Night Vision Active</div>
        </div>

      </div>
    </section>
  );
}
