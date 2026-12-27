SYSTEM — PERSONAL HUNTER PROGRESSION SYSTEM v1.4.0

FILES
- index.html: application
- manifest.webmanifest: install metadata
- sw.js: offline app-shell cache and notification click handling
- icons/: app icons

DEPLOY FREE WITH GITHUB PAGES
1. Create a GitHub repository (Public is simplest for free Pages).
2. Upload every file and folder in this package to the repository root.
3. In GitHub: Settings -> Pages -> Deploy from a branch -> main -> / (root) -> Save.
4. Wait for the Pages URL, then open it in Safari on your iPhone.
5. In Safari tap Share -> Add to Home Screen -> Add.
6. Open the installed SYSTEM app once. In Settings enable notifications and reminders.
7. Export a JSON backup regularly from SYSTEM & Settings.

IMPORTANT LIMITATIONS
- SYSTEM stores progress locally in this browser/device. It does not automatically sync across devices.
- Browser reminders are checked while the app is open/active. iOS does not guarantee local scheduled web notifications while the app is fully closed. Reliable closed-app delivery requires a push service/server.
- The UI uses Tailwind CDN and Google Fonts when online. The service worker caches those assets after it controls the page (normally after the first reload following installation); first-time offline use is not guaranteed.
- Directly opening index.html as a file will work as a basic preview but will not enable service workers, PWA installation or offline caching.
- Keep a JSON export before clearing browser data, reinstalling, or switching devices.
