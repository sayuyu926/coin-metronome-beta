/* Written by tools/build.cjs from tools/sw.template.js. Keeps the whole page on the device.
   Every file is stored under its fingerprint: a new version loads only changed files next to the old ones, and takes over
   as a whole. Other sites on the same address have caches too; only names starting with NAME are ever touched here. */
'use strict';
const NAME='coin-metronome-beta-files',FILES={
/*FILES*/
};
const HERE=new URL('./',self.location).href,key=f=>HERE+f+'?h='+FILES[f];
const hex=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
const add=async(cache,f)=>{if(await cache.match(key(f)))return;const r=await fetch(HERE+f,{cache:'no-cache'});if(!r.ok)throw Error(f+' '+r.status);const b=await r.arrayBuffer();
  // while a new version is being put online, old and new files can be mixed for a moment: then try again later
  if(await hex(b)!==FILES[f])throw Error(f+' does not fit');await cache.put(key(f),new Response(b,{headers:{'content-type':r.headers.get('content-type')||''}}))};
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(NAME),todo=Object.keys(FILES);await Promise.all(Array.from({length:6},async()=>{while(todo.length)await add(cache,todo.shift())}))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const cache=await caches.open(NAME),use=new Set(Object.keys(FILES).map(key));for(const r of await cache.keys())if(!use.has(r.url))await cache.delete(r)})()));
self.addEventListener('message',e=>{if(e.data==='now')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(HERE))return;
  const f=decodeURIComponent((u.origin+u.pathname).slice(HERE.length))||'index.html';if(!Object.hasOwn(FILES,f))return;
  e.respondWith(caches.open(NAME).then(c=>c.match(key(f))).then(r=>r||fetch(e.request)))});
