/* BME 6 IU site service worker — keeps visited pages and files available offline */
const V='bme6-996c920c',B='/';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll([B,B+'404.html'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf('bme6-')===0&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const p=u.pathname;
  if(p.indexOf(B+'editor/')===0||p.indexOf(B+'stats/')===0||p.indexOf(B+'_source')===0||p.indexOf(B+'_offline/')===0)return;
  if(r.mode==='navigate'){
    const key=p===B+'read/'?new Request(B+'read/'):r;
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(key,cp))}return res})
      .catch(()=>caches.match(key).then(m=>m||caches.match(B+'404.html'))));
    return}
  e.respondWith(caches.match(r).then(m=>{
    const f=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>m);
    return m||f}))});
