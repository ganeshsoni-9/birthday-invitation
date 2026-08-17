import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/**
 * SectionDivider
 * A quiet horizontal ornament marking the transition between story
 * beats — a thin gold line with a small diamond mark at its center.
 */
export default function SectionDivider() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        width: "100%",
        maxWidth: 420,
        margin: "0 auto",
      }}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          flex: 1,
          height: 1,
          transformOrigin: "right",
          background: "linear-gradient(90deg, transparent, var(--gold-soft))",
        }}
      />
      <motion.span
        initial={{ opacity: 0, rotate: 0, scale: 0.5 }}
        animate={inView ? { opacity: 1, rotate: 45, scale: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: 7,
          height: 7,
          background: "var(--gold-warm)",
          boxShadow: "0 0 10px rgba(226,196,119,0.7)",
        }}
      />
      <motion.span
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          flex: 1,
          height: 1,
          transformOrigin: "left",
          background: "linear-gradient(90deg, var(--gold-soft), transparent)",
        }}
      />
    </div>
  );
}
