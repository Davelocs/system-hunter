SYSTEM — ATLAS PERSONAL OS v4.0

WHAT'S NEW
- ATLAS hands-free wake phrase: “Hey Atlas”. Enable it once while SYSTEM is open, then speak without tapping the microphone for each turn.
- ATLAS addresses the profile as David. Existing default “Hunter” profile names migrate to David; a custom profile name is preserved.
- “Cancel”, “Stop”, “Quiet” and “Stop Atlas” interrupt speech.
- Rank-scaled task durations: physical conditioning gradually rises from 20 minutes at E Rank to 60 minutes at A Rank, then scales further at higher ranks. Lower daily capacity reduces durations; high capacity increases them modestly.
- Service worker push-event and notification-click handling are included.

IMPORTANT iPHONE LIMITATIONS
- Hands-free microphone listening only works while SYSTEM is open and active. iOS may suspend it when the app is backgrounded, the phone is locked, or Safari is closed.
- Browser speech recognition support varies and may use an online recognition service. This is not an always-on native wake-word engine.
- The service worker can display incoming Web Push events and open SYSTEM when tapped. Actual closed-app scheduled delivery is NOT activated yet: a push provider, app ID/subscription setup and scheduled sender/backend still need to be connected. GitHub Pages cannot send scheduled pushes by itself. Do not assume closed-app scheduled pushes work until that external setup is completed and tested.
- The existing in-app reminder checker only runs while SYSTEM is active.

UPDATE
1. Export/backup your current SYSTEM data before replacing files.
2. Extract this ZIP.
3. Upload the CONTENTS of the SYSTEM_ATLAS_v4.0 folder to the ROOT of your existing GitHub repository, replacing old files.
4. Commit changes and wait for GitHub Pages to deploy.
5. On iPhone, open SYSTEM in Safari, refresh, and relaunch the Home Screen app. If the old interface remains, close the app fully and reopen it.
6. Open the ATLAS section and tap ENABLE HANDS-FREE once; allow microphone access. Keep SYSTEM open and the screen awake for wake-word mode.

DATA
The existing localStorage key and primary data structure are preserved. Export a backup before updating anyway.
