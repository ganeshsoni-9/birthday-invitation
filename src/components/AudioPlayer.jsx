import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward, Volume1, Volume2 } from "lucide-react";

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

/**
 * AudioPlayer
 * A fully custom player (no native controls) for the current track:
 * cover, title/artist, transport controls, progress, volume and an
 * animated waveform that responds to playback state.
 */
export default function AudioPlayer({ track, onPrev, onNext, hasMultiple }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    setFailed(false);
    setIsPlaying(false);
    setCurrent(0);

    const onLoaded = () => setDuration(audio.duration || 0);
    const onTime = () => setCurrent(audio.currentTime);
    const onEnd = () => setIsPlaying(false);
    const onError = () => setFailed(true);

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("error", onError);
    };
  }, [track.audio]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.warn("Track could not play:", err?.message ?? err);
      setFailed(true);
    }
  };

  const seek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const value = Number(e.target.value);
    audio.currentTime = value;
    setCurrent(value);
  };

  const changeVolume = (e) => {
    const value = Number(e.target.value);
    setVolume(value);
    if (audioRef.current) audioRef.current.volume = value;
  };

  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        width: "100%",
        maxWidth: 620,
        margin: "0 auto",
        padding: "clamp(1.25rem, 4vw, 2.25rem)",
        border: "1px solid rgba(200,163,93,0.3)",
        background:
          "linear-gradient(160deg, rgba(84,25,35,0.35), rgba(7,6,6,0.85))",
        boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
      }}
    >
      <audio ref={audioRef} src={track.audio} preload="metadata" />

      <div style={{ display: "flex", alignItems: "center", gap: "1.1rem" }}>
        <div
          style={{
            width: 64,
            height: 64,
            flexShrink: 0,
            overflow: "hidden",
            border: "1px solid rgba(200,163,93,0.4)",
            background: "var(--brown)",
          }}
        >
          {track.cover && (
            <img
              src={track.cover}
              alt=""
              loading="lazy"
              onError={(e) => (e.currentTarget.style.display = "none")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )}
        </div>
        <div style={{ minWidth: 0 }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.15rem",
              color: "var(--cream)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {track.title}
          </p>
          <p style={{ fontSize: "0.8rem", color: "var(--cream-faint)", marginTop: "0.2rem" }}>
            {track.artist}
          </p>
        </div>
      </div>

      <Waveform isPlaying={isPlaying} />

      {failed ? (
        <p
          role="status"
          style={{ fontSize: "0.8rem", color: "var(--cream-faint)", textAlign: "center" }}
        >
          This track couldn't be loaded. Add the audio file to continue.
        </p>
      ) : (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={current}
              onChange={seek}
              aria-label="Seek"
              style={{
                width: "100%",
                accentColor: "var(--gold-warm)",
                background: "transparent",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.72rem",
                color: "var(--cream-faint)",
                letterSpacing: "0.05em",
              }}
            >
              <span>{formatTime(current)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
              {hasMultiple && (
                <TransportButton label="Previous track" onClick={onPrev}>
                  <SkipBack size={16} />
                </TransportButton>
              )}
              <motion.button
                onClick={toggle}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label={isPlaying ? "Pause" : "Play"}
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  border: "1px solid rgba(226,196,119,0.7)",
                  background: "rgba(200,163,93,0.15)",
                  color: "var(--gold-warm)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
              </motion.button>
              {hasMultiple && (
                <TransportButton label="Next track" onClick={onNext}>
                  <SkipForward size={16} />
                </TransportButton>
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", minWidth: 120 }}>
              {volume > 0.4 ? <Volume2 size={15} color="var(--gold)" /> : <Volume1 size={15} color="var(--gold)" />}
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={changeVolume}
                aria-label="Volume"
                style={{ width: 90, accentColor: "var(--gold-warm)" }}
              />
            </div>
          </div>
        </>
      )}

      <div style={{ height: 1, background: "rgba(200,163,93,0.15)", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: `${progress}%`,
            background: "var(--gold-warm)",
            transition: "width 0.2s linear",
          }}
        />
      </div>
    </div>
  );
}

function TransportButton({ children, onClick, label }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        border: "1px solid rgba(200,163,93,0.3)",
        background: "transparent",
        color: "var(--cream-dim)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </button>
  );
}

function Waveform({ isPlaying }) {
  const bars = 28;
  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 3,
        height: 34,
      }}
    >
      {Array.from({ length: bars }).map((_, i) => {
        const base = 20 + Math.abs(Math.sin(i * 0.9)) * 60;
        return (
          <motion.span
            key={i}
            animate={
              isPlaying
                ? { height: [`${base * 0.3}%`, `${base}%`, `${base * 0.4}%`] }
                : { height: "18%" }
            }
            transition={{
              duration: 1 + (i % 5) * 0.15,
              repeat: isPlaying ? Infinity : 0,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: i * 0.02,
            }}
            style={{
              width: 3,
              borderRadius: 2,
              background: "linear-gradient(180deg, var(--gold-warm), var(--gold))",
              opacity: isPlaying ? 0.85 : 0.35,
            }}
          />
        );
      })}
    </div>
  );
}
