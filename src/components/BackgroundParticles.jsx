import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

/**
 * BackgroundParticles
 * Very subtle floating golden motes. Density drops automatically on
 * narrow viewports and disappears entirely for prefers-reduced-motion.
 */
export default function BackgroundParticles({ density = "normal" }) {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    const rmq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setIsMobile(mq.matches);
    const updateRM = () => setReducedMotion(rmq.matches);
    update();
    updateRM();
    mq.addEventListener("change", update);
    rmq.addEventListener("change", updateRM);
    return () => {
      mq.removeEventListener("change", update);
      rmq.removeEventListener("change", updateRM);
    };
  }, []);

  const count = useMemo(() => {
    if (reducedMotion) return 0;
    const base = density === "high" ? 26 : density === "low" ? 10 : 16;
    return isMobile ? Math.round(base * 0.45) : base;
  }, [density, isMobile, reducedMotion]);

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.2,
        delay: Math.random() * 10,
        duration: 14 + Math.random() * 16,
        drift: (Math.random() - 0.5) * 60,
        opacity: 0.15 + Math.random() * 0.35,
      })),
    [count]
  );

  if (count === 0) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: "110%", x: 0, opacity: 0 }}
          animate={{
            y: "-10%",
            x: [0, p.drift, 0],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            bottom: 0,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(226,196,119,0.95) 0%, rgba(200,163,93,0.4) 60%, transparent 100%)",
            filter: "blur(0.3px)",
          }}
        />
      ))}
    </div>
  );
}
