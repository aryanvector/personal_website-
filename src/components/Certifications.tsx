import { motion } from "framer-motion";
import { P, num } from "../content";
import { Title } from "./Title";
import { blurUp, inView } from "./motion";

export function Certifications() {
  const linkedIn = P.contact.links.find(link => link.label === "LinkedIn");
  return <section id="certifications" className="section certifications">
    <motion.div className="eyebrow" variants={blurUp} {...inView}>
      {num("certifications")} / Credentials
    </motion.div>
    <Title text="My certifications" />
    {P.certifications.length ? (
      <ul className="cert-list">
        {P.certifications.map(cert => (
          <motion.li key={cert.url} variants={blurUp} {...inView}>
            <div>
              <h3 className="silver">{cert.title}</h3>
              <p>{cert.issuer} · {cert.year}</p>
            </div>
            <a className="btn ghost" href={cert.url} target="_blank" rel="noreferrer">
              View credential <span className="arrow">↗</span>
            </a>
          </motion.li>
        ))}
      </ul>
    ) : linkedIn && (
      <motion.a className="btn ghost" variants={blurUp} {...inView} href={linkedIn.url} target="_blank" rel="noreferrer">
        View LinkedIn profile <span className="arrow">↗</span>
      </motion.a>
    )}
  </section>;
}
