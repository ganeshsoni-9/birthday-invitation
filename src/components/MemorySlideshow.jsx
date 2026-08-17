import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const AUTO_MS = 6000;

/**
 * MemorySlideshow
 * A gold-framed, fullscreen-feeling slideshow — closer to a small
 * gallery exhibition than a card grid. Auto-plays, pauses on demand,
 * supports swipe on touch devices, and crossfades with a Ken Burns zoom.
 */
export default function MemorySlideshow({ eyebrow, heading, memories, id }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [failedImages, setFailedImages] = useState({});
  const touchStartX = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10% 0px" });

  const total = memories.length;

  const goTo = useCallback(
    (next) => setIndex(((next % total) + total) % total),
    [total]
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (!playing || !inView) return undefined;
    const t = setInterval(next, AUTO_MS);
    return () => clearInterval(t);
  }, [playing, inView, next]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) prev();
    else if (delta < -50) next();
    touchStartX.current = null;
  };

  const current = memories[index];
  const imageFailed = failedImages[index];

  return (
    <section
      id={id}
      className="section"
      ref={sectionRef}
      style={{
        background: "linear-gradient(180deg, var(--midnight) 0%, var(--brown) 100%)",
      }}
    >
      <div className="section-inner" style={{ textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading gold-text">{heading}</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          style={{
            marginTop: "3.5rem",
            position: "relative",
            width: "100%",
            maxWidth: 900,
            marginInline: "auto",
            aspectRatio: "16 / 10",
            border: "1px solid rgba(200,163,93,0.4)",
            padding: "clamp(0.5rem, 1.4vw, 0.9rem)",
            background:
              "linear-gradient(155deg, rgba(200,163,93,0.08), rgba(0,0,0,0.4))",
            boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              overflow: "hidden",
              background: "var(--brown)",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                style={{ position: "absolute", inset: 0 }}
              >
                {imageFailed ? (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        "radial-gradient(ellipse at center, var(--maroon), var(--brown))",
                      color: "var(--gold-warm)",
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      fontSize: "1.1rem",
                      padding: "2rem",
                      textAlign: "center",
                    }}
                  >
                    {current.title}
                  </div>
                ) : (
                  <motion.img
  key={current.image}
  src={current.image}
  alt={current.title}
  loading="lazy"
  draggable="false"
  onError={() =>
    setFailedImages((prev) => ({
      ...prev,
      [index]: true,
    }))
  }
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{
    opacity: {
      duration: 0.9,
      ease: "easeInOut",
    },
  }}
  style={{
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",

    // MOST IMPORTANT
    objectFit: "contain",
    objectPosition: "center",

    // NO ZOOM
    transform: "none",

    display: "block",
    zIndex: 2,
  }}
/>
                )}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "radial-gradient(ellipse at 50% 25%, rgba(84,25,35,0.18) 0%, rgba(33,21,18,0.4) 60%, transparent 100%)",
                    mixBlendMode: "multiply",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(0deg, rgba(5,4,4,0.85) 0%, transparent 45%)",
                  }}
                />
              </motion.div>
            </AnimatePresence>

            {/* Caption */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "clamp(1.1rem, 3vw, 2rem)",
                textAlign: "left",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                >
                  <p
                    style={{
                      color: "var(--gold-warm)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {current.date}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontStyle: "italic",
                      fontSize: "clamp(1.1rem, 2.6vw, 1.6rem)",
                      color: "var(--cream)",
                    }}
                  >
                    “{current.caption}”
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Controls */}
        <div
          style={{
            marginTop: "1.75rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.25rem",
            flexWrap: "wrap",
          }}
        >
          <SlideButton label="Previous memory" onClick={prev}>
            <ChevronLeft size={18} />
          </SlideButton>

          <SlideButton
            label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </SlideButton>

          <SlideButton label="Next memory" onClick={next}>
            <ChevronRight size={18} />
          </SlideButton>

          <span
            aria-live="polite"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.14em",
              color: "var(--cream-faint)",
              marginLeft: "0.5rem",
            }}
          >
            {index + 1} / {total}
          </span>
        </div>

        {/* Dots */}
        <div
          style={{
            marginTop: "1rem",
            display: "flex",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          {memories.map((m, i) => (
            <button
              key={m.title + i}
              onClick={() => goTo(i)}
              aria-label={`Go to memory ${i + 1}: ${m.title}`}
              aria-current={i === index}
              style={{
                width: i === index ? 18 : 6,
                height: 6,
                borderRadius: 4,
                border: "none",
                background: i === index ? "var(--gold-warm)" : "rgba(200,163,93,0.3)",
                transition: "width 0.4s ease, background 0.4s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SlideButton({ children, onClick, label }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      style={{
        width: 42,
        height: 42,
        borderRadius: "50%",
        border: "1px solid rgba(200,163,93,0.45)",
        background: "rgba(7,6,6,0.5)",
        color: "var(--gold-warm)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </motion.button>
  );
}
