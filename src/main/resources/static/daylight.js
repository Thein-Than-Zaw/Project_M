(() => {
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Yangon', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  const choices = ['auto', 'morning', 'afternoon', 'evening', 'night'];
  const key = 'theme-preview';
  let selection = 'auto';
  try {
    const saved = sessionStorage.getItem(key);
    if (choices.includes(saved)) selection = saved;
  } catch { /* Local file previews can disable storage. */ }
  let timer;
  function update() {
    const now = new Date();
    const [hour, minute] = clock.format(now).split(':').map(Number);
    const phase = hour < 5 ? 'night' : hour < 11 ? 'morning' :
      hour < 16 ? 'afternoon' : hour < 19 ? 'evening' : 'night';
    const active = selection === 'auto' ? phase : selection;
    const dusk = selection === 'auto' ? ((hour - 16) * 60 + minute) / 180 : .56;
    const stars = active === 'night' ? 1 : active === 'evening' ? dusk : 0;
    document.documentElement.style.setProperty('--sky-stars', stars);
    document.documentElement.dataset.daylight = active;
    clearTimeout(timer);
    timer = setTimeout(update, 60000 - now.getTime() % 60000);
  }
  update();
  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.createElement('select');
    picker.className = 'theme-picker';
    picker.setAttribute('aria-label', 'Theme preview');
    for (const choice of choices) {
      const label = choice === 'auto' ? 'Auto' : choice[0].toUpperCase() + choice.slice(1);
      picker.add(new Option(label, choice));
    }
    picker.value = selection;
    picker.addEventListener('change', () => {
      selection = picker.value;
      try { sessionStorage.setItem(key, selection); } catch { /* In-memory selection still works. */ }
      update();
    });
    const host = document.querySelector('.sky, .pair-header, .world-header, .memory-heading, .conversation-header');
    host?.append(picker);
  });
  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) update();
  });
})();
