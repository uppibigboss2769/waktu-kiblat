/* Versi web percuma tidak lagi diedarkan. Peranti yang sudah menyimpannya masih boleh membukanya; laman lain tidak disentuh. */
self.addEventListener('install',()=>self.skipWaiting());
const cari=async()=>{for(const k of(await caches.keys()).reverse())if(k.startsWith('wk-')){const c=await caches.open(k);if(await c.match('index.html')&&await c.match('_h'))return c}return null};
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const w of await self.clients.matchAll({type:'window'}))if(/\/(plus|pelita|iphone)(\/|$)/.test(new URL(w.url).pathname))w.navigate(w.url).catch(()=>{});if(!await cari())await self.registration.unregister()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),p=u.pathname.slice(new URL(self.registration.scope).pathname.length);if(u.origin!==location.origin||e.request.method!=='GET'||/^(plus|pelita|iphone)(\/|$)|\.apk$|^versi(-plus)?\.json$/.test(p))return;
 if(p==='waktu.ics'){e.respondWith(caches.open('kal').then(c=>c.match('waktu.ics')).then(r=>r||new Response('',{status:404})));return}
 e.respondWith((async()=>{const c=await cari();return(c&&(e.request.mode==='navigate'?await c.match('index.html'):await c.match(e.request,{ignoreSearch:true,ignoreVary:true})))||fetch(e.request)})())});
