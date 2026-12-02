
// "use client";
// import { useEffect, useRef, useState } from "react";
// import {
//   motion, AnimatePresence, useScroll, useSpring,
//   useTransform, useMotionValue,
// } from "framer-motion";
// import { invite } from "../data/invite";

// const fade = {
//   initial: { opacity: 0, y: 40 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, margin: "-80px" },
//   transition: { duration: 0.9, ease: "easeOut" },
// };

// /* ---------- Background particles (generated after mount to avoid hydration errors) ---------- */
// function Particles() {
//   const [items, setItems] = useState({ sparks: [], petals: [] });
//   useEffect(() => {
//     setItems({
//       sparks: Array.from({ length: 28 }, (_, i) => ({
//         id: i, left: Math.random() * 100, size: 3 + Math.random() * 5,
//         delay: Math.random() * 8, dur: 8 + Math.random() * 8,
//       })),
//       petals: Array.from({ length: 16 }, (_, i) => ({
//         id: i, left: Math.random() * 100, size: 10 + Math.random() * 12,
//         delay: Math.random() * 12, dur: 12 + Math.random() * 10,
//         drift: (Math.random() - 0.5) * 220,
//       })),
//     });
//   }, []);
//   return (
//     <div className="sparkles" aria-hidden>
//       {items.sparks.map((s) => (
//         <span key={s.id} style={{ left: `${s.left}%`, width: s.size, height: s.size,
//           animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }} />
//       ))}
//       {items.petals.map((p) => (
//         <i key={p.id} className="petal" style={{ left: `${p.left}%`, width: p.size,
//           height: p.size * 1.3, animationDelay: `${p.delay}s`,
//           animationDuration: `${p.dur}s`, "--drift": `${p.drift}px` }} />
//       ))}
//     </div>
//   );
// }

// /* ---------- Scroll progress bar ---------- */
// function Progress() {
//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
//   return <motion.div className="progress" style={{ scaleX }} />;
// }

// /* ---------- Animated ornament divider ---------- */
// function Ornament() {
//   return (
//     <motion.svg className="ornament" viewBox="0 0 300 30" fill="none"
//       initial="hidden" whileInView="show" viewport={{ once: true }}>
//       <motion.path d="M5 15 H125" stroke="#d9b765" strokeWidth="1.2"
//         variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }} transition={{ duration: 1.4 }} />
//       <motion.path d="M175 15 H295" stroke="#d9b765" strokeWidth="1.2"
//         variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }} transition={{ duration: 1.4 }} />
//       <motion.path d="M150 3 L160 15 L150 27 L140 15 Z" stroke="#f3e2a9" strokeWidth="1.5"
//         variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
//         transition={{ duration: 1.2, delay: 0.8 }} />
//     </motion.svg>
//   );
// }

// /* ---------- Letter-by-letter name reveal ---------- */
// function Letters({ text, start = 0 }) {
//   return (
//     <>
//       {text.split("").map((c, i) => (
//         <motion.span key={i} className="letter"
//           initial={{ opacity: 0, y: 40, rotateX: -90, filter: "blur(8px)" }}
//           animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
//           transition={{ delay: start + i * 0.09, duration: 0.8, ease: "easeOut" }}>
//           {c}
//         </motion.span>
//       ))}
//     </>
//   );
// }

// /* ---------- Countdown with sliding digits ---------- */
// function Digit({ v, label }) {
//   return (
//     <div>
//       <span className="dg">
//         <AnimatePresence mode="popLayout">
//           <motion.b key={v} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
//             exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.3 }}>
//             {String(v).padStart(2, "0")}
//           </motion.b>
//         </AnimatePresence>
//       </span>
//       <small>{label}</small>
//     </div>
//   );
// }

// function Countdown({ target = "2026-12-11T14:30:00+05:00" }) {
//   const [t, setT] = useState(null);

//   useEffect(() => {
//     const end = new Date(target).getTime();

//     const tick = () => {
//       const diff = Math.max(0, end - Date.now());
//       setT({
//         d: Math.floor(diff / (1000 * 60 * 60 * 24)),
//         h: Math.floor((diff / (1000 * 60 * 60)) % 24),
//         m: Math.floor((diff / (1000 * 60)) % 60),
//         s: Math.floor((diff / 1000) % 60),
//         done: diff === 0,
//       });
//     };

//     tick();
//     const id = setInterval(tick, 1000);
//     return () => clearInterval(id);
//   }, [target]);

//   if (!t) return <div className="count" style={{ minHeight: 84 }} />;

//   if (t.done) {
//     return <p className="script" style={{ fontSize: "2rem" }}>Alhamdulillah, today is the day! 🤍</p>;
//   }

