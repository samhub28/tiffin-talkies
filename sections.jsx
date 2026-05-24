/* Tiffin Talkies — sections */

const FEATURES = [
  { id:"01", short:"GHEE", name:"Ghee Podi Idli",
    img:"assets/ghee-podi-idli.png",
    genre:"Cult Classic", runtime:"4 min",
    price:"₹120", rating:5,
    desc:"Pillow-soft idlis tossed in roasted gunpowder & first-press ghee. The hero entry." },
  { id:"02", short:"PUNUGULU", name:"Bezawada Chitti Punugulu",
    img:"assets/punugulu.png",
    genre:"Action Hit", runtime:"5 min",
    price:"₹90", rating:5,
    desc:"Crispy outside, molten inside — served with allam, coconut & onion. Plot twist guaranteed." },
  { id:"03", short:"SAMBAR", name:"Sambar Vada",
    img:"assets/sambar-vada.png",
    genre:"Family Drama", runtime:"6 min",
    price:"₹110", rating:4,
    desc:"Crispy outside, soft inside. Sambhar that steals the show — slow, warm, universally loved." },
  { id:"04", short:"RAVA", name:"Rava Dosa",
    img:"assets/rava-dosa.png",
    genre:"Mass Entertainer", runtime:"8 min",
    price:"₹140", rating:5,
    desc:"Lace-thin, sky-tall, crackle-loud. Crispy, golden, irresistible — full paisa vasool." },
];

/* ============================================================
   NAV
============================================================ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`topnav ${scrolled ? "scrolled" : ""}`}>
      <a href="#top" className="brand">
        <div className="brand-mark"><span>TT</span></div>
        <div className="brand-text">
          TIFFIN TALKIES
          <small>★ PAKKA PURE VEG ★</small>
        </div>
      </a>
      <div className="nav-links">
        <a href="#menu">Now Showing</a>
        <a href="#full-menu">Programme</a>
        <a href="#experience">The Theatre</a>
        <a href="#reels">Reels</a>
        <a href="#reviews">Reviews</a>
        <a href="#visit">Visit</a>
      </div>
      <a href="#full-menu" className="nav-cta" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("open-reserve")); }}>Reserve Seat →</a>
    </nav>
  );
}

/* ============================================================
   HERO  — split layout, interactive food poster selector
============================================================ */
function Hero({ headline = "Serving Blockbuster Flavours Every Show" }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [wiping, setWiping] = useState(false);
  const timerRef = useRef(null);

  const switchTo = (i) => {
    if (i === activeIdx) return;
    setWiping(true);
    setTimeout(() => setActiveIdx(i), 280);
    setTimeout(() => setWiping(false), 700);
  };

  // auto-cycle every 5.5s
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActiveIdx((i) => {
        setWiping(true);
        setTimeout(() => setWiping(false), 700);
        return (i + 1) % FEATURES.length;
      });
    }, 5500);
    return () => clearInterval(timerRef.current);
  }, []);

  // pause on hover
  const pause = () => { clearInterval(timerRef.current); };
  const resume = () => {
    timerRef.current = setInterval(() => {
      setActiveIdx((i) => (i + 1) % FEATURES.length);
    }, 5500);
  };

  const words = headline.split(" ");
  const first = words[0] || "";
  const block = words[1] || "";
  const rest = words.slice(2).join(" ");

  const active = FEATURES[activeIdx];

  return (
    <header className="hero" id="top">
      <div className="hero-bg-layer"></div>
      <div className="perf-strip top"></div>

      <div className="hero-content">
        <div className="hero-left">
          <Reveal>
            <span className="now-showing"><span className="dot"></span>Now Showing · Daily 7am — 11pm</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1>
              {first} <em className="gold">{block}</em><br/>
              {rest}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="subline">
              A pure-veg South Indian theatre in Puppalguda, Hyderabad — where every
              tiffin gets a marquee, every chutney an ovation, and every table a front-row seat.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="ctas">
              <a href="#full-menu" className="btn-primary">▶ Watch Menu Trailer</a>
              <a href="#visit" className="btn-ghost" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("open-reserve")); }}>◷ Reserve Your Seat</a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="hero-right" onMouseEnter={pause} onMouseLeave={resume}>
            <div className="hero-poster-frame">
              <div className="hero-poster-perf l"></div>
              <div className="hero-poster-perf r"></div>
              {FEATURES.map((f, i) => (
                <img
                  key={f.id}
                  src={f.img}
                  alt={f.name}
                  className={`hero-poster-img ${i === activeIdx ? "is-active" : ""}`}
                />
              ))}
              <div className={`hero-poster-wipe ${wiping ? "run" : ""}`}></div>
              <div className="hero-poster-badge">
                <span className="red"></span>
                NOW SHOWING · REEL 0{activeIdx + 1}
              </div>
              <div className="hero-poster-meta">
                <span>{active.genre}</span>
                <span className="runtime">{active.runtime}</span>
              </div>
              <Steam left="78%" height={120} />
            </div>
          </div>
        </Reveal>
      </div>

      {/* selector tabs */}
      <div className="hero-tabs">
        {FEATURES.map((f, i) => (
          <button
            key={f.id}
            className={`hero-tab ${i === activeIdx ? "is-active" : ""}`}
            onClick={() => switchTo(i)}
            onMouseEnter={() => switchTo(i)}
            aria-pressed={i === activeIdx}
          >
            <div>
              <div className="num">{f.id}</div>
              <div className="lab">{f.genre}</div>
            </div>
            <div className="nm">{f.short === "GHEE" ? "Ghee Podi Idli" : f.short === "PUNUGULU" ? "Chitti Punugulu" : f.short === "SAMBAR" ? "Sambar Vada" : "Rava Dosa"}</div>
          </button>
        ))}
      </div>

      <div className="scroll-cue">Reel 02 ↓</div>
      <div className="perf-strip bottom"></div>
    </header>
  );
}

