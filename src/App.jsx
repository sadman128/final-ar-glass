import React, { useMemo, useState } from "react";
import CameraTryOn from "./components/CameraTryOn";
import { GLASSES_STYLES } from "./glassesConfig";

const GlassesIcon = ({ dashed = false, size = 40 }) => (
    <svg width={size} height={Math.round(size * 0.42)} viewBox="0 0 48 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="3" width="18" height="14" rx="5" stroke="currentColor" strokeWidth="2.1" strokeDasharray={dashed ? "3 2" : undefined} />
      <rect x="29" y="3" width="18" height="14" rx="5" stroke="currentColor" strokeWidth="2.1" strokeDasharray={dashed ? "3 2" : undefined} />
      <path d="M19 10C21 7.5 27 7.5 29 10" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeDasharray={dashed ? "3 2" : undefined} />
      <path d="M1 9C0.4 9 0 7.5 0.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M47 9C47.6 9 48 7.5 47.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const App = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showGlasses, setShowGlasses] = useState(true);
  const [cameraBrightness, setCameraBrightness] = useState(1);

  const selectedGlasses = useMemo(() => {
    if (!showGlasses) return null;
    return GLASSES_STYLES[activeIndex];
  }, [activeIndex, showGlasses]);

  const styleName = GLASSES_STYLES[activeIndex]?.name ?? "None";

  const goNext = () => { setShowGlasses(true); setActiveIndex((p) => (p + 1) % GLASSES_STYLES.length); };
  const goPrev = () => { setShowGlasses(true); setActiveIndex((p) => (p - 1 + GLASSES_STYLES.length) % GLASSES_STYLES.length); };

  return (
      <div className="page">

        {/* ── Topbar — full screen width ── */}
        <header className="topbar">
          <div className="topbar-brand">
            <GlassesIcon size={32} />
            <span className="brand-name">AR Glasss</span>
            <span className="brand-divider" />
            <span className="brand-sub">Virtual Try-On</span>
          </div>
          <span className="live-pill">
          <span className="live-dot" />
          Live AR
        </span>
        </header>

        {/* ── Centered 11:9 content ── */}
        <div className="centered-wrap">
          <div className="app">

            {/* ── Camera ── */}
            <div className="camera-section">
              <div className="camera-frame">
                <CameraTryOn selectedGlasses={selectedGlasses} cameraBrightness={cameraBrightness} />
              </div>
              <div className="camera-footer">
                <span className="cam-label"><span className="cam-dot" />Camera Active</span>
                <span className="cam-style">{showGlasses ? styleName : "No Frame"}</span>
              </div>
            </div>

            {/* ── Controls ── */}
            <div className="ctrl-section">

              {/* Frame picker card */}
              <div className="ctrl-card">
                <div className="ctrl-card-header">
                  <span className="ctrl-card-title">Select Frame</span>
                  <span className="ctrl-card-count">{activeIndex + 1} / {GLASSES_STYLES.length}</span>
                </div>


                <div className="style-nav">
                  <button className="arrow-btn" onClick={goPrev}>
                    <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                      <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <span className="style-active-name">{showGlasses ? styleName : "—"}</span>
                  <button className="arrow-btn" onClick={goNext}>
                    <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                <div className="picker-grid">
                  {/* None button FIRST */}
                  <button
                      className={`picker-btn picker-none${!showGlasses ? " active" : ""}`}
                      onClick={() => setShowGlasses(false)}
                  >
                    <GlassesIcon size={36} dashed />
                    <span className="picker-name">None</span>
                  </button>

                  {GLASSES_STYLES.map((g, i) => (
                      <button
                          key={i}
                          className={`picker-btn${activeIndex === i && showGlasses ? " active" : ""}`}
                          onClick={() => { setActiveIndex(i); setShowGlasses(true); }}
                      >
                        <GlassesIcon size={36} />
                        <span className="picker-name">{g.name}</span>
                      </button>
                  ))}
                </div>
              </div>

              {/* Brightness card — vertical slider */}
              <div className="ctrl-card bright-card">
                <div className="ctrl-card-header">
                  <span className="ctrl-card-title">Brightness</span>
                </div>
                <div className="slider-vertical-wrap">
                <span className="slider-icon bright">
                  <svg viewBox="0 0 16 16" fill="none" width="15" height="15"><circle cx="8" cy="8" r="4" stroke="currentColor" strokeWidth="1.8"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.22 3.22l1.41 1.41M11.37 11.37l1.41 1.41M11.37 4.63l-1.41 1.41M4.63 11.37l-1.41 1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </span>
                  <input
                      type="range"
                      className="bright-slider-v"
                      orient="vertical"
                      min={0.5} max={1.8} step={0.05}
                      value={cameraBrightness}
                      onChange={(e) => setCameraBrightness(parseFloat(e.target.value))}
                  />
                  <span className="slider-icon dim">
                  <svg viewBox="0 0 16 16" fill="none" width="12" height="12"><circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.6"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.22 3.22l1.41 1.41M11.37 11.37l1.41 1.41M11.37 4.63l-1.41 1.41M4.63 11.37l-1.41 1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </span>
                </div>
                <span className="bright-value">{Math.round(cameraBrightness * 100)}%</span>
              </div>

            </div>
          </div>
        </div>
      </div>
  );
};

export default App;