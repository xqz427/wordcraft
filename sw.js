/* WordCraft – Offline-Speicher. Lädt die App bei Netz frisch, sonst aus dem Speicher. */
const CACHE='wordcraft-0.4.5-2026-12-24-1816';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','a/hub_blur.webp','a/hub_pc.webp','a/hub_phone.webp','a/ic_book.webp','a/ic_chest.webp','a/ic_coin.webp','a/ic_flame.webp','a/ic_gem.webp','a/ic_hourglass.webp','a/ic_lock.webp','a/ic_scroll.webp','a/ic_shield.webp','a/icon_A.webp','a/it_amethyst.webp','a/it_apfel.webp','a/it_brot.webp','a/it_buch.webp','a/it_diamant.webp','a/it_eisen.webp','a/it_faden.webp','a/it_feder.webp','a/it_gluecktrank.webp','a/it_goldb.webp','a/it_knochen.webp','a/it_kohle.webp','a/it_kompass.webp','a/it_krone.webp','a/it_kuchen.webp','a/it_pergament.webp','a/it_rubin.webp','a/it_smaragd.webp','a/it_sternsplitter.webp','a/it_stock.webp','a/it_tinte.webp','a/it_totem.webp','a/it_xptrank.webp','a/lib_blur.webp','a/lib_pc.webp','a/lib_phone.webp','a/logo_A.webp','a/mob_F0.webp','a/mob_F1.webp','a/mob_F2.webp','a/mob_F3.webp','a/mob_F4.webp','a/mob_F5.webp','a/mob_F6.webp','a/mob_F7.webp','a/mob_F8.webp','a/mob_F9.webp','a/mob_P1.webp','a/mob_P2.webp','a/mob_P3.webp','a/mob_P4.webp','a/mob_Q1.webp','a/mob_Q2.webp','a/mob_Q3.webp','a/mob_Q4.webp','a/mob_R1.webp','a/mob_R2.webp','a/mob_R3.webp','a/mob_R4.webp','a/mob_R5.webp','a/mob_SP.webp','a/world_berge.webp','a/world_canyon.webp','a/world_dschungel.webp','a/world_glut.webp','a/world_himmel.webp','a/world_kueste.webp','a/world_pilz.webp','a/world_wald.webp','a/world_wiese.webp','a/world_wueste.webp'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;          // Sync (Google) nie zwischenspeichern
  if(u.pathname.endsWith('version.json')) return;                             // Versionsprüfung immer frisch aus dem Netz
  if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
    e.respondWith(fetch(u.origin+u.pathname,{cache:'no-store',credentials:'same-origin'}).then(r=>{ const c=r.clone(); caches.open(CACHE).then(x=>x.put('index.html',c)); return r; })
      .catch(()=>caches.match('index.html').then(r=>r||caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
