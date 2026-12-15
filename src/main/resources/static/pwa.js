if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {
    // The online app remains usable when service workers are disabled.
  });
}
