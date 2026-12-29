/* Keeps a copy of the app on the device, so it also works without internet. */
const CACHE='kanttekening-1';
const APP=['app.js', 'art.js', 'check.js', 'clips.js', 'discover.js', 'exam.js', 'games.js', 'grammar.js', 'index.html', 'knm.js', 'law.js', 'manifest.webmanifest', 'models.js', 'play.js', 'start.js', 'street.js', 'style.css', 'tools.js', 'words.js', 'icon.png'];
const SOUND=['l1.mp3', 'l10.mp3', 'l2.mp3', 'l3.mp3', 'l4.mp3', 'l5.mp3', 'l6.mp3', 'l7.mp3', 'l8.mp3', 'l9.mp3', 'words-b2.mp3', 'words-build.mp3', 'words-dag.mp3', 'words-examen.mp3', 'words-hear.mp3', 'words-law.mp3', 'words-mening.mp3', 'words-overheid.mp3', 'words-sc_arts.mp3', 'words-sc_buur.mp3', 'words-sc_gesprek.mp3', 'words-sc_lek.mp3', 'words-sc_loket.mp3', 'words-sc_lunch.mp3', 'words-sc_pakje.mp3', 'words-sc_trein.mp3', 'words-signaal.mp3', 'words-uit.mp3', 'words-werk.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./',...APP])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kanttekening-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>{caches.open(CACHE).then(async c=>{for(const f of SOUND)if(!await c.match(f))await c.add(f).catch(()=>{})})}))});
const keep=async(q,r)=>{if(r.ok||r.type==='opaque'){const c=await caches.open(CACHE);await c.put(q,r.clone())}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const font=/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  /* sound and fonts: the saved copy first. The rest: the newest version first, the saved copy when offline. */
  if(font||u.pathname.endsWith('.mp3'))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>keep(q,x))));
  else e.respondWith(fetch(q,{cache:'no-cache'}).then(x=>keep(q,x)).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
