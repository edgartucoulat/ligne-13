/* Jeu disponible hors connexion. Change le numéro à chaque nouvelle version. */
const CACHE='ligne13-2';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./toon/b0.webp','./toon/b1.webp','./toon/b10.webp','./toon/b11.webp','./toon/b2.webp','./toon/b3.webp','./toon/b4.webp','./toon/b5.webp','./toon/b6.webp','./toon/b7.webp','./toon/b8.webp','./toon/b9.webp','./toon/btn0.webp','./toon/btn1.webp','./toon/gold.webp','./toon/p00.webp','./toon/p01.webp','./toon/p02.webp','./toon/p03.webp','./toon/p04.webp','./toon/p05.webp','./toon/p06.webp','./toon/p07.webp','./toon/p08.webp','./toon/p09.webp','./toon/p10.webp','./toon/p11.webp','./toon/p12.webp','./toon/p13.webp','./toon/p14.webp','./toon/p15.webp','./toon/p16.webp','./toon/p17.webp','./toon/p18.webp','./toon/p19.webp','./toon/p20.webp','./toon/p21.webp','./toon/p22.webp','./toon/p23.webp','./toon/p24.webp','./toon/p25.webp','./toon/p26.webp','./toon/p27.webp','./toon/p28.webp','./toon/p29.webp','./toon/p30.webp','./toon/p31.webp','./toon/p32.webp','./toon/p33.webp','./toon/p34.webp','./toon/p35.webp','./toon/p36.webp','./toon/p37.webp','./toon/p38.webp','./toon/p39.webp','./toon/pig.webp','./toon/t00.webp','./toon/t01.webp','./toon/t02.webp','./toon/t03.webp','./toon/t04.webp','./toon/t05.webp','./toon/t06.webp','./toon/t07.webp','./toon/t08.webp','./toon/t09.webp','./toon/t10.webp','./toon/t11.webp','./toon/t12.webp','./toon/t13.webp','./toon/t14.webp','./toon/t15.webp','./toon/t16.webp','./toon/t17.webp','./toon/t18.webp','./toon/t19.webp','./toon/t20.webp','./toon/t21.webp','./toon/t22.webp','./toon/t23.webp','./toon/t24.webp','./toon/t25.webp','./toon/t26.webp','./toon/t27.webp','./toon/t28.webp','./toon/t29.webp','./toon/t30.webp','./toon/t31.webp','./toon/t32.webp','./toon/t33.webp','./toon/t34.webp','./toon/t35.webp','./toon/t36.webp','./toon/t37.webp','./toon/t38.webp','./toon/t39.webp','./toon/texte.woff2','./toon/titre.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ligne13-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const old=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(old){net.catch(()=>{});return old}
    return net.catch(()=>c.match('./index.html'));
  }));
});
