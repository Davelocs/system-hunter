const CACHE_NAME = 'system-atlas-v4-0-0';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => (key.startsWith('system-hunter-') || key.startsWith('system-atlas-')) && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => {
      if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(req, copy)); }
      return response;
    }).catch(() => caches.match('./index.html'))));
  } else if (['https://cdn.tailwindcss.com', 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'].includes(url.origin)) {
    event.respondWith(caches.match(req).then(cached => {
      const fresh = fetch(req).then(response => { if (response && response.ok) caches.open(CACHE_NAME).then(cache => cache.put(req, response.clone())); return response; }).catch(() => cached);
      return cached || fresh;
    }));
  }
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = event.notification.data && event.notification.data.url ? event.notification.data.url : './';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const client of list) {
      if ('focus' in client) {
        if ('navigate' in client) return client.navigate(target).then(() => client.focus());
        return client.focus();
      }
    }
    return clients.openWindow(target);
  }));
});

self.addEventListener('push', event => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; }
  catch (_) { payload = { body: event.data ? event.data.text() : 'Your SYSTEM reminder is ready.' }; }
  const title = payload.title || 'ATLAS · SYSTEM';
  const options = {
    body: payload.body || 'David, your next objective is waiting.',
    icon: payload.icon || './icons/icon-192.png',
    badge: payload.badge || './icons/icon-192.png',
    tag: payload.tag || 'system-atlas-push',
    renotify: !!payload.renotify,
    data: { url: payload.url || './', ...(payload.data || {}) },
    actions: payload.actions || []
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
