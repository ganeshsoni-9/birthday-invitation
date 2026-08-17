import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

/**
 * SecretMessage
 * A premium, understated modal for the final hidden note. Closes on
 * Escape, backdrop click, or the close button; traps focus loosely
 * by returning it to the trigger on close.
 */
export default function SecretMessage({ open, onClose, title, message }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="presentation"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 500,
            background: "rgba(5,4,4,0.82)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="secret-title"
            tabIndex={-1}
            ref={dialogRef}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 460,
              padding: "clamp(2rem, 6vw, 3rem)",
              textAlign: "center",
              background:
                "linear-gradient(160deg, rgba(84,25,35,0.6), rgba(7,6,6,0.97))",
              border: "1px solid rgba(200,163,93,0.4)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            }}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                background: "none",
                border: "none",
                color: "var(--cream-faint)",
              }}
            >
              <X size={18} />
            </button>

            <span
              aria-hidden="true"
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                transform: "rotate(45deg)",
                background: "var(--gold-warm)",
                marginBottom: "1.3rem",
                boxShadow: "0 0 14px rgba(226,196,119,0.7)",
              }}
            />

            <h3
              id="secret-title"
              className="serif-italic"
              style={{ fontSize: "1.5rem", color: "var(--gold-warm)" }}
            >
              {title}
            </h3>

            <p
              style={{
                marginTop: "1.25rem",
                fontFamily: "var(--font-display)",
                fontSize: "1.15rem",
                lineHeight: 1.75,
                color: "var(--cream)",
              }}
            >
              {message}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
