import { motion } from "framer-motion";

/**
 * CinematicReveal
 * The signature moment of the site: a golden light tears open like a
 * palace curtain parting in the dark, briefly floods the screen with
 * warmth, then settles — leaving the royal theme underneath.
 */
export default function CinematicReveal({ onComplete }) {
  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        pointerEvents: "none",
        background: "#050505",
      }}
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 2.6, times: [0, 0.55, 1], ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    >
      {/* central golden bloom */}
      <motion.div
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.8, 2.6], opacity: [0, 1, 0] }}
        transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "60vmax",
          height: "60vmax",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(226,196,119,0.9) 0%, rgba(200,163,93,0.5) 30%, rgba(84,25,35,0.25) 55%, transparent 72%)",
          filter: "blur(2px)",
        }}
      />

      {/* left curtain */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ delay: 0.5, duration: 1.7, ease: [0.65, 0, 0.35, 1] }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "50%",
          height: "100%",
          background:
            "linear-gradient(90deg, #050505 55%, rgba(200,163,93,0.5) 92%, rgba(226,196,119,0.9) 100%)",
        }}
      />

      {/* right curtain */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "100%" }}
        transition={{ delay: 0.5, duration: 1.7, ease: [0.65, 0, 0.35, 1] }}
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "50%",
          height: "100%",
          background:
            "linear-gradient(270deg, #050505 55%, rgba(200,163,93,0.5) 92%, rgba(226,196,119,0.9) 100%)",
        }}
      />
    </motion.div>
  );
}
