import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { P, num } from "../content";
import { Title } from "./Title";
import { blurUp, inView } from "./motion";

type Credential = typeof P.certifications[number];

export function Certifications() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Credential>();

  function preview(cert: Credential) {
    setSelected(cert);
    viewer.current?.showModal();
  }

  return <section id="certifications" className="section certifications">
    <motion.div className="eyebrow" variants={blurUp} {...inView}>
      {num("certifications")} / Credentials
    </motion.div>
    <Title text="My certifications" />
    <ul className="cert-list">
      {P.certifications.map(cert => (
        <motion.li key={cert.image} variants={blurUp} {...inView}>
          <button type="button" className="cert-preview" onClick={() => preview(cert)}
            aria-label={`View certificate for ${cert.title}`} aria-haspopup="dialog">
            <img src={cert.image} alt="" loading="lazy" />
          </button>
          <p className="cert-issuer">{cert.issuer}</p>
          <h3>{cert.title}</h3>
          <div className="cert-actions">
            <span>{cert.issued}</span>
            {cert.verify ? (
              <a href={cert.verify} target="_blank" rel="noreferrer" aria-label={`Verify credential for ${cert.title}`}>
                Verify credential ↗
              </a>
            ) : (
              <button type="button" onClick={() => preview(cert)} aria-haspopup="dialog">
                View certificate ⤢
              </button>
            )}
          </div>
        </motion.li>
      ))}
    </ul>
    <dialog ref={viewer} className="cert-dialog" aria-labelledby="credential-name" data-lenis-prevent
      onClose={() => setSelected(undefined)}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <form method="dialog"><button aria-label="Close certificate">Close <span aria-hidden="true">×</span></button></form>
      {selected && <>
        <img src={selected.image} alt={`${selected.title} certificate from ${selected.issuer}`} />
        <p className="cert-issuer">{selected.issuer} · {selected.issued}</p>
        <h3 id="credential-name">{selected.title}</h3>
        {selected.verify && (
          <a href={selected.verify} target="_blank" rel="noreferrer">Verify credential ↗</a>
        )}
      </>}
    </dialog>
  </section>;
}
