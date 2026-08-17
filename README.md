# Cinematic Birthday — Royal Heritage Surprise

Ek private, cinematic birthday surprise website. **Pure React + Vite frontend** hai — koi backend, database ya server nahi chahiye.

Experience: dark mystery intro → golden curtain reveal → royal heritage hero → personal letter → memories gallery → music → emotional final wish + secret message.

---

## 1. Requirements

- **Node.js 18+** (Node 20 recommended)
- npm (Node ke saath aata hai)

Check karne ke liye:

```bash
node -v
npm -v
```

---

## 2. Installation

Project folder ke andar:

```bash
npm install
```

---

## 3. Run (development)

```bash
npm run dev
```

Terminal mein diya gaya local URL (usually `http://localhost:5173`) browser mein open karo.

---

## 4. Build (production)

```bash
npm run build
```

Optimized files `dist/` folder mein generate hongi.

---

## 5. Preview production build

```bash
npm run preview
```

---

## 6. Content Change — `src/data/birthdayData.js`

Ye website ki **sabse important file** hai. Sara personal content yahin se aata hai:

- `name` — final section mein "Happy Birthday, {name}" yahan se aata hai
- `introMessage` — dark intro screen ka mystery message
- `birthdayHeading` / `birthdayMessage` — personal letter
- `memories` — photo gallery (title, caption, date, image path)
- `playlist` — audio tracks (title, artist, cover, audio path)
- `closingHeading` / `closingMessage` — final emotional wish
- `secretTitle` / `secretMessage` — hidden final surprise
- `navigation` — top navbar labels

File open karo, quotes ke andar ka text edit karo, save karo — website apne aap update ho jayegi.

---

## 7. Photos — `public/images/`

Expected files:

```text
public/images/hero.jpg          → royal hero background (top section)
public/images/memory-01.jpg     → memory slideshow
public/images/memory-02.jpg
public/images/memory-03.jpg
public/images/memory-04.jpg
```

Apni photos in exact filenames se replace karo, ya `birthdayData.js` mein naye paths add karo. Agar koi image missing ho, website automatically ek elegant fallback background dikhayegi — crash nahi hogi.

Aur memories add karne ke liye, `birthdayData.js` ke `memories` array mein naya object add karo:

```javascript
{
  image: "/images/memory-05.jpg",
  title: "New Memory",
  caption: "A caption here.",
  date: "Month Year",
}
```

---

## 8. Music — `public/audio/`

Expected files:

```text
public/audio/ambient.mp3            → background ambient music (auto-fades in after "Open Your Surprise" click)
public/audio/birthday-message.mp3   → playlist track
```

Apni khud ki (licensed / royalty-free) audio files inhi filenames se replace karo. Agar audio file missing ya blocked ho, website silently gracefully handle karegi — koi crash ya broken UI nahi hogi.

**Note:** Copyright-protected songs include mat karo. Royalty-free ambient tracks (jaise Pixabay Music, YouTube Audio Library) use karna recommended hai.

---

## Project Structure

```text
cinematic-birthday/
├── public/
│   ├── images/          → hero + memory photos
│   ├── audio/           → ambient + message tracks
│   └── textures/        → optional extra texture assets
├── src/
│   ├── components/      → all UI components
│   ├── data/
│   │   └── birthdayData.js   → ALL editable content
│   ├── hooks/
│   │   ├── useAudio.js
│   │   └── useScrollReveal.js
│   ├── App.jsx           → state flow orchestration
│   ├── main.jsx
│   └── index.css         → design tokens, film grain, vignette
├── index.html
├── package.json
└── vite.config.js
```

## Notes

- Refresh karne par experience hamesha intro se dobara start hoti hai (by design).
- Reduced-motion (`prefers-reduced-motion`) enabled devices par animations automatically kam ho jaati hain.
- Mobile par particle count, spacing aur navigation automatically optimize hoti hai.
- No backend, no database, no API — sab kuch static frontend hai jo kisi bhi static host (Vercel, Netlify, GitHub Pages) par deploy ho sakti hai.
