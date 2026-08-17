import { motion } from "framer-motion";
import { Sparkle } from "lucide-react";

/**
 * SurpriseButton
 * Antique-gold outlined button with a slow light sweep and gentle
 * hover/tap motion. Deliberately restrained — no flashy fills.
 */
export default function SurpriseButton({ label, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        gap: "0.65rem",
        padding: "1rem 2.4rem",
        background: "rgba(10, 8, 7, 0.55)",
        border: "1px solid rgba(200,163,93,0.55)",
        borderRadius: "2px",
        color: "var(--gold-warm)",
        fontFamily: "var(--font-body)",
        fontSize: "0.82rem",
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        fontWeight: 500,
        boxShadow: "0 0 30px rgba(200,163,93,0.12)",
        backdropFilter: "blur(4px)",
      }}
      className="surprise-btn"
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: "-40%",
          width: "35%",
          height: "100%",
          background:
            "linear-gradient(115deg, transparent, rgba(226,196,119,0.35), transparent)",
          animation: "sweep 3.4s ease-in-out infinite",
        }}
      />
      <Sparkle size={14} strokeWidth={1.5} />
      <span style={{ position: "relative" }}>{label}</span>

      <style>{`
        @keyframes sweep {
          0% { left: -40%; }
          55% { left: 120%; }
          100% { left: 120%; }
        }
        .surprise-btn:hover {
          border-color: rgba(226,196,119,0.9);
          box-shadow: 0 0 44px rgba(200,163,93,0.28);
        }
        @media (prefers-reduced-motion: reduce) {
          .surprise-btn span[aria-hidden] { animation: none; display: none; }
        }
      `}</style>
    </motion.button>
  );
}
