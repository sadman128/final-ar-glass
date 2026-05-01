import React from "react";

// SVG icon instead of emoji — cleaner for luxury UI
const GlassesIcon = () => (
  <svg width="22" height="10" viewBox="0 0 22 10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="7" height="7" rx="3.5" stroke="currentColor" strokeWidth="1.5"/>
    <rect x="14" y="1" width="7" height="7" rx="3.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M8 4.5h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M1 4.5H0M21 4.5h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ICONS = {
  "glasses":       <GlassesIcon />,
  "glasses2":      "○",
  "glasses3":      "◇",
  "glasses4":      "□",
  "oakley":        "◉",
  "deal-with-it":  "☽",
  "heart-shaped":  "♡",
};

const chip = (active) => ({
  flexShrink: 0,
  width: 64,
  height: 64,
  borderRadius: 16,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 0,
  fontSize: 18,
  cursor: "pointer",
  transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
  background: active ? "var(--white)" : "var(--surface)",
  border: active
    ? "1.5px solid var(--gold)"
    : "1.5px solid var(--border)",
  color: active ? "var(--gold)" : "var(--muted)",
  boxShadow: active
    ? "0 0 0 3px rgba(184,151,90,0.12), var(--shadow-md)"
    : "var(--shadow-sm)",
  transform: active ? "translateY(-2px) scale(1.05)" : "scale(1)",
});

const Controls = ({ styles, activeIndex, styleName, onSelect, onNext, onPrevious, onNone, showGlasses, cameraBrightness, onBrightnessChange }) => {
  return (
    <div style={{
      marginTop: 24,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 20,
      animation: "fadeIn 0.5s ease both",
    }}>

      {/* ── Style label ── */}
      <div style={{ textAlign: "center" }}>
        <p style={{
          margin: 0,
          fontSize: 10,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--muted)",
          fontWeight: 500,
        }}>Currently viewing</p>
        <p style={{
          margin: "4px 0 0",
          fontSize: 20,
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 500,
          letterSpacing: "0.06em",
          color: "var(--charcoal)",
        }}>
          {showGlasses ? styleName : "No Glasses"}
        </p>
      </div>

      {/* ── Thumbnail strip ── */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        overflowX: "auto",
        paddingBottom: 6,
        paddingLeft: 4,
        paddingRight: 4,
        width: "100%",
        justifyContent: "center",
        scrollbarWidth: "none",
      }}>
        {/* "None" slot */}
        <button
          type="button"
          onClick={onNone}
          title="No glasses"
          style={chip(!showGlasses)}
        >
          <span style={{ fontSize: 20, lineHeight: 1, fontWeight: 300 }}>✕</span>
          <span style={{ fontSize: 9, letterSpacing: "0.12em", marginTop: 4, textTransform: "uppercase", opacity: 0.7 }}>None</span>
        </button>

        {/* Divider */}
        <div style={{ width: 1, height: 40, background: "var(--border)", flexShrink: 0 }} />

        {styles.map((g, i) => {
          const isActive = showGlasses && i === activeIndex;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => onSelect(i)}
              title={g.name}
              style={chip(isActive)}
            >
              <span style={{ lineHeight: 1 }}>{ICONS[g.id] ?? <GlassesIcon />}</span>
              <span style={{
                fontSize: 9,
                letterSpacing: "0.1em",
                marginTop: 6,
                textTransform: "uppercase",
                opacity: isActive ? 0.9 : 0.55,
                fontWeight: 500,
              }}>{g.name}</span>
            </button>
          );
        })}
      </div>

      {/* ── Nav buttons ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          type="button"
          onClick={onPrevious}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 24px",
            borderRadius: 100,
            border: "1.5px solid var(--border)",
            background: "var(--white)",
            color: "var(--charcoal)",
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.2s",
            boxShadow: "var(--shadow-sm)",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--charcoal)"; }}
        >
          ← Prev
        </button>

        {/* Gold accent button */}
        <button
          type="button"
          onClick={onNext}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "11px 32px",
            borderRadius: 100,
            border: "1.5px solid var(--gold)",
            background: "var(--gold)",
            color: "var(--white)",
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.2s",
            boxShadow: "0 4px 16px rgba(184,151,90,0.28)",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "var(--gold-light)"; e.currentTarget.style.borderColor = "var(--gold-light)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(184,151,90,0.38)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(184,151,90,0.28)"; }}
        >
          Next →
        </button>
      </div>

      {/* ── Brightness Slider ── */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: 280, marginTop: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", width: "100%", fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>
          <span>Darker</span>
          <span style={{ fontWeight: 500, color: "var(--charcoal)" }}>Camera Brightness</span>
          <span>Lighter</span>
        </div>
        <input 
          type="range" 
          min="0.2" 
          max="2" 
          step="0.05" 
          value={cameraBrightness} 
          onChange={(e) => onBrightnessChange(parseFloat(e.target.value))}
          className="modern-slider"
        />
      </div>

      {/* ── Step indicator dots ── */}
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {styles.map((_, i) => (
          <div
            key={i}
            style={{
              width: showGlasses && i === activeIndex ? 18 : 6,
              height: 6,
              borderRadius: 100,
              background: showGlasses && i === activeIndex ? "var(--gold)" : "var(--border)",
              transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
            }}
          />
        ))}
      </div>

    </div>
  );
};

export default Controls;
