/* Preview only: unregister any previously registered preview service worker.
   Leave shared-origin caches alone so the live bio site is unaffected. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(self.registration.unregister());
});
