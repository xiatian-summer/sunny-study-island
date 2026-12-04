const CACHE='sunny-island-v12-kitten';
const ASSETS=['./','./index.html','./manifest.webmanifest','./cute-pets-sprite-v2.png','./white-curly-puppy-3d.png','./puppy-belly-roll-8frames.png','./puppy-whine-playful.mp3','./puppy-tickle-cute.mp3','./puppy-cuddle-soft.mp3','./lavender-cross-eyed-kitten.png','./kitten-head-pet-4frames.png','./kitten-belly-tickle-4frames.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).then(response=>{
      const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));return response;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response;
  }).catch(()=>Response.error())));
});
