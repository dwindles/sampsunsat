// The website version (GitHub Pages) has no SampsunSat server behind it. This stands in for the few server
// calls the page makes: the lineup comes from lineup.json (tools/make-site.js), tape schedules are worked
// out here, and streams play straight from their own hosts. Only on the site; the app never loads it.
(() => {
  const root = new URL('.', document.currentScript.src).href;
  const data = fetchJson('lineup.json');
  function fetchJson(f) { return window.fetch(root + f, { cache: 'no-cache' }).then(r => r.json()); }
  const realFetch = window.fetch.bind(window);
  const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  const urls = new Map();
  data.then(d => d.channels.forEach(c => { if (c.url) urls.set(c.id, c.url); }));

  // the same clock as tapesBetween in server.js, so the site and the app show the same moment
  function between(d, id, from, to) {
    const c = d.tapes.channels.find(c => c.id === id), out = [];
    if (!c) return out;
    const loop = c.tapes.reduce((a, t) => a + t.len * 1000, 0);
    let s = from - (((from - d.tapes.epoch) % loop) + loop) % loop;
    for (let i = 0; s < to; i = (i + 1) % c.tapes.length) {
      const e = s + c.tapes[i].len * 1000;
      if (e > from) out.push({ tape: c.tapes[i], s, e });
      s = e;
    }
    return out;
  }
  const opened = Date.now();
  async function local(path) {
    const d = await data, now = Date.now();
    if (path === '/api/lineup') return reply({ updated: Math.floor((now - opened) / 3600000), groups: d.groups, channels: d.channels.map(({ url, ...c }) => ({ ...c,
      progs: between(d, c.id, now - 30 * 60000, now + 9 * 3600000).map(({ tape, s, e }) => [s, e, tape.title, '', tape.year ? String(tape.year) : '',
        c.desc + ' From the VHS Vault at archive.org.', 'https://archive.org/services/img/' + encodeURIComponent(tape.id)]) })) });
    if (path === '/api/updated') return reply({ updated: Math.floor((now - opened) / 3600000) }); // a fresh schedule every hour
    if (path.startsWith('/tape/')) {
      const hit = between(d, decodeURIComponent(path.slice(6)), now, now + 4000).find(x => x.e - now > 3000);
      return hit ? reply({ url: `https://archive.org/download/${encodeURIComponent(hit.tape.id)}/${hit.tape.file.split('/').map(encodeURIComponent).join('/')}`,
        at: Math.max(0, (now - hit.s) / 1000), left: (hit.e - now) / 1000, year: hit.tape.year }) : reply({ error: 'no such tape channel' }, 404);
    }
    return reply({ error: 'that only works in the app', sources: [] }, 404);
  }
  window.fetch = (u, o) => (typeof u === 'string' && /^\/(api|tape)\//.test(u) ? local(u.split('?')[0]) : realFetch(u, o));
  const RealEvents = window.EventSource;
  window.EventSource = function (u, o) { return u.startsWith('/') ? {} : new RealEvents(u, o); };
  Object.assign(window.EventSource, { CONNECTING: 0, OPEN: 1, CLOSED: 2 });
  window.SAMPSUNSAT_WEB = { stream: id => urls.get(id) };
  document.documentElement.classList.add('web');
})();
