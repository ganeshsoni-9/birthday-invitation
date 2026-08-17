import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { birthdayData } from "./data/birthdayData";
import { useAudio } from "./hooks/useAudio";

import IntroScreen from "./components/IntroScreen";
import CinematicReveal from "./components/CinematicReveal";
import RoyalHero from "./components/RoyalHero";
import Navigation from "./components/Navigation";
import BirthdayMessage from "./components/BirthdayMessage";
import SectionDivider from "./components/SectionDivider";
import MemorySlideshow from "./components/MemorySlideshow";
import Playlist from "./components/Playlist";
import FinalWish from "./components/FinalWish";
import MusicController from "./components/MusicController";

/**
 * App
 * Orchestrates the full state flow:
 *   dark intro -> surprise click -> cinematic reveal -> royal site
 * A page refresh always restarts the experience from the intro,
 * per the brief.
 */
export default function App() {
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [siteVisible, setSiteVisible] = useState(false);

  const ambient = useAudio(birthdayData.ambientTrack, {
    targetVolume: 0.55,
    fadeMs: 300,
    loop: true,
  });

  const handleOpen = useCallback(() => {
    setSurpriseOpened(true);
    setRevealing(true);
    // The royal site is mounted immediately, underneath the curtain
    // overlay, so there is no blank/black gap once the curtain clears.
    setSiteVisible(true);
    // Music begins on user interaction, not on load — satisfies
    // autoplay restrictions and the brief's explicit instruction.
    ambient.play();
  }, [ambient]);

  const handleRevealComplete = useCallback(() => {
    setRevealing(false);
  }, []);

  useEffect(() => {
    document.body.style.overflow = surpriseOpened ? "auto" : "hidden";
  }, [surpriseOpened]);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <AnimatePresence>
        {!surpriseOpened && (
          <IntroScreen
            introMessage={birthdayData.introMessage}
            buttonLabel={birthdayData.buttonLabel}
            onOpen={handleOpen}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {revealing && <CinematicReveal onComplete={handleRevealComplete} />}
      </AnimatePresence>

      {surpriseOpened && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: siteVisible ? 1 : 0 }}
          transition={{ duration: 1.2 }}
        >
          <Navigation items={birthdayData.navigation} name={birthdayData.name} />

          <RoyalHero name={birthdayData.name} />

          <BirthdayMessage
            id="message"
            eyebrow={birthdayData.birthdayEyebrow}
            heading={birthdayData.birthdayHeading}
            message={birthdayData.birthdayMessage}
          />

          <div className="section" style={{ padding: "0 1.5rem" }}>
            <SectionDivider />
          </div>

          <MemorySlideshow
            id="memories"
            eyebrow={birthdayData.memoriesEyebrow}
            heading={birthdayData.memoriesHeading}
            memories={birthdayData.memories}
          />

          <div className="section" style={{ padding: "0 1.5rem" }}>
            <SectionDivider />
          </div>

          <Playlist
            id="music"
            eyebrow={birthdayData.musicEyebrow}
            heading={birthdayData.musicHeading}
            tracks={birthdayData.playlist}
          />

          <FinalWish
            id="wish"
            eyebrow={birthdayData.finalEyebrow}
            name={birthdayData.name}
            closingHeading={birthdayData.closingHeading}
            closingMessage={birthdayData.closingMessage}
            secretTitle={birthdayData.secretTitle}
            secretMessage={birthdayData.secretMessage}
          />

          <MusicController
            isPlaying={ambient.isPlaying}
            isMuted={ambient.isMuted}
            failed={ambient.failed}
            onToggle={ambient.toggleMute}
          />
        </motion.main>
      )}
    </>
  );
}
