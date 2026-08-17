import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles } from "lucide-react";
import BackgroundParticles from "./BackgroundParticles";
import SecretMessage from "./SecretMessage";

/**
 * FinalWish
 * The emotional climax of the site — the birthday wish, the closing
 * line, and a very subtle golden ornament that unlocks one last
 * private message.
 */
export default function FinalWish({
  id,
  eyebrow,
  name,
  closingHeading,
  closingMessage,
  secretTitle,
  secretMessage,
}) {
  const [secretOpen, setSecretOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const paragraphs = closingMessage
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.trim());

  return (
    <section
      id={id}
      className="section"
      ref={ref}
      style={{
        minHeight: "92vh",
        justifyContent: "center",
        background:
          "radial-gradient(ellipse at 50% 40%, rgba(84,25,35,0.6) 0%, rgba(5,4,4,1) 70%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <BackgroundParticles density="high" />
      <div className="vignette" style={{ position: "absolute" }} />

      <div className="section-inner" style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{
            marginTop: "1.2rem",
            fontSize: "clamp(2.4rem, 7vw, 4.6rem)",
            fontWeight: 300,
          }}
        >
          Happy Birthday,{" "}
          <span className="gold-text serif-italic">{name}</span>{" "}
          <span aria-hidden="true">❤️</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="serif-italic"
          style={{
            marginTop: "1.75rem",
            fontSize: "clamp(1.05rem, 2.3vw, 1.35rem)",
            color: "var(--gold-warm)",
          }}
        >
          {closingHeading}
        </motion.p>

        <div style={{ marginTop: "2.5rem", display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.7 + i * 0.25 }}
              style={{
                color: "var(--cream-dim)",
                fontSize: "clamp(1rem, 2vw, 1.15rem)",
                lineHeight: 1.9,
                maxWidth: 560,
                marginInline: "auto",
              }}
            >
              {p}
            </motion.p>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.6 }}
          onClick={() => setSecretOpen(true)}
          aria-label="Reveal one last message"
          whileHover={{ scale: 1.15, rotate: 12 }}
          whileTap={{ scale: 0.9 }}
          style={{
            marginTop: "3.5rem",
            background: "none",
            border: "none",
            color: "var(--gold)",
            opacity: 0.55,
            display: "inline-flex",
            padding: "0.5rem",
          }}
          className="secret-trigger"
        >
          <Sparkles size={20} strokeWidth={1.3} />
        </motion.button>
      </div>

      <SecretMessage
        open={secretOpen}
        onClose={() => setSecretOpen(false)}
        title={secretTitle}
        message={secretMessage}
      />

      <style>{`
        .secret-trigger:hover { opacity: 1; }
      `}</style>
    </section>
  );
}
