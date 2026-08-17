// =========================================================
// EDIT EVERYTHING HERE.
// This is the only file you need to touch to personalise
// the entire experience — name, messages, photos, music.
// =========================================================

export const birthdayData = {
  // The name shown in the final section: "Happy Birthday, {name}"
  name: "Dharvi",

  // Shown on the dark intro screen, a few seconds after load
  introMessage: "Someone special has a surprise waiting for you…",

  // Label on the golden button
  buttonLabel: "Open Your Surprise",

  // Heading of the first royal section
  birthdayHeading: "For Someone Truly Special…",

  // Small eyebrow label above the heading
  birthdayEyebrow: "A Private Letter",

  // Main birthday message — paragraphs separated by blank lines.
  // Rendered with a staggered, cinematic reveal, line by line.
  birthdayMessage: `Aaj ka din sirf ek birthday nahi hai.

Ye us insaan ko celebrate karne ka din hai jiski presence ordinary moments ko beautiful memories mein badal deti hai.

May this new chapter bring you happiness, peace, beautiful surprises and countless reasons to smile.`,

  // Memories / photo slideshow section
  memoriesEyebrow: "A Private Exhibition",
  memoriesHeading: "Our Favorite Memories",
  memories: [
    {
      image: "/images/memory-01.jpg",
      title: "A Beautiful Moment",
      date: "25 August",
    },
    {
      image: "/images/memory-02.jpg",
      title: "An Evening to Remember",
      caption: "The kind of evening that stays with you.",
      date: "25 August",
    },
    {
      image: "/images/memory-03.jpg",
      title: "Quiet Laughter",
      date: "25 August",
    },
    {
      image: "/images/memory-04.jpg",
      title: "Golden Hour",
      caption: "A moment worth remembering, always.",
      date: "25 August",
    },
  ],

  // Music / playlist section
  musicEyebrow: "Something To Listen To",
  musicHeading: "A Little Something to Listen To…",
  ambientTrack: "/audio/ambient.mp3",
  playlist: [
    {
      title: "A Birthday Message",
      artist: "From Someone Special",
      audio: "/audio/birthday-message.mp3",
      cover: "/images/memory-01.jpg",
    },
  ],

  // Final section
  finalEyebrow: "The Final Wish",
  closingHeading: "Some moments are meant to be remembered forever.",
  closingMessage: `May your next chapter be even more beautiful than everything you've imagined so far.

Keep smiling. Keep dreaming. And keep being wonderfully you.`,

  // Secret modal, unlocked at the very end
  secretTitle: "One Last Thing…",
  secretMessage:
    "No matter how many birthdays come and go, some people will always remain special.",

  // Navigation labels (shown after the surprise is opened)
  navigation: [
    { label: "Message", target: "message" },
    { label: "Memories", target: "memories" },
    { label: "Music", target: "music" },
    { label: "Wish", target: "wish" },
  ],
};
