// Secretary: çevrimdışı çalışma. Sayfa önce ağdan alınır (güncellemeler hemen gelir), ağ yoksa önbellekten açılır.
const C='secretary-v14';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon.svg','./lib/pdf.min.js','./lib/jszip.min.js','./lib/msgreader.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const page=r.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('.webmanifest');
  if(page){e.respondWith(fetch(new Request(r.url,{cache:'no-cache',credentials:'same-origin'})).then(res=>{const cp=res.clone();const k=u.pathname.endsWith('.webmanifest')?'./manifest.webmanifest':'./index.html';caches.open(C).then(c=>c.put(k,cp));return res}).catch(()=>caches.match(u.pathname.endsWith('.webmanifest')?'./manifest.webmanifest':'./index.html')));return}
  const same=u.origin===location.origin,fonts=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!fonts)return;
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});