//   return (
//     <div className="count">
//       <Digit v={t.d} label="Days" />
//       <Digit v={t.h} label="Hours" />
//       <Digit v={t.m} label="Mins" />
//       <Digit v={t.s} label="Secs" />
//     </div>
//   );
// }

// /* ---------- 3D tilt event card ---------- */
// function EventCard({ ev, index }) {
//   const x = useMotionValue(0), y = useMotionValue(0);
//   const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), { stiffness: 150, damping: 15 });
//   const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 15 });
//   const move = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     x.set((e.clientX - r.left) / r.width - 0.5);
//     y.set((e.clientY - r.top) / r.height - 0.5);
//   };
//   const reset = () => { x.set(0); y.set(0); };
//   return (
//     <motion.article className="card glow" {...fade}
//       initial={{ opacity: 0, y: 60, scale: 0.92 }}
//       whileInView={{ opacity: 1, y: 0, scale: 1 }}
//       transition={{ duration: 0.9, delay: index * 0.2, ease: "easeOut" }}
//       style={{ rotateX, rotateY, transformPerspective: 900 }}
//       onMouseMove={move} onMouseLeave={reset}>
//       <motion.div className="icon" animate={{ y: [0, -8, 0] }}
//         transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>{ev.icon}</motion.div>
//       <h3>{ev.title}</h3>
//       <p className="venue">{ev.venue}</p>
//       <p className="addr">{ev.address}</p>
//       <p className="when">{ev.display}</p>
//       <div className="btns">
//         <motion.a whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
//           href={ev.map} target="_blank" rel="noreferrer">📍 Directions</motion.a>
//         <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
//           onClick={() => downloadIcs(ev)}>📅 Add to Calendar</motion.button>
//       </div>
//     </motion.article>
//   );
// }

// function downloadIcs(ev) {
//   const f = (d) => new Date(d).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
//   const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT",
//     `DTSTART:${f(ev.start)}`, `DTEND:${f(ev.end)}`,
//     `SUMMARY:${ev.title} - ${invite.groom} & ${invite.bride}`,
//     `LOCATION:${ev.venue}, ${ev.address}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
//   const a = document.createElement("a");
//   a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
//   a.download = `${ev.id}.ics`;
//   a.click();
// }

// /* ---------- Page ---------- */
// export default function Page() {
//   const [open, setOpen] = useState(false);
//   const [gone, setGone] = useState(false);
//   const [playing, setPlaying] = useState(false);
//   const audio = useRef(null);
//   const heroRef = useRef(null);

//   const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
//   const heroY = useTransform(scrollYProgress, [0, 1], [0, 160]);
//   const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

//   const rsvp = `https://wa.me/${invite.whatsapp}?text=${encodeURIComponent(
//     `Assalamu Alaikum! I will attend the Nikkah of ${invite.groom} & ${invite.bride}, InshaAllah.`)}`;

//   useEffect(() => { document.body.style.overflow = gone ? "auto" : "hidden"; }, [gone]);

//   const openCard = () => {
//     setOpen(true);
//     if (invite.music && audio.current) {
//       audio.current.volume = 0.5;
//       audio.current.play().then(() => setPlaying(true)).catch(() => {});
//     }
//   };
//   const toggleMusic = () => {
//     if (!audio.current) return;
//     if (playing) { audio.current.pause(); setPlaying(false); }
//     else audio.current.play().then(() => setPlaying(true)).catch(() => {});
//   };

//   return (
//     <main>
//       {invite.music && <audio ref={audio} src="/music.mp3" loop preload="none" />}
//       {gone && <Progress />}

//       {!gone && (
//         <div className="gate">
//           <motion.div className="door left" animate={{ x: open ? "-101%" : 0 }}
//             transition={{ duration: 1.8, ease: [0.77, 0, 0.18, 1], delay: 0.3 }} />
//           <motion.div className="door right" animate={{ x: open ? "101%" : 0 }}
//             transition={{ duration: 1.8, ease: [0.77, 0, 0.18, 1], delay: 0.3 }}
//             onAnimationComplete={() => open && setGone(true)} />
//           <AnimatePresence>
//             {!open && (
//               <motion.div className="seal" initial={{ opacity: 0, scale: 0.7 }}
//                 animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.5 }}
//                 transition={{ duration: 0.8 }}>
//                 <div className="crest">☪</div>
//                 <p className="script">{invite.groom} & {invite.bride}</p>
//                 <p className="small">You are invited</p>
//                 <motion.button onClick={openCard} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
//                   animate={{ boxShadow: ["0 0 0 0 rgba(217,183,101,.6)", "0 0 0 18px rgba(217,183,101,0)"] }}
//                   transition={{ repeat: Infinity, duration: 1.8 }}>
//                   Open Invitation
//                 </motion.button>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       )}

