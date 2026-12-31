const C='kuma-care-v13';const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!='kuma-cfg').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});
self.addEventListener('push',e=>{e.waitUntil((async()=>{let t='🐈‍⬛ Kuma 提醒你',b='該看看 Kuma 的日常囉',tag='kuma-routine';
try{const c=await (await caches.open('kuma-cfg')).match('cfg');if(c){const g=await c.json(),r=await fetch(g.url+'/pending?id='+encodeURIComponent(g.id),{cache:'no-store'});if(r.ok){const j=await r.json();if(j&&j.title){t=j.title;b=j.body||b;tag=j.tag||tag}}}}catch(x){}
await self.registration.showNotification(t,{body:b,tag,icon:'icon-192.png',badge:'icon-192.png',renotify:true})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('./#routine')}))});
