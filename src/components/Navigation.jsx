import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Navigation
 * Minimal cinematic navbar.
 * Section links and mobile menu intentionally removed.
 */
export default function Navigation({ name }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 1 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,

        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",

padding: "1.2rem clamp(1.25rem, 5vw, 3rem)",

background: "transparent",

borderBottom: "1px solid transparent",

backdropFilter: "none",

        transition:
          "background 0.5s ease, border-color 0.5s ease",
      }}
    >
      <motion.div
  initial={{
    opacity: 0,
    x: -35,
    filter: "blur(8px)",
  }}
  animate={{
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  }}
  transition={{
    delay: 0.8,
    duration: 1.4,
    ease: [0.22, 1, 0.36, 1],
  }}
  style={{
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  }}
>
  {/* Small golden decorative line */}
  <motion.span
    initial={{ width: 0, opacity: 0 }}
    animate={{ width: 32, opacity: 1 }}
    transition={{
      delay: 1.2,
      duration: 0.8,
      ease: "easeOut",
    }}
    style={{
      height: "1px",
      background:
        "linear-gradient(90deg, transparent, #d4af61)",
      display: "block",
    }}
  />

  <motion.span
    animate={{
      textShadow: [
        "0 0 8px rgba(212,175,97,0.15)",
        "0 0 22px rgba(212,175,97,0.4)",
        "0 0 8px rgba(212,175,97,0.15)",
      ],
    }}
    transition={{
      duration: 3.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    style={{
      fontFamily:
        "'Cormorant Garamond', var(--font-display), serif",
      fontStyle: "italic",
      fontWeight: 600,

      // 👇 Naam bada
fontSize: "clamp(2rem, 5vw, 3.2rem)",

      letterSpacing: "0.04em",

      background:
        "linear-gradient(110deg, #a87932 0%, #f5d889 35%, #fff2c2 50%, #d4a84f 75%, #9b6b2c 100%)",

      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",

      filter:
        "drop-shadow(0 3px 10px rgba(0,0,0,0.5))",

      whiteSpace: "nowrap",
    }}
  >
    {name}
  </motion.span>
</motion.div>
    </motion.header>
  );
}