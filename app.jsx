/* Tiffin Talkies — main app */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#E8B547",
  "showIntro": true,
  "filmGrain": true,
  "marqueeBulbs": true,
  "headline": "Serving Blockbuster Flavours Every Show"
}/*EDITMODE-END*/;

function Intro({ onDone }) {
  const [n, setN] = useState(3);
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (n <= 0) {
      const t = setTimeout(() => { setShow(false); onDone && onDone(); }, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setN(n - 1), 900);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <div className={`intro ${!show ? "gone" : ""}`}>
      <div className="reel">
        <div className="count" key={n}>{n > 0 ? n : "★"}</div>
        <div className="label">Reel 01 · Now Playing</div>
      </div>
      <button className="skip" onClick={() => { setShow(false); onDone && onDone(); }}>Skip Intro →</button>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [introDone, setIntroDone] = useState(!t.showIntro);
  const [reserveOpen, setReserveOpen] = useState(false);

  // apply accent color
  useEffect(() => {
    document.documentElement.style.setProperty("--gold", t.accent);
  }, [t.accent]);

  // global event listener for "Reserve Seat" buttons across the page
  useEffect(() => {
    const open = () => setReserveOpen(true);
    window.addEventListener("open-reserve", open);
    return () => window.removeEventListener("open-reserve", open);
  }, []);

  return (
    <>
      {t.showIntro && !introDone && <Intro onDone={() => setIntroDone(true)} />}
      {t.filmGrain && <div className="grain" aria-hidden="true"></div>}
      <div className="vignette" aria-hidden="true"></div>

      <Nav />
      <Hero headline={t.headline} />
      <Menu />
      <FullMenu />
      <Experience />
      <Instagram />
      <Reviews />
      <Visit />
      <Footer />

      {reserveOpen && <ReserveModal onClose={() => setReserveOpen(false)} />}

      <TweaksPanel title="Tweaks · Director's Cut">
        <TweakSection label="Cinema">
          <TweakToggle label="Opening countdown" value={t.showIntro}
            onChange={(v) => setTweak("showIntro", v)} />
          <TweakToggle label="Film grain overlay" value={t.filmGrain}
            onChange={(v) => setTweak("filmGrain", v)} />
        </TweakSection>
        <TweakSection label="Marquee">
          <TweakColor
            label="Accent (marquee gold)"
            value={t.accent}
            onChange={(v) => setTweak("accent", v)}
            options={["#E8B547", "#C16B3F", "#3E6B3A", "#F6E6BD"]}
          />
        </TweakSection>
        <TweakSection label="Copy">
          <TweakText label="Hero headline" value={t.headline}
            onChange={(v) => setTweak("headline", v)} />
        </TweakSection>
        <TweakSection label="Booking">
          <TweakButton label="Open Reserve Seat" onClick={() => setReserveOpen(true)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
