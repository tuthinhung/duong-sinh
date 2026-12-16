const V='ds-v9';const F=["./", "index.html", "routines.js", "manifest.json", "icon.png", "apple-touch-icon.png", "img/all_front.webp", "img/all_side.webp", "img/h100_front.webp", "img/h100_side.webp", "img/h102_front.webp", "img/h130_front.webp", "img/h130_side.webp", "img/h16_side.webp", "img/h184_front.webp", "img/h197_front.webp", "img/h34_front.webp", "img/h37_front.webp", "img/h39_front.webp", "img/h39_side.webp", "img/h50_front.webp", "img/h59_front.webp", "img/h59_side.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='ds-video').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(new URL(e.request.url).pathname.endsWith('.mp4'))return video(e);e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

// video: tải một lần, giữ lại để xem khi mất mạng (iPhone đòi trả từng khúc)
function video(e){const url=e.request.url;e.respondWith(caches.open('ds-video').then(async c=>{
  const hit=await c.match(url);
  if(!hit){e.waitUntil(fetch(url).then(r=>r.status===200&&c.put(url,r)).catch(()=>{}));return fetch(e.request)}
  const m=/bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range')||'');if(!m)return hit;
  const b=await hit.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;
  return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}})
}))}
