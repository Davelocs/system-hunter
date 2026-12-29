SYSTEM v7.5 — STREAMING ATLAS + SIRI SHORTCUT BRIDGE

Changes from v7.4:
- Gemini now uses streamGenerateContent and relays server-sent events through the Cloudflare Worker.
- ATLAS starts Kokoro synthesis when the first complete phrase arrives, while Gemini continues generating the rest.
- Phrase audio is queued and played in order.
- Gemini instructions explicitly prohibit filler acknowledgements such as “On it” and “Got it”.
- Local SYSTEM commands remain local and do not call Gemini. “Check my daily quests” is recognized as a daily-quest query.
- Added a URL command bridge for iPhone Shortcuts. Open SYSTEM with one of these query values:
    ?atlasCommand=daily-quests
    ?atlasCommand=rank
    ?atlasCommand=xp
    ?atlasCommand=streak
    ?atlasCommand=status
- Updated service-worker cache name to force the v7.5 assets to refresh.

Important setup notes:
- The included Cloudflare Worker must be redeployed from cloudflare-worker/worker.js. Keep the existing GEMINI_API_KEY secret and ALLOWED_ORIGIN setting.
- If GEMINI_MODEL is set in Cloudflare, it continues to use that model; otherwise the worker defaults to gemini-3.8-flash.
- Siri Shortcuts support is a URL-launch bridge, not native App Intents. iPhone behavior must be tested with the installed PWA and the user's exact GitHub Pages URL.
- First phrase latency still depends on Gemini network/generation time and local Kokoro model readiness.
- Real iPhone audio continuity and Siri launch behavior have not been device-tested.
