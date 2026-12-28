SYSTEM v7.4 — NATURAL VOICE PIPELINE

Built from the archived v7.2 package to restore responsive, pipelined Kokoro playback.

Changes:
- Removed the spoken "On it." acknowledgement and its warm-up generation.
- Gemini requests now begin immediately; ATLAS speaks only the actual answer.
- Restored generation of the next audio segment while the current segment plays.
- Replaced 55-character micro-chunks with sentence-aware phrase segments of up to about 135 characters.
- Restored the original Kokoro speed setting of 1.18.
- Retained the safer playback-listener setup from v7.3.
- Updated the service-worker cache name so browsers fetch the new files.

Validation: inline JavaScript syntax and worker JavaScript syntax checked; ZIP integrity checked. Real iPhone playback latency and audio continuity still require device testing.
