// Private pages and media always come from the authenticated server.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin ||
      !['/', '/index.html', '/home.html', '/space.html', '/chat.html', '/memories.html'].includes(url.pathname)) return;

  event.respondWith(fetch(request).catch(() => new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Weather · Offline</title><style>
    :root{color-scheme:dark}body{margin:0;background:#182938;color:#fff4e2;font:17px/1.6 system-ui;min-height:100svh;display:grid;place-items:center}
    main{max-width:25rem;padding:2rem}h1{font:2rem Georgia,serif}a{display:inline-block;padding:.6rem 1rem;border-radius:2rem;background:#ffe0af;color:#253544;text-decoration:none}
    </style><main><h1>You’re offline</h1><p>Reconnect to refresh the forecast.</p><a href="">Try again</a></main></html>`,
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  )));
});

self.addEventListener('push', event => {
  event.waitUntil(self.registration.showNotification('Weather', {
    body: 'New update', icon: '/weather-icon-192.png', tag: 'weather-update'
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});
