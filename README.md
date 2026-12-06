# Bodyssey — six systems of the body

A mobile-first web app for learning the human body: place each organ on the body, match
organs to their functions, and work through clinical cases where a symptom points to the
organ responsible.

Built for Yahia's Bio 2 Zoology project.

## What is in it

- **Six systems**, one per course topic:
  1. Digestive System + Nutrition (12 organs)
  2. Nervous System (35 organs, 5 rounds)
  3. Circulatory System (24 organs, 2 rounds)
  4. Respiratory System (12 organs, 2 rounds)
  5. Excretory System (14 organs, 2 rounds)
  6. Reproduction and Development (17 organs, 3 rounds)
- **Three stages per system**, so a topic goes from naming to reasoning:
  1. *Place the organs* — drag each organ onto its spot on the body.
  2. *Match the function* — a function is described, you pick the organ that does it.
  3. *The clinical case* — a short patient presentation, you pick the organ responsible.
  Stages unlock in order; the stage bar at the top shows where you are and lets you jump
  back to a stage you have already reached.
- **Study mode**: open any system and tap any organ to read its function. No play needed.
- **Challenge mode**: a 100-second timer and hints. A hint highlights the right spot and
  costs 5 points.
- Every organ carries a short explanation. It appears when the organ is dropped in the
  wrong place (the teaching moment) and briefly when it is placed correctly.
- Scoring: +10 for a correct placement, -3 for a wrong one, 3 stars if you finish with at
  most one miss. Best score per system is saved on the device.
- 36 clinical cases in the case bank, at least one per system. Content for digestive, nervous, circulatory and respiratory follows the lecture decks; excretory and reproduction use standard reference material.
- Installable (PWA) and works offline after the first load. English UI.

## Run it

Any static file server works; the service worker needs `http://` or `https://`:

```bash
cd human-body-game
python3 -m http.server 8000
# open http://localhost:8000
```

On a phone: open the link, then "Add to Home Screen" (iOS Safari) or "Install app"
(Chrome). After that it opens fullscreen and works with no connection.

## Files

```
index.html            markup for the screens (home, play, study, clinical cases) + modals
styles.css            all styling, mobile-first, one breakpoint for short screens
levels.js             level data + organ icons + clinical cases  <- edit this to add content
app.js                game logic: drag and drop, three stages, study mode, challenge
                      timer and hints, scoring, cases, routing, PWA install
manifest.webmanifest  PWA manifest
sw.js                 service worker, cache-first offline shell
icons/                app icons (svg source + png sizes)
```

## Adding a level

Copy a block in `SYSTEMS` inside `levels.js` and give it a unique `id`, a `name`,
two brand colours, and an `organs` array. Each organ needs:

| field | meaning |
| --- | --- |
| `id` | unique key, also used by clinical cases |
| `name` | label shown on the chip and in the recap |
| `icon` | key in the `ICONS` map at the top of `levels.js` |
| `x`, `y` | position on the body, in percent of the stage (the silhouette is a 200x400 viewBox) |
| `fn` | one or two sentences on what the organ does |
| `tint` | optional icon colour, otherwise the system colour |

Keep slot centres at least 13.5% apart horizontally or 6.75% vertically, or the dashed
circles touch.

## Adding a clinical case

Add an object to `CLINICAL_CASES`:

```js
{ id: 'c13', organ: 'stomach',
  options: ['stomach', 'heart', 'alveoli', 'kidneys'],
  prompt: 'What the patient presents with.',
  answer: 'Why that organ is responsible.' }
```

`organ` and every id in `options` must exist in some system. Options are shuffled at
play. A case is filed under the system that owns its `organ`, so stage 3 of a system uses
every case whose answer belongs to it; stage 2 builds its function-matching questions
from that system's organs.

## Notes

- Drag works with mouse and touch (pointer events); tapping an organ and then a spot works too.
- Progress and best scores live in `localStorage` on the device; nothing is sent anywhere.
- The body silhouette is drawn inline in `index.html` (the hero on the home screen has a
  flat-colour copy).
- Class mode needs no server: a player taps **My results code** on the home screen and copies a
  short code (their name plus best score per system), sends it to the teacher, and the teacher
  pastes the codes into **Class mode** to get one table of the whole class, with a CSV export.