//       <Particles />

//       {gone && invite.music && (
//         <motion.button className="musicbtn" onClick={toggleMusic}
//           initial={{ scale: 0 }} animate={{ scale: 1 }} whileTap={{ scale: 0.9 }}
//           aria-label="Toggle music">{playing ? "🔊" : "🔈"}</motion.button>
//       )}

//       {/* HERO */}
//       <section className="hero" ref={heroRef}>
//         <motion.div className="hero-in" style={{ y: heroY, opacity: heroOpacity }}>
//           <motion.div className="moon" initial={{ opacity: 0, scale: 0.3, rotate: -90 }}
//             animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.3, rotate: open ? 0 : -90 }}
//             transition={{ delay: 1.2, duration: 1.6, ease: "easeOut" }}>☪</motion.div>
//           <motion.p className="arabic" initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }}
//             transition={{ delay: 1.8, duration: 1.4 }}>
//             بسم الله الرحمن الرحيم
//           </motion.p>
//           <motion.p className="small" initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }}
//             transition={{ delay: 2.3, duration: 1 }}>{invite.families}</motion.p>

//           {open && (
//             <h1 className="script names">
//               <Letters text={invite.groom} start={2.6} />
//               <motion.span className="amp" initial={{ opacity: 0, scale: 0 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 2.6 + invite.groom.length * 0.09, type: "spring" }}>&</motion.span>
//               <Letters text={invite.bride} start={2.9 + invite.groom.length * 0.09} />
//             </h1>
//           )}

//           <motion.p className="small" initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }}
//             transition={{ delay: 5, duration: 1.2 }}>
//             request the honour of your presence at their Nikkah
//           </motion.p>
//           <div className="scroll">↓</div>
//         </motion.div>
//       </section>

//       <section className="block"><Ornament /></section>

//       {/* VERSE */}
//       <section className="block">
//         <motion.blockquote {...fade}>
//           “{invite.verse}”<cite>{invite.verseRef}</cite>
//         </motion.blockquote>
//       </section>

//       {/* COUNTDOWN */}
//       <section className="block">
//         <motion.h2 className="script" {...fade}>Counting down to our Nikkah</motion.h2>
//         <motion.div {...fade}><Countdown target={invite.events[0].start} /></motion.div>
//       </section>

//       <section className="block"><Ornament /></section>

//       {/* EVENTS */}
//       <section className="block events">
//         {invite.events.map((ev, i) => <EventCard key={ev.id} ev={ev} index={i} />)}
//       </section>

//       <section className="block"><Ornament /></section>

//       {/* RSVP */}
//       <section className="block">
//         <motion.div {...fade}>
//           <h2 className="script">Kindly confirm your presence</h2>
//           <motion.a className="cta" href={rsvp} target="_blank" rel="noreferrer"
//             whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}
//             animate={{ boxShadow: ["0 0 0 0 rgba(217,183,101,.55)", "0 0 0 20px rgba(217,183,101,0)"] }}
//             transition={{ repeat: Infinity, duration: 2 }}>
//             RSVP on WhatsApp
//           </motion.a>
//           <p className="small foot">Your presence and duas will make our day complete.<br />JazakAllah Khair 🤍</p>
//         </motion.div>
//       </section>
//     </main>
//   );
// }







"use client";
import { useEffect, useRef, useState } from "react";
import {
  motion, AnimatePresence, useScroll, useSpring,
  useTransform, useMotionValue,
} from "framer-motion";
import { invite } from "../data/invite";

const EASE = [0.22, 1, 0.36, 1]; // smooth "expo out" curve

const fade = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: "easeOut" },
};

/* ---------- Background particles ---------- */
function Particles() {
  const [items, setItems] = useState({ sparks: [], petals: [] });
  useEffect(() => {
    setItems({
      sparks: Array.from({ length: 28 }, (_, i) => ({
        id: i, left: Math.random() * 100, size: 3 + Math.random() * 5,
        delay: Math.random() * 8, dur: 8 + Math.random() * 8,
      })),
      petals: Array.from({ length: 16 }, (_, i) => ({
        id: i, left: Math.random() * 100, size: 10 + Math.random() * 12,
        delay: Math.random() * 12, dur: 12 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 220,
      })),
    });
  }, []);
  return (
    <div className="sparkles" aria-hidden>
      {items.sparks.map((s) => (
        <span key={s.id} style={{ left: `${s.left}%`, width: s.size, height: s.size,
          animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }} />
      ))}
      {items.petals.map((p) => (
        <i key={p.id} className="petal" style={{ left: `${p.left}%`, width: p.size,
          height: p.size * 1.3, animationDelay: `${p.delay}s`,
          animationDuration: `${p.dur}s`, "--drift": `${p.drift}px` }} />
      ))}
    </div>
  );
}

