(() => {
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Yangon', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  let timer;
  function update() {
    const now = new Date();
    const [hour, minute] = clock.format(now).split(':').map(Number);
    const phase = hour < 5 ? 'night' : hour < 11 ? 'morning' :
      hour < 16 ? 'afternoon' : hour < 19 ? 'evening' : 'night';
    const dusk = ((hour - 16) * 60 + minute) / 180;
    const stars = phase === 'night' ? 1 : phase === 'evening' ? dusk : 0;
    document.documentElement.style.setProperty('--sky-stars', stars);
    document.documentElement.dataset.daylight = phase;
    clearTimeout(timer);
    timer = setTimeout(update, 60000 - now.getTime() % 60000);
  }
  update();
  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) update();
  });
})();
