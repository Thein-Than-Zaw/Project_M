if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {
    // The online app remains usable when service workers are disabled.
  });
}

const pages = ['/home.html', '/chat.html', '/memories.html', '/space.html'];
function readSetting(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function saveSetting(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ }
}
function markNavigation(path) {
  try { sessionStorage.setItem('weather-navigation', JSON.stringify([path, Date.now()])); } catch {}
}
window.openWeatherDestination = (fallback, restore = true) => {
  let path = fallback;
  if (restore && fallback === '/home.html') {
    const saved = readSetting('weather-last-page', '');
    if (pages.includes(saved.split('#')[0])) path = saved;
  }
  markNavigation(path.split('#')[0]);
  location.replace(path);
};

const cities = [
  ['Yangon',16.84,96.17,'Asia/Yangon'], ['Mandalay',21.98,96.08,'Asia/Yangon'],
  ['Naypyidaw',19.76,96.08,'Asia/Yangon'], ['Taunggyi',20.79,97.04,'Asia/Yangon'],
  ['Bangkok',13.76,100.50,'Asia/Bangkok'], ['Chiang Mai',18.79,98.99,'Asia/Bangkok'],
  ['Singapore',1.35,103.82,'Asia/Singapore'], ['Kuala Lumpur',3.14,101.69,'Asia/Kuala_Lumpur'],
  ['Tokyo',35.68,139.69,'Asia/Tokyo'], ['Seoul',37.57,126.98,'Asia/Seoul'],
  ['Taipei',25.03,121.57,'Asia/Taipei'], ['Sydney',-33.87,151.21,'Australia/Sydney'],
  ['London',51.51,-0.13,'Europe/London'], ['New York',40.71,-74.01,'America/New_York'],
  ['Los Angeles',34.05,-118.24,'America/Los_Angeles']
];
function condition(code) {
  if (!Number.isFinite(code)) return '';
  if (code < 4) return ['Clear sky','Mainly clear','Partly cloudy','Overcast'][code];
  if (code >= 95) return 'Thunderstorms';
  if (code >= 85) return 'Snow showers';
  if (code >= 80) return 'Rain showers';
  if (code >= 71) return 'Snow';
  if (code >= 61) return 'Rain';
  return code >= 51 ? 'Drizzle' : 'Fog';
}
function mountWeather(board) {
  board.innerHTML = '<div class="forecast-pair"></div><a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Weather by Open-Meteo</a>';
  const pair = board.firstElementChild;
  for (const slot of [0,1]) {
    const card = document.createElement('section');
    card.className = 'forecast-city';
    card.innerHTML = '<select></select><time></time><strong>—</strong><p></p><small></small>';
    pair.append(card);
    const [select,time,temp,sky,rain] = card.children;
    select.setAttribute('aria-label', 'Saved city ' + (slot + 1));
    for (const [name] of cities) select.add(new Option(name,name));
    const key = 'weather-city-' + slot;
    select.value = readSetting(key, slot ? 'Bangkok' : 'Yangon');
    if (select.selectedIndex < 0) select.selectedIndex = slot ? 4 : 0;
    let formatter, seq = 0;
    function tick() { time.textContent = formatter.format(new Date()); }
    async function refresh() {
      const id = ++seq;
      const [,lat,lon,zone] = cities[select.selectedIndex];
      formatter = new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit'});
      tick();
      temp.textContent = '—'; sky.textContent = 'Updating…'; rain.textContent = '';
      try {
        const params = new URLSearchParams({latitude:lat, longitude:lon,current:'temperature_2m,weather_code',hourly:'precipitation_probability',forecast_hours:6});
        const res = await fetch('https://api.open-meteo.com/v1/forecast?' + params,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});
        if (!res.ok) throw new Error();
        const {current,hourly} = await res.json();
        if (id !== seq) return;
        if (!Number.isFinite(current?.temperature_2m)) throw new Error();
        temp.textContent = Math.round(current.temperature_2m) + '°C';
        sky.textContent = condition(current.weather_code);
        const values = hourly?.precipitation_probability?.filter(Number.isFinite) || [];
        if (values.length) rain.textContent = 'Rain · next 6h up to ' + Math.max(...values) + '%';
      } catch { if (id === seq) sky.textContent = 'Forecast unavailable'; }
    }
    select.onchange = () => { saveSetting(key,select.value); refresh(); };
    refresh();
    setInterval(tick,10000);
    setInterval(refresh,900000);
  }
}

