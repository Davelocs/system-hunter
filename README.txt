SYSTEM — PERSONAL HUNTER PROGRESSION SYSTEM v2.0.0 · ATLAS EDITION

WHAT'S NEW
- ATLAS: browser-native voice Commander with spoken daily briefing and nightly review.
- Voice reports current rank, XP, streak, active/incomplete tasks, missed tasks, daily mission completion and weakest/strongest attributes.
- “Hey Atlas” wake phrase on browsers that support Web Speech Recognition, with an on-screen briefing fallback.
- Custom ATLAS Sigil app icon (iPhone and PWA icons).
- Existing local progression, quests, achievements, boss battles and JSON backup/import are preserved.

DEPLOY FREE WITH GITHUB PAGES
1. Extract this ZIP.
2. Upload the CONTENTS of this folder to the root of your GitHub repository (index.html must be at the root).
3. GitHub repository Settings -> Pages -> Deploy from a branch -> main -> /(root) -> Save.
4. Open the published HTTPS URL in Safari on iPhone. Share -> Add to Home Screen.
5. Open SYSTEM and use Hear briefing or tap Hey Atlas to request microphone permission.

ATLAS VOICE LIMITATIONS
- Speech uses the device/browser's built-in speech synthesis; it costs nothing and needs no API key.
- The app prefers an English (United Kingdom) voice and tries likely male voice names, but available voices depend on the device. Pitch and rate are adjusted for a lower, measured delivery; browser APIs do not guarantee a specific gender or exact accent.
- Wake-word activation requires Web Speech Recognition support and microphone permission. It is not supported reliably by every browser, especially iOS Safari. Use the Hear briefing button if unavailable.
- ATLAS only listens after you tap to activate wake-word mode. It cannot listen in the background, with the app closed, or reliably while the screen/app is inactive.
- Wake-word mode is not automatically restarted after a page reload; activate it again intentionally.
- Voice recognition may send audio to the browser's speech recognition service depending on browser implementation.

DATA & PRIVACY
- Progress remains stored locally in this browser/device. It does not sync across devices.
- Export a JSON backup regularly from SYSTEM & Settings.
- Do not clear browser data unless you have a backup.

PWA / OFFLINE
- The service worker caches the app shell and icons after the first successful online load.
- Tailwind CSS and Google Fonts are external dependencies; the first load requires internet.
- iPhone background reminders are not guaranteed after the app is closed.
