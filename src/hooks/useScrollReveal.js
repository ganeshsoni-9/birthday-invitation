import { useEffect, useRef, useState } from "react";

/**
 * useScrollReveal
 * Lightweight IntersectionObserver wrapper used alongside Framer Motion's
 * useInView in most components. Kept as a standalone hook for any element
 * that needs simple visibility tracking without importing framer-motion.
 */
export function useScrollReveal({ threshold = 0.2, once = true } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once]);

  return [ref, isVisible];
}