if (pages.includes(location.pathname)) {
  const cover = document.createElement('dialog');
  cover.className = 'weather-cover';
  cover.setAttribute('aria-label','Weather');
  cover.innerHTML = '<div class="weather-scene"><section class="forecast-board" aria-label="Saved cities"></section><div class="weather-trail"><button aria-label="Move bird right">🐦</button><button aria-label="Move bird left">🐤</button></div></div>';
  document.body.append(cover);
  let mounted = false, active = null, revision = 0;
  const trail = cover.querySelector('.weather-trail');
  const birds = [...trail.children];
  function resetBirds() {
    active = null;
    birds.forEach(b => b.style.removeProperty('transform'));
  }
  function conceal() {
    revision++;
    resetBirds();
    if (!cover.open) cover.showModal();
    if (!mounted) { mountWeather(cover.querySelector('.forecast-board')); mounted = true; }
  }
  async function resume() {
    const attempt = ++revision;
    resetBirds();
    try {
      const res = await fetch('/api/me',{cache:'no-store',signal:AbortSignal.timeout(5000)});
      if (attempt !== revision || document.hidden) return;
      if (res.status === 401 || res.status === 403) { location.replace('/?expired=1'); return; }
      if (!res.ok) return;
      cover.close();
    } catch { /* Allow another gesture when connectivity returns. */ }
  }
  for (const [i,bird] of birds.entries()) {
    const sign = i ? -1 : 1;
    function move(distance) {
      const limit = trail.clientWidth - birds[0].offsetWidth - birds[1].offsetWidth;
      const travel = Math.max(0,Math.min(limit,distance));
      bird.style.transform = 'translateX(' + sign * travel + 'px)';
      if (limit > 0 && travel >= limit) resume();
    }
    bird.onpointerdown = e => {
      if (active || !e.isPrimary || e.button !== 0) return;
      resetBirds(); active = {id:e.pointerId,x:e.clientX};
      bird.setPointerCapture(e.pointerId);
    };
    bird.onpointermove = e => { if (active?.id === e.pointerId) move(sign*(e.clientX-active.x)); };
    bird.onlostpointercapture = () => { if (active) resetBirds(); };
    bird.onkeydown = e => {
      if (e.key !== (i ? 'ArrowLeft' : 'ArrowRight')) return;
      e.preventDefault();
      const pos = new DOMMatrix(getComputedStyle(bird).transform === 'none' ? undefined : getComputedStyle(bird).transform);
      move(Math.abs(pos.m41)+12);
    };
  }
  cover.oncancel = e => e.preventDefault();
  document.addEventListener('visibilitychange',()=> { if(document.hidden) conceal(); });
  window.addEventListener('pagehide',conceal);
  window.addEventListener('pageshow',e=> { if(e.persisted) conceal(); });
  let internal = false;
  try {
    const [path,stamp] = JSON.parse(sessionStorage.getItem('weather-navigation') || '[]');
    sessionStorage.removeItem('weather-navigation');
    internal = path === location.pathname && Date.now()-stamp < 20000;
  } catch {}
  if (!internal || document.hidden) conceal();
  document.body.classList.remove('weather-pending');
  const remember = () => saveSetting('weather-last-page',location.pathname + location.hash);
  remember();
  window.addEventListener('hashchange',remember);
  document.addEventListener('click',e=>{
    const link = e.target.closest?.('a[href]');
    if (!link || cover.open || link.target || e.metaKey || e.ctrlKey) return;
    const url = new URL(link.href);
    if (url.origin === location.origin && url.pathname !== location.pathname && pages.includes(url.pathname)) markNavigation(url.pathname);
  });
} else {
  const board = document.querySelector('.forecast-board');
  if (board) mountWeather(board);
}