/* ---------- Scroll progress bar ---------- */
function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

/* ---------- Animated ornament divider ---------- */
function Ornament() {
  return (
    <motion.svg className="ornament" viewBox="0 0 300 30" fill="none"
      initial="hidden" whileInView="show" viewport={{ once: true }}>
      <motion.path d="M5 15 H125" stroke="#d9b765" strokeWidth="1.2"
        variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }} transition={{ duration: 1.4 }} />
      <motion.path d="M175 15 H295" stroke="#d9b765" strokeWidth="1.2"
        variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }} transition={{ duration: 1.4 }} />
      <motion.path d="M150 3 L160 15 L150 27 L140 15 Z" stroke="#f3e2a9" strokeWidth="1.5"
        variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
        transition={{ duration: 1.2, delay: 0.8 }} />
    </motion.svg>
  );
}

/* ---------- Smooth name reveal (one block per name, transform + opacity only) ---------- */
function NameWord({ text, delay = 0 }) {
  return (
    <motion.span
      className="name-word"
      initial={{ opacity: 0, y: 36, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 1.5, ease: EASE }}
    >
      {text}
    </motion.span>
  );
}

/* ---------- Countdown ---------- */
function Digit({ v, label }) {
  return (
    <div>
      <span className="dg">
        <AnimatePresence mode="popLayout">
          <motion.b key={v} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.3 }}>
            {String(v).padStart(2, "0")}
          </motion.b>
        </AnimatePresence>
      </span>
      <small>{label}</small>
    </div>
  );
}

function Countdown({ target = "2026-12-11T14:30:00+05:00" }) {
  const [t, setT] = useState(null);

  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      setT({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60),
        done: diff === 0,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (!t) return <div className="count" style={{ minHeight: 84 }} />;
  if (t.done) {
    return <p className="script" style={{ fontSize: "2rem" }}>Alhamdulillah, today is the day! 🤍</p>;
  }
  return (
    <div className="count">
      <Digit v={t.d} label="Days" />
      <Digit v={t.h} label="Hours" />
      <Digit v={t.m} label="Mins" />
      <Digit v={t.s} label="Secs" />
    </div>
  );
}

/* ---------- 3D tilt event card ---------- */
function EventCard({ ev, index }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 15 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.article className="card glow"
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: index * 0.2, ease: "easeOut" }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={move} onMouseLeave={reset}>
      <motion.div className="icon" animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>{ev.icon}</motion.div>
      <h3>{ev.title}</h3>
      <p className="venue">{ev.venue}</p>
      <p className="addr">{ev.address}</p>
      <p className="when">{ev.display}</p>
      <div className="btns">
        <motion.a whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
          href={ev.map} target="_blank" rel="noreferrer">📍 Directions</motion.a>
        <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
          onClick={() => downloadIcs(ev)}>📅 Add to Calendar</motion.button>
      </div>
    </motion.article>
  );
}