/* ============================================================
   MENU — Now Showing
============================================================ */
function Menu() {
  return (
    <section className="menu" id="menu">
      <div className="section-pad">
        <div className="menu-head">
          <div>
            <Reveal>
              <span className="section-eyebrow">Reel 02 · The Showreel</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-title">Now <em>Showing</em></h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="section-sub" style={{ alignSelf: "flex-end" }}>
              Four screens. Four sold-out shows. Hover any poster to play the trailer —
              the kitchen takes it from there.
            </p>
          </Reveal>
        </div>

        <div className="menu-grid">
          {FEATURES.map((m, idx) => (
            <Reveal key={m.id} delay={idx * 0.08}>
              <article className="poster">
                <div className="poster-art">
                  <img src={m.img} alt={m.name} />
                  <div className="rated">{m.id} · CERT PV</div>
                  <div className="price">{m.price}</div>
                  <div className="play">
                    <div className="play-btn"><span>PLAY TRAILER</span></div>
                  </div>
                  {idx === 0 && <Steam left="50%" />}
                </div>
                <div className="poster-meta">
                  <div className="name">{m.name}</div>
                  <div className="genre">Genre · {m.genre} · {m.runtime}</div>
                  <p className="desc">{m.desc}</p>
                  <div className="rating">
                    <PopRating count={m.rating} of={5} />
                    <span>{m.rating}.0 / 5 popcorns</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   EXPERIENCE
============================================================ */
function Experience() {
  const features = [
    { ic:"V",  nm:"100% Pure Veg" },
    { ic:"F",  nm:"Family Friendly" },
    { ic:"S",  nm:"Student Friendly" },
    { ic:"⚡", nm:"Fast Service" },
    { ic:"A",  nm:"Authentic Andhra" },
    { ic:"₹",  nm:"Pocket Friendly" },
  ];
  return (
    <section className="experience" id="experience">
      <div className="section-pad">
        <div className="exp-grid">
          <Reveal>
            <div className="exp-collage">
              <div className="exp-card c1">
                <img src="assets/ghee-podi-idli.png" alt="" />
                <span className="tag">[ MORNING · FIRST SHOW ]</span>
              </div>
              <div className="exp-card c2">
                <img src="assets/punugulu.png" alt="" />
                <span className="tag">[ SNACK · MATINEE ]</span>
              </div>
              <div className="exp-card c3">
                <img src="assets/rava-dosa.png" alt="" />
                <span className="tag">[ LIVE · FROM THE TAWA ]</span>
              </div>
              <div className="exp-card c4">
                <img src="assets/sambar-vada.png" alt="" />
                <span className="tag">[ FAMILY · INTERVAL ]</span>
              </div>
              <div className="exp-stamp">
                <span>
                  FRONT<br/>ROW<br/>SEATING
                  <small>SINCE DAY ONE</small>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="exp-text">
              <span className="section-eyebrow">Reel 03 · The Theatre</span>
              <h2>More than a tiffin spot.<br/><em>Every table is front-row seating.</em></h2>
              <p className="lead">
                Andhra-Telangana tiffin culture meets the warm hum of a single-screen
                cinema. Steel tumblers clinking like applause. Idlis arriving in pairs
                like opening credits. Stay through the interval — that's when the dosa drops.
              </p>
              <div className="exp-features">
                {features.map((f) => (
                  <div className="exp-feature" key={f.nm}>
                    <div className="ic">{f.ic}</div>
                    <div className="nm">{f.nm}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   INSTAGRAM REEL CAROUSEL
============================================================ */
const REELS = [
  { caption:"GHEE POUR · POV",          views:"124K", likes:"12.4K", tone:"t-gold",  img:"assets/ghee-podi-idli.png" },
  { caption:"PUNUGULU FRY · ASMR",      views:"89K",  likes:"8.9K",  tone:"t-deep",  img:"assets/punugulu.png" },
  { caption:"RAVA DOSA · CRACKLE",      views:"212K", likes:"21.2K", tone:"t-green", img:"assets/rava-dosa.png" },
  { caption:"SAMBAR VADA · CLOSEUP",    views:"61K",  likes:"6.1K",  tone:"t-gold",  img:"assets/sambar-vada.png" },
  { caption:"CUSTOMER REACTION",         views:"157K", likes:"15.7K", tone:"" },
  { caption:"KITCHEN POV · 6 AM",        views:"92K",  likes:"9.2K",  tone:"t-deep" },
  { caption:"FAMILY TABLE · MATINEE",    views:"48K",  likes:"4.8K",  tone:"t-green" },
  { caption:"FILTER COFFEE · INTERVAL",  views:"116K", likes:"11.6K", tone:"t-gold" },
  { caption:"INTERVIEW · CHEF",          views:"73K",  likes:"7.3K",  tone:"" },
  { caption:"STREET LIVE · OPENING",     views:"190K", likes:"19.0K", tone:"t-deep" },
];

function Instagram() {
  const trackRef = useRef(null);
  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };
  return (
    <section className="insta" id="reels">
      <div className="insta-head">
        <div>
          <Reveal>
            <span className="section-eyebrow">Reel 04 · The Premiere</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title">Now Trending on <em>@tiffintalkies</em></h2>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <p className="section-sub" style={{ alignSelf:"flex-end" }}>
            POV close-ups, customer reactions, kitchen cameos — fresh reels every show.
          </p>
        </Reveal>
      </div>

      <div className="reel-carousel">
        <div className="reel-track" ref={trackRef}>
          {REELS.map((r, i) => (
            <div className={`reel ${r.tone} ${r.img ? "has-img" : ""}`} key={i}>
              <div className="thumb">
                {r.img && <img src={r.img} alt="" />}
              </div>
              <div className="reel-overlay">
                <div className="top">
                  <span className="pill">▶ REEL {String(i + 1).padStart(2, "0")}</span>
                  <span className="views">{r.views} views</span>
                </div>
                <div>
                  <div className="caption">{r.caption}</div>
                  <div className="meta">
                    <span>♡ {r.likes}</span>
                    <span>● LIVE</span>
                  </div>
                </div>
              </div>
              <div className="play-icon"></div>
            </div>
          ))}
        </div>

        <div style={{
          display:"flex", justifyContent:"center", gap:14, marginTop:24,
        }}>
          <button className="btn-ghost" style={{ padding:"10px 16px" }} onClick={() => scrollBy(-1)}>← Prev</button>
          <button className="btn-ghost" style={{ padding:"10px 16px" }} onClick={() => scrollBy(1)}>Next →</button>
        </div>
      </div>

      <div className="insta-cta">
        <a className="btn-primary"
          href="https://www.instagram.com/tiffintalkiespureveg/"
          target="_blank" rel="noopener">
          ✦ Follow @tiffintalkiespureveg
        </a>
      </div>
    </section>
  );
}

/* ============================================================
   REVIEWS
============================================================ */
const REVIEWS = [
  { quote:"Hero entry la undi food. Punugulu first show ki time-pass kaadu — full meal.", name:"Rohit M.", role:"Regular · Tollywood Fan", rating:5, badge:"5-STAR REVIEW" },
  { quote:"Interval aipoyina malli vachestam. Rava dosa & filter coffee combo — pakka.", name:"Sneha K.", role:"Family Diner", rating:5, badge:"REPEAT VIEWER" },
  { quote:"Punugulu hit ayyindi. Plot twist: allam chutney steals the show.", name:"Aditya R.", role:"Student · Foodie", rating:5, badge:"FAN FAVOURITE" },
  { quote:"Best Ghee Podi Idli in Puppalguda. Pakka pure veg, pakka portion.", name:"Critic @hyd_eats", role:"Food Critic", rating:5, badge:"TOP CRITIC" },
];

function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="section-pad">
        <div>
          <Reveal>
            <span className="section-eyebrow">Reel 05 · The Critics</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title">Fan <em>Reviews</em></h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="section-sub">
              Box-office numbers don't lie. Neither do steel plates that come back empty.
            </p>
          </Reveal>
        </div>

        <div className="reviews-grid">
          {REVIEWS.slice(0,3).map((r, idx) => (
            <Reveal key={r.name} delay={idx * 0.08}>
              <article className="review-card">
                <span className="badge">★ {r.badge}</span>
                <div className="stars"><PopRating count={r.rating} of={5} /></div>
                <blockquote>{r.quote}</blockquote>
                <div className="author">
                  <span className="name">— {r.name}</span>
                  <span>{r.role}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* video reviews row */}
        <div className="reviews-grid" style={{ marginTop: 26 }}>
          <Reveal delay={0.05}>
            <article className="review-card video">
              <span className="badge">▶ VIDEO REVIEW · 0:42</span>
              <div style={{ display:"grid", placeItems:"center", flex:1, position:"relative" }}>
                <div className="vid-play"></div>
              </div>
              <div className="author" style={{ borderTop:"1px dashed rgba(246,230,189,0.4)" }}>
                <span className="name">@hyd_foodie_diaries</span>
                <span>28.4K views</span>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.12}>
            <article className="review-card video">
              <span className="badge">▶ VIDEO REVIEW · 1:08</span>
              <div style={{ display:"grid", placeItems:"center", flex:1, position:"relative" }}>
                <div className="vid-play"></div>
              </div>
              <div className="author" style={{ borderTop:"1px dashed rgba(246,230,189,0.4)" }}>
                <span className="name">@telugu_tiffin_tales</span>
                <span>56.1K views</span>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.2}>
            <article className="review-card">
              <span className="badge">★ {REVIEWS[3].badge}</span>
              <div className="stars"><PopRating count={REVIEWS[3].rating} of={5} /></div>
              <blockquote>{REVIEWS[3].quote}</blockquote>
              <div className="author">
                <span className="name">— {REVIEWS[3].name}</span>
                <span>{REVIEWS[3].role}</span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   VISIT
============================================================ */
function Visit() {
  // Google Maps embed pointing at the Puppalguda address
  const mapEmbed = "https://www.google.com/maps?q=Tiffin+Talkies+Pure+Veg+Sai+Goutham+Colony+Narsingi+Puppalguda+Hyderabad&output=embed";
  return (
    <section className="visit" id="visit">
      <div className="section-pad" style={{ paddingBottom: 100 }}>
        <div>
          <Reveal>
            <span className="section-eyebrow">Reel 06 · The Address</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-title">Visit the <em>Theatre</em></h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="section-sub">
              Doors open daily at 7am. Last show 11pm. Walk-ins welcome —
              reservations recommended on weekends and during interval rush.
            </p>
          </Reveal>
        </div>

        <div className="visit-grid">
          <Reveal>
            <div className="visit-info">
              <span className="section-eyebrow" style={{ marginBottom: 8 }}>★ Single Screen · 1 Location</span>
              <h3 style={{ marginTop: 18 }}>Tiffin Talkies Pure Veg</h3>
              <div style={{ fontFamily:"var(--font-mono)", fontSize:11, letterSpacing:2, color:"var(--gold)" }}>
                PUPPALGUDA · HYDERABAD
              </div>
              <div className="addr">
                H.No. 3-26/14/23<br/>
                Sai Goutham Colony<br/>
                Narsingi – Puppalguda Main Rd<br/>
                Puppalguda, Hyderabad<br/>
                Telangana 500089
              </div>
              <div className="hours">
                <div className="h">SHOWTIMES<br/><strong>7:00 AM — 11:00 PM</strong></div>
                <div className="h">BOX OFFICE<br/><strong>+91 9063 454 709</strong></div>
                <div className="h">MATINEE<br/><strong>Mon — Fri</strong></div>
                <div className="h">PRIME SHOW<br/><strong>Sat — Sun</strong></div>
              </div>
              <div className="btns">
                <a className="primary" href="https://maps.app.goo.gl/zcyqTBnZSkQEu88s9" target="_blank" rel="noopener">→ Get Directions</a>
                <a href="tel:+919063454709">☏ Call +91 9063454709</a>
                <a href="https://www.instagram.com/tiffintalkiespureveg/" target="_blank" rel="noopener">✦ Instagram</a>
                <a href="#" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("open-reserve")); }}>◷ Reserve Seat</a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="visit-map">
              <iframe
                src={mapEmbed}
                loading="lazy"
                title="Tiffin Talkies location"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div style={{
                position:"absolute", bottom:14, left:14, zIndex:3,
                padding:"10px 12px",
                background:"rgba(8,6,4,0.9)",
                border:"1px solid var(--gold)",
                fontFamily:"var(--font-mono)", fontSize:10, letterSpacing:2,
                color:"var(--cream)",
              }}>
                ◉ TIFFIN TALKIES · PUPPALGUDA
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
============================================================ */
function Footer() {
  return (
    <div className="foot-wrap">
      <div className="foot-perf"></div>
      <footer>
        <div className="inner">
          <div className="coming-soon" style={{ position:"relative" }}>
            <div className="lab">★ Coming Soon · Reel 07 ★</div>
            <h3>New <em>Blockbuster</em> Flavours</h3>
            <div style={{
              marginTop: 22, display:"inline-flex", gap:20, flexWrap:"wrap", justifyContent:"center",
              fontFamily:"var(--font-mono)", fontSize:10, letterSpacing:3,
              color:"var(--gold)"
            }}>
              <span>UPMA · COLLECTOR'S EDITION</span>
              <span style={{ color:"var(--ink-mute)" }}>·</span>
              <span>MYSORE BONDA · DIRECTOR'S CUT</span>
              <span style={{ color:"var(--ink-mute)" }}>·</span>
              <span>FILTER KAAPI · IMAX</span>
            </div>
            <Steam left="50%" height={80} />
          </div>

          <div className="foot-grid">
            <div className="col about">
              <h5>★ The Theatre</h5>
              <a href="#top" style={{
                fontFamily:"var(--font-display)", fontSize: 26, letterSpacing: 2,
                color:"var(--cream)", marginBottom: 12,
              }}>
                TIFFIN TALKIES
              </a>
              <p>Hyderabad's pakka pure-veg South Indian theatre.
                Showtimes daily, popcorn-grade idlis, and a guaranteed front-row seat.</p>
            </div>
            <div className="col">
              <h5>Box Office</h5>
              <a href="tel:+919063454709">+91 9063 454 709</a>
              <a href="#" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("open-reserve")); }}>Reserve Seat</a>
              <a href="#menu">Showreel</a>
            </div>
            <div className="col">
              <h5>Now Showing</h5>
              <a href="#menu">Ghee Podi Idli</a>
              <a href="#menu">Chitti Punugulu</a>
              <a href="#menu">Sambar Vada</a>
              <a href="#menu">Rava Dosa</a>
            </div>
            <div className="col">
              <h5>Social</h5>
              <a href="https://www.instagram.com/tiffintalkiespureveg/" target="_blank" rel="noopener">@tiffintalkiespureveg</a>
              <a href="https://maps.app.goo.gl/zcyqTBnZSkQEu88s9" target="_blank" rel="noopener">Google Maps</a>
              <a href="mailto:hello@tiffintalkies.in">hello@tiffintalkies.in</a>
            </div>
          </div>

          <div className="copyright">
            <span>© 2026 Tiffin Talkies Pure Veg · Puppalguda, Hyderabad</span>
            <span>Cert PV · Pakka Pure Veg · For All Audiences</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

Object.assign(window, {
  Nav, Hero, Menu, Experience, Reviews, Instagram, Visit, Footer,
});
