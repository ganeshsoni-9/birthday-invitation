import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AudioPlayer from "./AudioPlayer";

/**
 * Playlist
 * The music section. Wraps AudioPlayer, handling track switching
 * when more than one track is provided in birthdayData.
 */
export default function Playlist({ eyebrow, heading, tracks, id }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10% 0px" });

  const track = tracks[trackIndex];
  const hasMultiple = tracks.length > 1;

  const next = () => setTrackIndex((i) => (i + 1) % tracks.length);
  const prev = () => setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length);

  return (
    <section
      id={id}
      className="section"
      ref={sectionRef}
      style={{
        background:
          "radial-gradient(ellipse at 50% 100%, rgba(84,25,35,0.45) 0%, rgba(7,6,6,0.98) 60%), var(--midnight)",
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
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.25 }}
          style={{ marginTop: "3rem" }}
        >
          <AudioPlayer track={track} onNext={next} onPrev={prev} hasMultiple={hasMultiple} />
        </motion.div>
      </div>
    </section>
  );
}
