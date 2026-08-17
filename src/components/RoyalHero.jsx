import { motion } from "framer-motion";
import { useState } from "react";
import BackgroundParticles from "./BackgroundParticles";

/**
 * RoyalHero
 * Full-screen cinematic royal hero section.
 * Includes a subtle "From Ganesh Soni" signature
 * in the bottom-right corner.
 */
export default function RoyalHero({ name }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "var(--midnight)",
      }}
    >
      {!imageFailed && (
        <>
          <motion.img
            src="/images/hero.jpg"
            alt=""
            onError={() => setImageFailed(true)}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{
              duration: 2.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 18%",
            }}
          />

          {/* Warm maroon cinematic overlay */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 50% 30%, rgba(84,25,35,0.35) 0%, rgba(53,16,23,0.65) 55%, rgba(7,6,6,0.92) 100%)",
              mixBlendMode: "multiply",
            }}
          />
        </>
      )}

      {/* Cinematic dark overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: imageFailed
            ? "radial-gradient(ellipse at 50% 30%, rgba(84,25,35,0.9) 0%, var(--midnight) 75%)"
            : "linear-gradient(180deg, rgba(5,4,4,0.35) 0%, rgba(5,4,4,0.55) 55%, var(--midnight) 100%)",
        }}
      />

      <BackgroundParticles density="normal" />

      {/* Vignette */}
      <div
        className="vignette"
        style={{ position: "absolute" }}
        aria-hidden="true"
      />

      {/* Main Hero Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 1.5rem",
        }}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1.2 }}
          className="eyebrow"
        >
          A Royal Welcome
        </motion.span>

        <motion.h1
          initial={{
            opacity: 0,
            y: 22,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            delay: 0.9,
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            marginTop: "1.1rem",
            fontSize: "clamp(2.6rem, 8vw, 5.4rem)",
            fontWeight: 300,
            letterSpacing: "0.01em",
          }}
        >
          <span className="gold-text">For {name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.4,
            duration: 1.2,
          }}
          className="serif-italic"
          style={{
            marginTop: "1.4rem",
            fontSize: "clamp(1rem, 2.2vw, 1.25rem)",
            color: "var(--cream-dim)",
          }}
        >
          A private world, opened just for you.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 2.2,
            duration: 1,
          }}
          style={{
            marginTop: "3.5rem",
            display: "flex",
            justifyContent: "center",
          }}
          aria-hidden="true"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              width: 1,
              height: 46,
              background:
                "linear-gradient(var(--gold-soft), transparent)",
            }}
          />
        </motion.div>
      </div>

      {/* =========================================
          FROM SIGNATURE
          ========================================= */}
      <motion.div
        initial={{
          opacity: 0,
          x: 20,
          y: 10,
          filter: "blur(5px)",
        }}
        animate={{
          opacity: 1,
          x: 0,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{
          delay: 2.5,
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          position: "absolute",
          right: "clamp(1.25rem, 5vw, 4rem)",
          bottom: "clamp(1.5rem, 5vw, 3rem)",
          zIndex: 5,
          textAlign: "right",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.72rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--gold-soft)",
            marginBottom: "0.3rem",
            opacity: 0.8,
          }}
        >
          From
        </div>

        <div
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(1.1rem, 2.5vw, 1.45rem)",
            letterSpacing: "0.03em",
            color: "var(--cream)",
            textShadow:
              "0 0 16px rgba(200,163,93,0.25)",
          }}
        >
          Ganesh Soni
        </div>

        {/* Small golden decorative line */}
        <div
          style={{
            marginTop: "0.55rem",
            marginLeft: "auto",
            width: "45px",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, var(--gold-warm))",
          }}
        />
      </motion.div>
    </section>
  );
}