import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

/**
 * MusicController
 * A small gold circular button fixed in the corner. Subtly pulses
 * while ambient music is playing; static when paused/muted.
 */
export default function MusicController({ isPlaying, isMuted, failed, onToggle }) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      onClick={onToggle}
      disabled={failed}
      aria-label={isMuted ? "Unmute ambient music" : "Mute ambient music"}
      title={failed ? "Ambient music unavailable" : isMuted ? "Unmute music" : "Mute music"}
      style={{
        position: "fixed",
        bottom: "clamp(1.25rem, 4vw, 2.25rem)",
        right: "clamp(1.25rem, 4vw, 2.25rem)",
        zIndex: 70,
        width: 52,
        height: 52,
        borderRadius: "50%",
        border: "1px solid rgba(200,163,93,0.5)",
        background: "rgba(7,6,6,0.72)",
        backdropFilter: "blur(6px)",
        color: "var(--gold-warm)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: failed ? 0.4 : 1,
        cursor: failed ? "not-allowed" : "pointer",
        boxShadow:
          isPlaying && !isMuted
            ? "0 0 0 0 rgba(200,163,93,0.5)"
            : "0 0 18px rgba(0,0,0,0.4)",
        animation:
          isPlaying && !isMuted ? "musicPulse 2.6s ease-out infinite" : "none",
      }}
    >
      {isMuted || failed ? <VolumeX size={18} strokeWidth={1.6} /> : <Volume2 size={18} strokeWidth={1.6} />}
      <style>{`
        @keyframes musicPulse {
          0% { box-shadow: 0 0 0 0 rgba(200,163,93,0.35); }
          70% { box-shadow: 0 0 0 14px rgba(200,163,93,0); }
          100% { box-shadow: 0 0 0 0 rgba(200,163,93,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          button { animation: none !important; }
        }
      `}</style>
    </motion.button>
  );
}
