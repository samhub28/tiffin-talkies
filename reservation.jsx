/* Tiffin Talkies — Reserve Seat booking flow */

const SESSIONS = [
  { id: "breakfast", name: "Breakfast",       hrs: "7am — 11am",  slots: ["07:30","08:00","08:30","09:00","09:30","10:00","10:30"] },
  { id: "lunch",     name: "Lunch",           hrs: "12pm — 4pm",  slots: ["12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30"] },
  { id: "snacks",    name: "Evening Snacks",  hrs: "4pm — 8pm",   slots: ["16:00","16:30","17:00","17:30","18:00","18:30","19:00","19:30"] },
  { id: "dinner",    name: "Dinner",          hrs: "8pm — 11pm",  slots: ["20:00","20:30","21:00","21:30","22:00","22:30"] },
];

const PREFS = [
  { id:"family",  ic:"F", nm:"Family" },
  { id:"couple",  ic:"C", nm:"Couple" },
  { id:"friends", ic:"★", nm:"Friends" },
  { id:"window",  ic:"W", nm:"Window" },
  { id:"regular", ic:"R", nm:"Regular" },
];

// 8 tables with some booked
const TABLES = [
  { num:"T01", kind:"Window",  cap:2, booked:false },
  { num:"T02", kind:"Family",  cap:6, booked:false },
  { num:"T03", kind:"Couple",  cap:2, booked:true  },
  { num:"T04", kind:"Friends", cap:4, booked:false },
  { num:"T05", kind:"Window",  cap:4, booked:false },
  { num:"T06", kind:"Regular", cap:4, booked:false },
  { num:"T07", kind:"Family",  cap:8, booked:false },
  { num:"T08", kind:"Couple",  cap:2, booked:true  },
];

// Today + next 6 days for the date selector
function dateOptions() {
  const opts = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    opts.push({
      iso: d.toISOString().slice(0,10),
      day: d.toLocaleDateString(undefined, { weekday: "short" }).toUpperCase(),
      date: d.getDate(),
      mon: d.toLocaleDateString(undefined, { month: "short" }).toUpperCase(),
    });
  }
  return opts;
}

function ReserveModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [session, setSession] = useState(SESSIONS[0].id);
  const [time, setTime] = useState("");
  const [date, setDate] = useState(dateOptions()[0].iso);
  const [guests, setGuests] = useState(2);
  const [pref, setPref] = useState("family");
  const [table, setTable] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState({});

  const dates = dateOptions();
  const sessionObj = SESSIONS.find(s => s.id === session);

  // when session changes, clear time
  useEffect(() => { setTime(""); }, [session]);
  // filter tables by preference (family/couple/window match; friends→Friends; regular→any)
  const tablesFiltered = TABLES.filter(t => {
    if (pref === "regular") return true;
    if (pref === "window") return t.kind === "Window";
    if (pref === "family") return t.kind === "Family";
    if (pref === "couple") return t.kind === "Couple";
    if (pref === "friends") return t.kind === "Friends" || t.kind === "Family";
    return true;
  });

  // booking ref (computed at confirm time)
  const [ref, setRef] = useState("");

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);

  const validateStep = () => {
    const errs = {};
    if (step === 1) {
      if (!session) errs.session = "Pick a session";
      if (!time) errs.time = "Pick a time slot";
      if (!date) errs.date = "Pick a date";
      if (guests < 1) errs.guests = "At least 1 guest";
    }
    if (step === 2) {
      if (!pref) errs.pref = "Pick a preference";
      if (!table) errs.table = "Pick a table";
    }
    if (step === 3) {
      if (!name.trim()) errs.name = "Name required";
      if (!/^[\d\s+()-]{8,}$/.test(phone)) errs.phone = "Phone required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step === 3) {
      // confirm — generate booking ref
      const code = "TT-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Math.floor(100 + Math.random() * 900);
      setRef(code);
      setStep(4);
    } else {
      setStep(step + 1);
    }
  };
  const prev = () => setStep(Math.max(1, step - 1));

  // formatted summary
  const dateNice = (() => {
    const d = dates.find(x => x.iso === date);
    return d ? `${d.day} ${d.date} ${d.mon}` : date;
  })();
  const sessionNice = sessionObj?.name || "";
  const tableObj = TABLES.find(t => t.num === table);

  const waText = encodeURIComponent(
    `Hi Tiffin Talkies! I'd like to confirm my reservation.\n` +
    `Booking: ${ref}\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Date: ${dateNice}\n` +
    `Session: ${sessionNice} @ ${time}\n` +
    `Guests: ${guests}\n` +
    `Table: ${table} (${tableObj?.kind || ""})\n` +
    (note ? `Note: ${note}\n` : "")
  );
  const waLink = `https://wa.me/919063454709?text=${waText}`;
  const mailLink = `mailto:hello@tiffintalkies.in?subject=${encodeURIComponent("Booking " + ref)}&body=${waText}`;

  return (
    <div className="reserve-back" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="reserve-window" role="dialog" aria-modal="true">
        <header className="reserve-header">
          <button className="close" onClick={onClose} aria-label="Close">✕</button>
          <div className="eyebrow">★ Box Office · Reserve Your Seat ★</div>
          <h2>Book a <em>front-row</em> table</h2>
          <div className="reserve-steps">
            <span className="lbl">STEP</span>
            <span className={`pip ${step === 1 ? "is-active" : step > 1 ? "is-done" : ""}`}>1</span>
            <span className="line"></span>
            <span className={`pip ${step === 2 ? "is-active" : step > 2 ? "is-done" : ""}`}>2</span>
            <span className="line"></span>
            <span className={`pip ${step === 3 ? "is-active" : step > 3 ? "is-done" : ""}`}>3</span>
            <span className="line"></span>
            <span className={`pip ${step === 4 ? "is-active" : ""}`}>★</span>
          </div>
        </header>

        <div className="reserve-body">
          {step === 1 && (
            <>
              <h3>Choose your <em style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--gold)" }}>showtime</em></h3>
              <div className="help">SHOWTIME · DATE · GUESTS</div>

              <div className="slot-grid">
                {SESSIONS.map(s => (
                  <button key={s.id}
                    className={`slot ${session === s.id ? "is-active" : ""}`}
                    onClick={() => setSession(s.id)}>
                    <div className="nm">{s.name}</div>
                    <div className="hrs">{s.hrs}</div>
                  </button>
                ))}
              </div>

              <div style={{ marginTop: 22 }}>
                <div className="help" style={{ marginBottom: 8 }}>★ Available Showtimes</div>
                <div className="time-chips">
                  {sessionObj.slots.map(t => (
                    <button key={t}
                      className={`time-chip ${time === t ? "is-active" : ""}`}
                      onClick={() => setTime(t)}>
                      {t}
                    </button>
                  ))}
                </div>
                {errors.time && <div className="field"><div className="err">{errors.time}</div></div>}
              </div>

              <div style={{ marginTop: 22 }}>
                <div className="help" style={{ marginBottom: 8 }}>★ Select Date</div>
                <div style={{ display:"flex", gap: 8, overflowX:"auto", paddingBottom: 6 }}>
                  {dates.map(d => (
                    <button key={d.iso}
                      onClick={() => setDate(d.iso)}
                      style={{
                        flex:"0 0 auto",
                        padding:"10px 14px",
                        border: d.iso === date ? "1px solid var(--gold)" : "1px solid var(--line)",
                        background: d.iso === date ? "rgba(232,181,71,0.12)" : "transparent",
                        color:"var(--cream)",
                        fontFamily:"var(--font-mono)", fontSize:11, letterSpacing:1.5,
                        cursor:"pointer", textAlign:"center",
                      }}>
                      <div style={{ fontSize:9, color:"var(--gold)", letterSpacing:2 }}>{d.day}</div>
                      <div style={{ fontFamily:"var(--font-display)", fontSize:22, color:"var(--cream)", letterSpacing:1, marginTop:2 }}>{d.date}</div>
                      <div style={{ fontSize:9, color:"var(--ink-mute)", letterSpacing:2 }}>{d.mon}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-grid" style={{ marginTop: 22 }}>
                <div className="field">
                  <label>Guests</label>
                  <div className="guest-stepper">
                    <button onClick={() => setGuests(Math.max(1, guests - 1))} aria-label="decrease">−</button>
                    <div className="v">{guests}</div>
                    <button onClick={() => setGuests(Math.min(12, guests + 1))} aria-label="increase">+</button>
                  </div>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3>Pick your <em style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--gold)" }}>seat</em></h3>
              <div className="help">TABLE PREFERENCE · SEAT SELECTION</div>

              <div className="pref-grid">
                {PREFS.map(p => (
                  <button key={p.id}
                    className={`pref ${pref === p.id ? "is-active" : ""}`}
                    onClick={() => { setPref(p.id); setTable(""); }}>
                    <span className="ic">{p.ic}</span>
                    {p.nm}
                  </button>
                ))}
              </div>

              <div style={{ marginTop: 24 }} className="help">★ Available Tables · Live Status</div>
              <div className="tables-grid">
                {tablesFiltered.map(t => (
                  <button key={t.num}
                    disabled={t.booked}
                    className={`tbl ${table === t.num ? "is-active" : ""} ${t.booked ? "is-booked" : ""}`}
                    onClick={() => !t.booked && setTable(t.num)}>
                    <div className="num">{t.num}</div>
                    <div className="kind">{t.kind} · Seats {t.cap}</div>
                    <div className="status">{t.booked ? "Booked" : "Available"}</div>
                  </button>
                ))}
                {tablesFiltered.length === 0 && (
                  <div style={{ color:"var(--ink-mute)", fontFamily:"var(--font-mono)", fontSize: 11 }}>
                    No tables for this preference — try another.
                  </div>
                )}
              </div>
              {errors.table && <div className="err" style={{ marginTop: 10 }}>{errors.table}</div>}
            </>
          )}

          {step === 3 && (
            <>
              <h3>Your <em style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--gold)" }}>details</em></h3>
              <div className="help">CONTACT INFO · SPECIAL REQUESTS</div>

              <div className="field-grid">
                <div className="field">
                  <label>Full Name</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rohit Mehra" />
                  {errors.name && <div className="err">{errors.name}</div>}
                </div>
                <div className="field">
                  <label>Phone</label>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 ••••• •••••" />
                  {errors.phone && <div className="err">{errors.phone}</div>}
                </div>
              </div>
              <div className="field" style={{ marginTop: 14 }}>
                <label>Special Request (optional)</label>
                <textarea value={note} onChange={(e) => setNote(e.target.value)}
                  placeholder="Birthday? Jain? Need a baby chair? Tell us." />
              </div>

              <div style={{
                marginTop: 22, padding: 16,
                border:"1px dashed rgba(232,181,71,0.4)",
                background: "rgba(232,181,71,0.04)",
                fontFamily:"var(--font-mono)", fontSize: 11, letterSpacing: 1.5,
                color:"var(--ink-mute)", textTransform:"uppercase",
              }}>
                <div style={{ color:"var(--gold)", marginBottom: 8 }}>★ YOUR BOOKING ★</div>
                <div><strong style={{ color:"var(--cream)" }}>{sessionNice}</strong> at {time || "—"} · <strong style={{ color:"var(--cream)" }}>{dateNice}</strong></div>
                <div style={{ marginTop: 4 }}>Table <strong style={{ color:"var(--cream)" }}>{table || "—"}</strong> · {guests} guest{guests > 1 ? "s" : ""} · {tableObj?.kind}</div>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h3 style={{ textAlign:"center" }}>
                <em style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--gold)" }}>Seat Reserved!</em>
              </h3>
              <div className="help" style={{ textAlign:"center" }}>★ THIS IS YOUR TICKET · KEEP IT HANDY ★</div>

              <div className="ticket-confirm">
                <div className="stub-l">
                  <div className="ttl">TIFFIN TALKIES</div>
                  <div className="sub">Pakka Pure Veg · Admit {guests}</div>
                  <div className="rows">
                    <div className="row">Name<strong>{name}</strong></div>
                    <div className="row">Booking ID<strong>{ref}</strong></div>
                    <div className="row">Date<strong>{dateNice}</strong></div>
                    <div className="row">Showtime<strong>{sessionNice} · {time}</strong></div>
                    <div className="row">Table<strong>{table} · {tableObj?.kind}</strong></div>
                    <div className="row">Phone<strong>{phone}</strong></div>
                  </div>
                </div>
                <div className="stub-r">
                  <div className="num">{ref.split("-")[2] || "—"}</div>
                  <div className="lbl">SEAT NO.</div>
                  <div style={{
                    fontFamily:"var(--font-display)", fontSize: 18,
                    color:"var(--green-deep)", marginTop: 14, letterSpacing: 1.5,
                  }}>NOW SHOWING</div>
                  <div className="lbl">{dateNice}</div>
                  <div className="bar"></div>
                </div>
              </div>

              <div style={{ textAlign:"center" }} className="help">
                Confirm with our box office so we hold your seat.
              </div>
              <div className="confirm-actions" style={{ justifyContent:"center" }}>
                <a className="wa-btn" href={waLink} target="_blank" rel="noopener">
                  ✓ Confirm via WhatsApp
                </a>
                <a className="btn-ghost" href={mailLink}>
                  ✉ Email Booking
                </a>
                <a className="btn-ghost" href="tel:+919063454709">
                  ☏ Call Box Office
                </a>
              </div>
            </>
          )}
        </div>

        <footer className="reserve-footer">
          <div className="summary">
            {step < 4 ? (
              <>
                <strong>{sessionNice}</strong> · {time || "pick a time"} · <strong>{dateNice}</strong> · {guests} guest{guests > 1 ? "s" : ""}
                {step >= 2 && table ? <> · <strong>{table}</strong></> : null}
              </>
            ) : (
              <>BOOKING <strong>{ref}</strong> · CONFIRMED</>
            )}
          </div>
          <div className="actions">
            {step > 1 && step < 4 && (
              <button className="btn-ghost" onClick={prev}>← Back</button>
            )}
            {step < 4 && (
              <button className="btn-primary" onClick={next}>
                {step === 3 ? "Confirm Booking →" : "Continue →"}
              </button>
            )}
            {step === 4 && (
              <button className="btn-primary" onClick={onClose}>Done · Close</button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}

Object.assign(window, { ReserveModal });
