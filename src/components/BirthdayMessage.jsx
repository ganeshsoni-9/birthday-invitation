import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import BackgroundParticles from "./BackgroundParticles";

/**
 * BirthdayMessage
 * The first royal section. Heading + emotional letter, revealed
 * paragraph by paragraph with a soft blur-to-sharp motion.
 */
export default function BirthdayMessage({ eyebrow, heading, message, id }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const paragraphs = message
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.trim());

  return (
    <section
      id={id}
      className="section"
      ref={ref}
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(84,25,35,0.5) 0%, rgba(7,6,6,0.98) 62%), var(--midnight)",
        position: "relative",
      }}
    >
      <BackgroundParticles density="low" />
      <div className="section-inner" style={{ maxWidth: 780, textAlign: "center", position: "relative", zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading gold-text">{heading}</h2>
        </motion.div>

        <div
          style={{
            marginTop: "3rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.75rem",
          }}
        >
          {paragraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{
                delay: 0.4 + i * 0.35,
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.15rem, 2.4vw, 1.55rem)",
                color: "var(--cream-dim)",
                lineHeight: 1.75,
                fontWeight: 300,
              }}
            >
              {para}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
