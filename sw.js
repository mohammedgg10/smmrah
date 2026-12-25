/* سمرة — يشغّل اللعبة كتطبيق ويخليها تفتح بسرعة حتى لو النت ضعيف */
const V='samra-v53';
const SHELL=['./','./index.html','./bank-6.js','./pics-2.js','./people-2.js','./aipics-2.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./icons/favicon-48.png','./fonts/lalezar-ar.woff2','./fonts/lalezar-la.woff2','./fonts/baloo-ar.woff2','./fonts/baloo-la.woff2','./img/mhead.webp'];
const LIBS=/^https:\/\/(unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // الصفحة نفسها: من النت أول عشان التحديثات توصل، وإذا النت بطيء أو مقطوع نفتح النسخة المحفوظة
  if(r.mode==='navigate'||(u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname))){
    e.respondWith((async()=>{const c=await caches.open(V);
      const net=fetch(r).then(res=>{if(res.ok)c.put('./index.html',res.clone());return res});
      const slow=new Promise(ok=>setTimeout(ok,3500));
      try{const w=await Promise.race([net,slow]);if(w)return w}catch(_){}
      return (await c.match('./index.html'))||net})());
    return}
  // الأيقونات والملفات الثابتة والمكتبات والخطوط: من المحفوظ، ونحدّثها بالخلفية
  if(u.origin===location.origin||LIBS.test(r.url)){
    e.respondWith((async()=>{const c=await caches.open(V);const hit=await c.match(r);if(hit&&u.pathname.includes('/img/'))return hit;
      const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);
      return hit||net})());
  }
});
