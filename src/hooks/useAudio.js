import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useAudio
 *
 * Background music controller for the cinematic birthday experience.
 *
 * IMPORTANT:
 * Music does NOT autoplay on page load.
 * It starts from the user's "Open Your Surprise" interaction.
 */
export function useAudio(
  src,
  {
    targetVolume = 0.28,
    fadeMs = 2200,
    loop = true,
  } = {}
) {
  const audioRef = useRef(null);
  const fadeFrame = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  /**
   * Create the Audio object only when needed.
   *
   * This is intentional:
   * We don't create/play audio automatically on page load.
   */
  const getAudio = useCallback(() => {
    if (audioRef.current) {
      return audioRef.current;
    }

    const audio = new Audio(src);

    audio.loop = loop;
    audio.preload = "auto";
    audio.volume = 0;

    audio.addEventListener("error", () => {
      console.warn("Ambient music file could not be loaded.");
      setFailed(true);
      setIsPlaying(false);
    });

    audio.addEventListener("ended", () => {
      if (!loop) {
        setIsPlaying(false);
      }
    });

    audioRef.current = audio;

    return audio;
  }, [src, loop]);

  /**
   * Cleanup.
   */
  useEffect(() => {
    return () => {
      if (fadeFrame.current) {
        cancelAnimationFrame(fadeFrame.current);
      }

      const audio = audioRef.current;

      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }

      audioRef.current = null;
    };
  }, []);

  /**
   * Smooth volume fade.
   */
  const fadeTo = useCallback((target, duration) => {
    const audio = audioRef.current;

    if (!audio) return;

    if (fadeFrame.current) {
      cancelAnimationFrame(fadeFrame.current);
    }

    const startVolume = audio.volume;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;

      const progress =
        duration <= 0
          ? 1
          : Math.min(elapsed / duration, 1);

      // Smooth easing
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      audio.volume =
        startVolume +
        (target - startVolume) * eased;

      if (progress < 1) {
        fadeFrame.current =
          requestAnimationFrame(step);
      } else {
        audio.volume = target;
      }
    };

    fadeFrame.current =
      requestAnimationFrame(step);
  }, []);

  /**
   * START MUSIC
   *
   * This function is called directly from:
   *
   * "Open Your Surprise" -> onClick -> ambient.play()
   *
   * Therefore browser user-interaction autoplay restrictions
   * are respected.
   */
  const play = useCallback(async () => {
    const audio = getAudio();

    if (!audio) return false;

    try {
      setFailed(false);

      // Start from beginning when opening the surprise.
      if (audio.ended) {
        audio.currentTime = 0;
      }

      // Always start silently.
      audio.volume = 0;

      /**
       * VERY IMPORTANT:
       *
       * play() happens directly inside the function triggered
       * by the user's button click.
       */
      await audio.play();

      setIsPlaying(true);

      // Cinematic volume fade-in.
      fadeTo(
        isMuted ? 0 : targetVolume,
        fadeMs
      );

      return true;
    } catch (error) {
      console.warn(
        "Music could not start:",
        error?.message || error
      );

      setFailed(true);
      setIsPlaying(false);

      return false;
    }
  }, [
    getAudio,
    fadeTo,
    fadeMs,
    isMuted,
    targetVolume,
  ]);

  /**
   * Pause music.
   */
  const pause = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (fadeFrame.current) {
      cancelAnimationFrame(fadeFrame.current);
    }

    fadeTo(0, 500);

    window.setTimeout(() => {
      audio.pause();
      setIsPlaying(false);
    }, 500);
  }, [fadeTo]);

  /**
   * Mute / unmute.
   */
  const toggleMute = useCallback(() => {
    const audio = audioRef.current;

    setIsMuted((previous) => {
      const next = !previous;

      if (audio) {
        fadeTo(
          next ? 0 : targetVolume,
          400
        );
      }

      return next;
    });
  }, [fadeTo, targetVolume]);

  return {
    play,
    pause,
    toggleMute,
    isPlaying,
    isMuted,
    failed,
    audioRef,
  };
}