/* Tiffin Talkies — Full Menu section + zoom modal */

function MenuZoomModal({ src, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <div className="modal-back" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      <div className="zoom-image-wrap">
        <img src={src} alt="Tiffin Talkies full menu" />
      </div>
      <div style={{
        position: "absolute", bottom: 18, left: 24, zIndex: 2,
        fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: 2,
        color: "var(--gold)", textTransform: "uppercase",
      }}>
        ESC OR TAP OUTSIDE TO CLOSE · SCROLL TO PAN
      </div>
    </div>
  );
}

function FullMenu() {
  const [open, setOpen] = useState(false);
  const cardRef = useRef(null);
  const src = "assets/menu-card.png";

  const goFullscreen = () => {
    const el = cardRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (el.requestFullscreen) {
      el.requestFullscreen();
    }
  };

  return (
    <section className="fullmenu" id="full-menu">
      <div className="section-pad" style={{ paddingTop: 110, paddingBottom: 120 }}>
        <div>
          <Reveal>
            <span className="section-eyebrow">Reel 03 · The Programme</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title">The <em>Full</em> Programme</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="section-sub">
              Every showtime, every screen, every dish. Tap the playbill to zoom in,
              or download a copy for the road.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="fullmenu-frame">
            <div className="fullmenu-stamp">
              <span>
                THE<br/>PROGRAMME
                <small>★ EST. 2024 ★</small>
              </span>
            </div>
            <div className="fullmenu-card" ref={cardRef} onClick={() => setOpen(true)} role="button" tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter") setOpen(true); }}>
              <img src={src} alt="Tiffin Talkies full menu" />
              <div className="zoom-hint">⌕ Click to Zoom</div>
            </div>
            <div className="fullmenu-actions">
              <a className="btn-primary" href={src} download="tiffin-talkies-menu.png">
                ⬇ Download Menu
              </a>
              <button className="btn-ghost" onClick={goFullscreen}>
                ⛶ Open Fullscreen
              </button>
              <button className="btn-ghost" onClick={() => setOpen(true)}>
                ⌕ View Larger
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {open && <MenuZoomModal src={src} onClose={() => setOpen(false)} />}
    </section>
  );
}

Object.assign(window, { FullMenu, MenuZoomModal });
