import { motion } from "framer-motion";
import SurpriseButton from "./SurpriseButton";
import BackgroundParticles from "./BackgroundParticles";

/**
 * IntroScreen
 * Stage 1 + 2: a near-black viewport, a slow breathing message,
 * then the golden "Open Your Surprise" button.
 */
export default function IntroScreen({ introMessage, buttonLabel, onOpen }) {
  return (
    <motion.section
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
      style={{
        position: "fixed",
        inset: 0,
        background: "#050505",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        overflow: "hidden",
      }}
    >
      <BackgroundParticles density="low" />

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(200,163,93,0.05) 0%, transparent 60%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "clamp(2.5rem, 6vw, 4rem)",
          padding: "0 1.5rem",
          textAlign: "center",
        }}
      >
        <motion.p
          initial={{ opacity: 0, filter: "blur(14px)", scale: 0.97 }}
          animate={{
            opacity: [0, 1, 0.86, 1],
            filter: ["blur(14px)", "blur(0px)"],
            scale: 1,
          }}
          transition={{
            delay: 2.1,
            duration: 2.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "clamp(1.35rem, 3.4vw, 2.3rem)",
            color: "var(--cream)",
            maxWidth: "20ch",
            lineHeight: 1.5,
            textShadow: "0 0 34px rgba(200,163,93,0.35)",
          }}
        >
          {introMessage}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.9, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <SurpriseButton label={buttonLabel} onClick={onOpen} />
        </motion.div>
      </div>
    </motion.section>
  );
}
