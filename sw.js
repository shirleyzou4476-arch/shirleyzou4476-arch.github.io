const VERSION='dockflow-shell-v2';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('dockflow-shell-')&&key!==VERSION).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
// Online-first warehouse app: never serve stale application or API files.
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate')event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>new Response('<html><body style="font:18px sans-serif;padding:24px">DockFlow needs an internet connection. Reconnect and reopen the app.</body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