function downloadIcs(ev) {
  const f = (d) => new Date(d).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT",
    `DTSTART:${f(ev.start)}`, `DTEND:${f(ev.end)}`,
    `SUMMARY:${ev.title} - ${invite.groom} & ${invite.bride}`,
    `LOCATION:${ev.venue}, ${ev.address}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = `${ev.id}.ics`;
  a.click();
}

/* ---------- Page ---------- */
export default function Page() {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  const fadeTimer = useRef(null);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const rsvp = `https://wa.me/${invite.whatsapp}?text=${encodeURIComponent(
    `Assalamu Alaikum! I will attend the Nikkah of ${invite.groom} & ${invite.bride}, InshaAllah.`)}`;

  useEffect(() => { document.body.style.overflow = gone ? "auto" : "hidden"; }, [gone]);

  /* ----- Music: smooth fade-in, starts on the "Open Invitation" tap ----- */
  const fadeInVolume = (target = 0.5) => {
    const a = audio.current;
    if (!a) return;
    clearInterval(fadeTimer.current);
    a.volume = 0;
    fadeTimer.current = setInterval(() => {
      if (a.volume < target - 0.05) a.volume = Math.min(target, a.volume + 0.05);
      else { a.volume = target; clearInterval(fadeTimer.current); }
    }, 150);
  };

  const startMusic = () => {
    const a = audio.current;
    if (!invite.music || !a) return;
    a.play().then(() => { setPlaying(true); fadeInVolume(0.5); }).catch(() => {});
  };

  const toggleMusic = () => {
    const a = audio.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else a.play().then(() => { setPlaying(true); fadeInVolume(0.5); }).catch(() => {});
  };

  // pause when the guest switches tab / locks phone, resume on return
  useEffect(() => {
    const onVis = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) a.pause();
      else if (playing) a.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [playing]);

  useEffect(() => () => clearInterval(fadeTimer.current), []);

  const openCard = () => {
    setOpen(true);
    startMusic();
  };

  return (
    <main>
      {invite.music && <audio ref={audio} src="/music.mp3" loop preload="auto" playsInline />}
      {gone && <Progress />}

      {!gone && (
        <div className="gate">
          <motion.div className="door left" animate={{ x: open ? "-101%" : 0 }}
            transition={{ duration: 1.8, ease: [0.77, 0, 0.18, 1], delay: 0.3 }} />
          <motion.div className="door right" animate={{ x: open ? "101%" : 0 }}
            transition={{ duration: 1.8, ease: [0.77, 0, 0.18, 1], delay: 0.3 }}
            onAnimationComplete={() => open && setGone(true)} />
          <AnimatePresence>
            {!open && (
              <motion.div className="seal" initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 0.8 }}>
                <div className="crest">☪</div>
                <p className="script">{invite.groom} & {invite.bride}</p>
                <p className="small">You are invited</p>
                <motion.button onClick={openCard} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
                  animate={{ boxShadow: ["0 0 0 0 rgba(217,183,101,.6)", "0 0 0 18px rgba(217,183,101,0)"] }}
                  transition={{ repeat: Infinity, duration: 1.8 }}>
                  Open Invitation
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <Particles />

      {open && invite.music && (
        <motion.button className="musicbtn" onClick={toggleMusic}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2 }}
          whileTap={{ scale: 0.9 }} aria-label="Toggle music">
          {playing ? "🔊" : "🔈"}
        </motion.button>
      )}

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <motion.div className="hero-in" style={{ y: heroY, opacity: heroOpacity }}>
          <motion.div className="moon" initial={{ opacity: 0, scale: 0.3, rotate: -90 }}
            animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.3, rotate: open ? 0 : -90 }}
            transition={{ delay: 1.2, duration: 1.6, ease: "easeOut" }}>☪</motion.div>
          <motion.p className="arabic" initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }}
            transition={{ delay: 1.8, duration: 1.4 }}>
            بسم الله الرحمن الرحيم
          </motion.p>
          <motion.p className="small" initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }}
            transition={{ delay: 2.3, duration: 1 }}>{invite.families}</motion.p>

          {open && (
            <h1 className="script names">
              <NameWord text={invite.groom} delay={2.6} />
              <motion.span className="amp"
                initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3.4, duration: 1, ease: EASE }}>&</motion.span>
              <NameWord text={invite.bride} delay={3.8} />
            </h1>
          )}

          <motion.p className="small" initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }}
            transition={{ delay: 5.2, duration: 1.2 }}>
            request the honour of your presence at their Nikkah
          </motion.p>
          <div className="scroll">↓</div>
        </motion.div>
      </section>

      <section className="block"><Ornament /></section>

      <section className="block">
        <motion.blockquote {...fade}>
          “{invite.verse}”<cite>{invite.verseRef}</cite>
        </motion.blockquote>
      </section>

      <section className="block">
        <motion.h2 className="script" {...fade}>Counting down to our Nikkah</motion.h2>
        <motion.div {...fade}><Countdown target={invite.events[0].start} /></motion.div>
      </section>

      <section className="block"><Ornament /></section>

      <section className="block events">
        {invite.events.map((ev, i) => <EventCard key={ev.id} ev={ev} index={i} />)}
      </section>

      <section className="block"><Ornament /></section>

      <section className="block">
        <motion.div {...fade}>
          <h2 className="script">Kindly confirm your presence</h2>
          <motion.a className="cta" href={rsvp} target="_blank" rel="noreferrer"
            whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}
            animate={{ boxShadow: ["0 0 0 0 rgba(217,183,101,.55)", "0 0 0 20px rgba(217,183,101,0)"] }}
            transition={{ repeat: Infinity, duration: 2 }}>
            RSVP on WhatsApp
          </motion.a>
          <p className="small foot">Your presence and duas will make our day complete.<br />JazakAllah Khair 🤍</p>
        </motion.div>
      </section>
    </main>
  );
}