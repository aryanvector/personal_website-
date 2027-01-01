import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { P } from "../content";
import { Dust, Spotlight } from "./Spotlight";
import { blurUp, stagger, EASE } from "./motion";

const LINE_CLASS = ["silver", "gold", "gold"];

export function Hero({ ready }: { ready: boolean }) {
  const reduceMotion = useReducedMotion();
  const [videoOk, setVideoOk] = useState(!!P.media.heroVideo);
  const video = useRef<HTMLVideoElement>(null);
  // Start the walk-in when the letterbox opens, so nobody misses it behind the title card.
  useEffect(() => {
    const v = video.current;
    if (!ready || !v || reduceMotion) return;
    const events = new AbortController();
    const options = { signal: events.signal, capture: true };
    function enableSound() {
      if (v && !v.ended && window.scrollY < window.innerHeight) {
        v.muted = false;
        v.play().catch(() => { v.muted = true; });
      }
      events.abort();
    }
    v.muted = false;
    v.play().catch((error) => {
      if (events.signal.aborted) return;
      if (error.name !== "NotAllowedError") {
        setVideoOk(false);
        return;
      }
      // Keep the intro moving when the browser requires a gesture for audio.
      v.muted = true;
      window.addEventListener("click", enableSound, options);
      window.addEventListener("keydown", enableSound, options);
      v.addEventListener("ended", () => events.abort(), options);
      v.play().catch(() => {
        if (!events.signal.aborted) setVideoOk(false);
      });
    });
    return () => events.abort();
  }, [ready, videoOk, reduceMotion]);
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 700], [0, -120]);
  const fadeOut = useTransform(scrollY, [0, 520], [1, 0]);
  // Footage is never zoomed past its own pixels; only the code-made spotlight drifts closer.
  const zoom = useTransform(scrollY, [0, 800], [1, P.media.heroVideo || P.media.heroImage ? 1 : 1.12]);
  const initial = P.name.trim().charAt(0).toUpperCase();
  return <section className="hero" id="top">
    <motion.div className="hero-media" style={{ scale: zoom }}>
      {videoOk && !reduceMotion
        ? <video ref={video} playsInline preload="auto" loop={!!P.media.heroVideoLoop}
            poster={P.media.heroPoster || P.media.heroImage || undefined} onError={() => setVideoOk(false)}>
            <source src={P.media.heroVideo} type="video/mp4" onError={() => setVideoOk(false)} />
          </video>
        : P.media.heroImage
        ? <div className="stage">
            <motion.img className="stage-img" src={P.media.heroImage} alt={P.name} initial={reduceMotion ? false : { scale: 1.1, opacity: 0 }} animate={ready ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 2.6, ease: EASE }} />
            {!reduceMotion && <Dust x={0.72} xNarrow={0.67} />}
          </div>
        : <Spotlight>
            {P.media.photo
              ? <motion.img src={P.media.photo} alt={P.name} initial={{ scale: 1.08, opacity: 0 }} animate={ready ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 2.4, ease: EASE }} />
              : <motion.div className="monogram gold" initial={{ opacity: 0 }} animate={ready ? { opacity: 0.9 } : {}} transition={{ duration: 2 }}>{initial}</motion.div>}
          </Spotlight>}
      <div className="hero-fade" />
    </motion.div>

    <motion.div className="hero-content" style={{ y: lift, opacity: fadeOut }} variants={stagger(0.16, 0.15)} initial="hidden" animate={ready ? "show" : "hidden"}>
      <motion.div className="eyebrow hero-name" variants={blurUp}>{P.name}</motion.div>
      <motion.h1 variants={blurUp}>
        {P.headline.map((line, i) => <span key={line} className={LINE_CLASS[i] ?? "gold"}>{line}</span>)}
      </motion.h1>
      <motion.p className="hero-subtitle" variants={blurUp}>{P.tagline.join(" ")}</motion.p>
      <motion.p className="roles" variants={blurUp}>
        <span className="institution">{P.institution}</span>
        {P.roles.map((r, i) => <span key={r}>{i > 0 && <i>•</i>}{r}</span>)}
      </motion.p>
      <motion.p className="intro-text" variants={blurUp}>{P.intro}</motion.p>
      <motion.div className="ctas" variants={blurUp}>
        <a className="btn" href="#work">View projects <span className="arrow">↗</span></a>
        <a className="btn ghost" href="#contact">Contact</a>
        {P.media.resume && <a className="btn ghost" href={P.media.resume} target="_blank" rel="noreferrer">Resume <span className="arrow">↓</span></a>}
      </motion.div>
    </motion.div>

    <motion.div className="quote" style={{ opacity: fadeOut }}>
      <motion.div initial={{ opacity: 0, x: 24 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.9, duration: 1.2, ease: EASE }}>
        <div className="sig">{P.signature}</div>
      </motion.div>
    </motion.div>
    <div className="scroll-cue" aria-hidden>SCROLL<span /></div>
  </section>;
}
