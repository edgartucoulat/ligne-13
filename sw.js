/* Jeu disponible hors connexion. Change le numéro à chaque nouvelle version. */
const CACHE='ligne13-6';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./toon/b0.webp','./toon/b1.webp','./toon/b10.webp','./toon/b11.webp','./toon/b2.webp','./toon/b3.webp','./toon/b4.webp','./toon/b5.webp','./toon/b6.webp','./toon/b7.webp','./toon/b8.webp','./toon/b9.webp','./toon/btn0_0.webp','./toon/btn0_1.webp','./toon/btn0_2.webp','./toon/btn0_3.webp','./toon/btn0_4.webp','./toon/btn0_5.webp','./toon/btn0_6.webp','./toon/btn0_7.webp','./toon/btn1_0.webp','./toon/btn1_1.webp','./toon/btn1_2.webp','./toon/btn1_3.webp','./toon/btn1_4.webp','./toon/btn1_5.webp','./toon/btn1_6.webp','./toon/btn1_7.webp','./toon/gold.webp','./toon/or.webp','./toon/p00.webp','./toon/p01.webp','./toon/p02.webp','./toon/p03.webp','./toon/p04.webp','./toon/p05.webp','./toon/p06.webp','./toon/p07.webp','./toon/p08.webp','./toon/p09.webp','./toon/p10.webp','./toon/p11.webp','./toon/p12.webp','./toon/p13.webp','./toon/p14.webp','./toon/p15.webp','./toon/p16.webp','./toon/p17.webp','./toon/p18.webp','./toon/p19.webp','./toon/p20.webp','./toon/p21.webp','./toon/p22.webp','./toon/p23.webp','./toon/p24.webp','./toon/p25.webp','./toon/p26.webp','./toon/p27.webp','./toon/p28.webp','./toon/p29.webp','./toon/p30.webp','./toon/p31.webp','./toon/p32.webp','./toon/p33.webp','./toon/p34.webp','./toon/p35.webp','./toon/p36.webp','./toon/p37.webp','./toon/p38.webp','./toon/p39.webp','./toon/pig.webp','./toon/t00.webp','./toon/t01.webp','./toon/t02.webp','./toon/t03.webp','./toon/t04.webp','./toon/t05.webp','./toon/t06.webp','./toon/t07.webp','./toon/t08.webp','./toon/t09.webp','./toon/t10.webp','./toon/t11.webp','./toon/t12.webp','./toon/t13.webp','./toon/t14.webp','./toon/t15.webp','./toon/t16.webp','./toon/t17.webp','./toon/t18.webp','./toon/t19.webp','./toon/t20.webp','./toon/t21.webp','./toon/t22.webp','./toon/t23.webp','./toon/t24.webp','./toon/t25.webp','./toon/t26.webp','./toon/t27.webp','./toon/t28.webp','./toon/t29.webp','./toon/t30.webp','./toon/t31.webp','./toon/t32.webp','./toon/t33.webp','./toon/t34.webp','./toon/t35.webp','./toon/t36.webp','./toon/t37.webp','./toon/t38.webp','./toon/t39.webp','./toon/texte.woff2','./toon/titre.woff2','./toon/u0.webp','./toon/u1.webp','./toon/u10.webp','./toon/u11.webp','./toon/u12.webp','./toon/u13.webp','./toon/u14.webp','./toon/u15.webp','./toon/u16.webp','./toon/u17.webp','./toon/u18.webp','./toon/u19.webp','./toon/u2.webp','./toon/u3.webp','./toon/u4.webp','./toon/u5.webp','./toon/u6.webp','./toon/u7.webp','./toon/u8.webp','./toon/u9.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>x.startsWith('ligne13-')&&x!==CACHE);
  await Promise.all(old.map(x=>caches.delete(x)));
  await self.clients.claim();
  /* une page restée sur une ancienne version se recharge toute seule */
  if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const page=e.request.mode==='navigate';
  e.respondWith(caches.open(CACHE).then(async c=>{
    const old=await c.match(page?'./index.html':e.request,{ignoreSearch:true});
    if(!page&&old)return old;
    /* la page : réseau d'abord, copie enregistrée si le réseau est absent ou trop lent */
    const net=fetch(page?new Request(e.request.url,{cache:'no-store'}):e.request).then(r=>{if(r.ok)c.put(page?'./index.html':e.request,r.clone());return r});
    if(!old)return net;
    return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3500))]);
  }));
});
