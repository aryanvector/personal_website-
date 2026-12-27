import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { P, num, type Project } from "../content";
import { Title } from "./Title";
import { blurUp, inView } from "./motion";

/** Film-poster cards that stick and stack like a deck, and catch a sweep of light. */
export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = P.projects.length;
  return <section className="section" id="work" style={{ paddingBottom: 40 }}>
    <div className="projects-head">
      <div>
        <motion.div className="eyebrow" variants={blurUp} {...inView}>{num("work")} / Selected work</motion.div>
        <Title text="Now showing" />
      </div>
      <motion.p variants={blurUp} {...inView}>Scroll through {n} projects. Each one links to its source code.</motion.p>
    </div>
    <div className="stack" ref={ref}>
      {P.projects.map((p, i) => <Card key={p.title} p={p} i={i} n={n} progress={scrollYProgress} />)}
    </div>
  </section>;
}

function Card({ p, i, n, progress }: { p: Project; i: number; n: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1) / n)], [0, i === n - 1 ? 0 : 0.5]);
  const numY = useTransform(progress, [Math.max(0, (i - 1) / n), Math.min(1, (i + 1) / n)], [80, -40]);
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const light = useTransform([mx, my] as never, ([x, y]: number[]) => `radial-gradient(600px circle at ${x * 100}% ${y * 100}%, rgba(255,226,180,0.10), transparent 45%)`);
  const no = String(i + 1).padStart(2, "0");
  return <div className="stack-slot" style={{ perspective: 1400 }}>
    <motion.article className="card" style={{ scale, top: `calc(9vh + ${i * 26}px)` }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}>
      <div className="poster">
        {p.diagram ? (
          <a className="diagram-link" href={p.image} target="_blank" rel="noreferrer">
            <img src={p.image} alt={p.title + " multi-agent architecture"} />
            <span>View full diagram ↗</span>
          </a>
        ) : p.image ? <img src={p.image} alt={p.title} /> : <><div className="art" /><div className="rays" /><motion.div className="num gold" style={{ y: numY }}>{no}</motion.div></>}
        <div className="sprockets left" /><div className="sprockets right" />
        <div className="sweep" />
      </div>
      <div className="info">
        <div>
          <div className="meta"><span>{p.tag}</span><span>{p.year}</span></div>
          <h3 className="silver">{p.title}</h3>
          <p className="outcome">{p.outcome}</p>
          <p className="desc">{p.description}</p>
          <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
        </div>
        <div className="project-actions">
          {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer">Live demo <span className="arrow">↗</span></a>}
          {p.link && <a className={p.demo ? "btn ghost" : "btn"} href={p.link} target="_blank" rel="noreferrer">{p.demo ? "GitHub" : "View on GitHub"} <span className="arrow">↗</span></a>}
        </div>
      </div>
      <motion.div className="card-light" style={{ background: light }} />
      <motion.div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim, pointerEvents: "none" }} />
    </motion.article>
  </div>;
}
