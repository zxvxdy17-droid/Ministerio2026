self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('ministerio-2026').then(cache => {
      return cache.addAll(['index.html']);
    })
  );
});
