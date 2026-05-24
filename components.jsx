/* Tiffin Talkies — shared atoms / icons */

const { useState, useEffect, useRef } = React;

// ------- Marquee-bulb frame (decorative border with bulbs around it)
function MarqueeFrame({ children, className = "" }) {
  return (
    <div className={`marquee-frame ${className}`} style={{
      position: "relative",
      padding: "18px",
      border: "1px solid var(--gold)",
      background: "rgba(15,43,34,0.5)",
    }}>
      <BulbRow side="top" />
      <BulbRow side="bottom" />
      <BulbRow side="left" />
      <BulbRow side="right" />
      {children}
    </div>
  );
}
function BulbRow({ side }) {
  const horiz = side === "top" || side === "bottom";
  const bulbs = Array.from({ length: horiz ? 14 : 6 });
  return (
    <div style={{
      position: "absolute",
      left: horiz ? 12 : (side === "left" ? -4 : "auto"),
      right: horiz ? 12 : (side === "right" ? -4 : "auto"),
      top: side === "top" ? -4 : (horiz ? "auto" : 12),
      bottom: side === "bottom" ? -4 : (horiz ? "auto" : 12),
      display: "flex",
      flexDirection: horiz ? "row" : "column",
      justifyContent: "space-between",
      pointerEvents: "none",
    }}>
      {bulbs.map((_, i) => (
        <span key={i} style={{
          width: 8, height: 8, borderRadius: "50%",
          background: "var(--gold)",
          boxShadow: "0 0 8px var(--gold), 0 0 14px rgba(232,181,71,0.5)",
          animation: `pulse 1.6s ease-in-out ${i * 0.12}s infinite`,
        }} />
      ))}
    </div>
  );
}

// ------- Popcorn icon (used in ratings)
function Popcorn({ filled = true, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 9h14l-1 12H6L5 9z" fill={filled ? "var(--cream)" : "rgba(246,230,189,0.2)"} stroke="var(--gold)" strokeWidth="1" />
      <circle cx="9"  cy="7" r="2.4" fill={filled ? "var(--cream)" : "transparent"} stroke="var(--gold)" strokeWidth="1" />
      <circle cx="13" cy="5" r="2.4" fill={filled ? "var(--cream)" : "transparent"} stroke="var(--gold)" strokeWidth="1" />
      <circle cx="16" cy="7.5" r="2.2" fill={filled ? "var(--cream)" : "transparent"} stroke="var(--gold)" strokeWidth="1" />
      <path d="M7 12l1 7M12 11v8M16 12l-1 7" stroke="var(--terracotta)" strokeWidth="0.8" />
    </svg>
  );
}
function PopRating({ count = 5, of = 5 }) {
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
      {Array.from({ length: of }).map((_, i) => (
        <Popcorn key={i} filled={i < count} size={18} />
      ))}
    </div>
  );
}

// ------- Steam (for hot food). Sits on top of element. position:absolute, parent must be relative.
function Steam({ left = "50%", height = 80 }) {
  return (
    <div className="steam" style={{ left, height }}>
      <span></span><span></span><span></span>
    </div>
  );
}

// ------- Section reveal on scroll
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .9s ease ${delay}s, transform .9s cubic-bezier(.2,.7,.2,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ------- Decorative "Rated PV" badge
function RatedPV() {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "4px 8px",
      border: "1px solid var(--gold)",
      background: "rgba(232,181,71,0.1)",
      fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: 2,
      color: "var(--gold)",
    }}>
      <span style={{
        background: "var(--gold)", color: "var(--green-deep)",
        padding: "2px 4px", fontWeight: 700,
      }}>PV</span>
      RATED · PAKKA PURE VEG
    </div>
  );
}

Object.assign(window, {
  MarqueeFrame, Popcorn, PopRating, Steam, Reveal, RatedPV,
});
