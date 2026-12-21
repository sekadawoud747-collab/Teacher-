const C='classmanage-v3',SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon.svg'],
FB='https://cdnjs.cloudflare.com/ajax/libs/firebase/10.12.2/',PJ='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/',
NOCORS=[FB+'firebase-app-compat.min.js',FB+'firebase-auth-compat.min.js',FB+'firebase-firestore-compat.min.js',PJ+'pdf.min.js'],CORS=[PJ+'pdf.worker.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{await c.addAll(SHELL);await Promise.allSettled([...NOCORS.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))),...CORS.map(u=>fetch(u,{mode:'cors'}).then(r=>c.put(u,r)))])}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const h=new URL(r.url).hostname;
  if(!(h===location.hostname||h==='cdnjs.cloudflare.com'||h==='fonts.googleapis.com'||h==='fonts.gstatic.com'))return;
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
