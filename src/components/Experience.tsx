import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { P, num } from "../content";
import { Title } from "./Title";
import { blurUp, inView, EASE } from "./motion";

/** A gold line draws itself down the timeline with a glowing spark at its tip. */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 360, damping: 38, restDelta: 0.0001 });
  const tip = useTransform(progress, v => `${v * 100}%`);
  return <section className="section" id="journey">
    <motion.div className="eyebrow" variants={blurUp} {...inView}>{num("journey")} / Journey</motion.div>
    <Title text="My journey" />
    <div className="timeline" ref={ref}>
      <div className="rail"><motion.i style={{ scaleY: progress }} /><motion.b className="spark" style={{ top: tip }} /></div>
      {P.experience.map((j) => <motion.div className="job" key={j.role + j.place} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
        <motion.div className="when" variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0, transition: { duration: 1, ease: EASE } } }}>{j.period}</motion.div>
        <motion.div className="body" variants={{ hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { duration: 1.1, ease: EASE, delay: 0.1 } } }}>
          <h3 className="silver">{j.role}</h3>
          <h4>{j.place}</h4>
          <h5 className="journey-heading">{j.heading}</h5>
          <p className="journey-summary">{j.summary}</p>
          {j.projects?.length ? (
            <div className="college-projects">
              <h5>Projects during my degree</h5>
              <ul>
                {j.projects.map(({ title, note }) => {
                  const project = P.projects.find(item => item.title === title);
                  return (
                    <motion.li key={title} variants={blurUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                      <strong>{title}</strong>
                      {project && <span>{project.year}</span>}
                      <p>{note}</p>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </motion.div>
      </motion.div>)}
    </div>
  </section>;
}
