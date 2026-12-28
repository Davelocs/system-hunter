// SYSTEM ATLAS v7.3 — SMOOTH REPLY — one complete response per audio render; Kokoro runs off the UI thread.
let tts = null;
let loadingPromise = null;
let busy = Promise.resolve();
self.onmessage = (event) => {
  const data = event.data || {};
  if (data.type === 'load') {
    if (tts) { self.postMessage({ type: 'ready' }); return; }
    if (loadingPromise) return;
    loadingPromise = (async () => {
      try {
        const mod = await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js');
        const env = mod.env || mod.default?.env;
        if (env) { env.useBrowserCache = true; env.useWasmCache = true; }
        const KokoroTTS = mod.KokoroTTS || mod.default?.KokoroTTS;
        if (!KokoroTTS) throw new Error('Kokoro browser runtime did not load in the worker.');
        tts = await KokoroTTS.from_pretrained(data.model || 'onnx-community/Kokoro-82M-v1.0-ONNX', {
          dtype: 'q8', device: 'wasm',
          progress_callback: (progress) => self.postMessage({ type: 'progress', progress })
        });
        self.postMessage({ type: 'ready', voices: tts.voices });
      } catch (error) {
        loadingPromise = null;
        self.postMessage({ type: 'load-error', message: error?.message || String(error) });
      }
    })();
    return;
  }
  if (data.type === 'speak') {
    busy = busy.then(async () => {
      if (!tts) throw new Error('Neural model is not loaded.');
      const speechText = String(data.text || '').trim();
      if (!speechText) return;
      const generated = await tts.generate(speechText, {
        voice: data.voice || 'am_michael', speed: Number(data.speed) || 1.18
      });
      const blob = generated?.toBlob?.();
      if (!blob || !blob.size) throw new Error('Kokoro returned empty audio.');
      self.postMessage({ type: 'audio', requestId: data.requestId, blob });
    }).catch(error => {
      self.postMessage({ type: 'error', requestId: data.requestId, message: error?.message || String(error) });
    });
  }
};
