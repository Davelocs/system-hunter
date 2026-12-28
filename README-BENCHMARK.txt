SYSTEM v7.3 SMOOTH VOICE UPGRADE
Built from the archived SYSTEM v7.2 GEMINI ATLAS PWA.

Changes:
- Removed the 55-character speech segmentation. Each ATLAS reply is now synthesized as one complete audio file, eliminating handoff gaps between generated chunks.
- Increased Kokoro playback generation speed from 1.18 to 1.22 for a modestly quicker delivery.
- Fixed a short-clip playback event race by registering audio completion handlers before starting playback.
- Updated the service-worker cache name so browsers fetch the new voice files.
- Gemini connection, API endpoint, stored key setup, wake-word logic, quests, XP, and app data were not intentionally changed.

Important test notes:
- JavaScript syntax and ZIP integrity are checked during packaging.
- Actual Kokoro synthesis speed and smoothness must still be tested on the target iPhone; the complete-reply approach trades chunk transitions for waiting until the full reply audio has been generated.
- The app remains free to run with the existing Gemini free-tier connection, subject to Google's current usage limits.
