/* Written by tools/build.cjs from tools/sw.template.js. Keeps the whole page on the device.
   Every file is stored under its fingerprint: a new version loads only changed files next to the old ones, and takes over
   as a whole. Other sites on the same address have caches too; only names starting with NAME are ever touched here. */
'use strict';
const NAME='coin-metronome-beta-files',FILES={
"app.js":"677831c894313716",
"beta.css":"9bd9171bdb1487a1",
"config.js":"1b08c18cb2618fef",
"dict-beta.js":"a6dc58a1f7fb3b29",
"feedback.js":"5423df18e4d2cd53",
"icons/apple-touch-icon.png":"772b4ba6dc6fc74b",
"icons/favicon.png":"7f839ce0d306b83f",
"icons/icon-192.png":"67f6da90f052d328",
"icons/icon-512.png":"c44033f6375415c6",
"icons/maskable-512.png":"7e136c207196f494",
"index.html":"604a219e50b68ff9",
"install.js":"5292d370faf387d3",
"manifest.webmanifest":"3627a73402f7ceec",
"shared/assets/cat.webp":"158f3964de5b62f3",
"shared/assets/chars/100.webp":"c935663993aaa020",
"shared/assets/chars/101.webp":"76aea05409c1a9b6",
"shared/assets/chars/110.webp":"ecbfb50515de8347",
"shared/assets/chars/111.webp":"02f6bc5c8c1cc83c",
"shared/assets/chars/120.webp":"d9451dcc23ace0b5",
"shared/assets/chars/121.webp":"aaf1773ae6412ac9",
"shared/assets/chars/200.webp":"a22898226a533d36",
"shared/assets/chars/201.webp":"126e777264b32918",
"shared/assets/chars/210.webp":"14991baa09201143",
"shared/assets/chars/211.webp":"1ff92d0f8db500bb",
"shared/assets/chars/220.webp":"2256d7a7bba02253",
"shared/assets/chars/221.webp":"d33caee7c2169284",
"shared/assets/chars/300.webp":"04c60af6a631c8cd",
"shared/assets/chars/301.webp":"ff36299f5bd2d179",
"shared/assets/chars/310.webp":"b275f395dd108088",
"shared/assets/chars/311.webp":"ca6a9a5a1dc086b5",
"shared/assets/chars/320.webp":"53ce40be8fc1de4c",
"shared/assets/chars/321.webp":"360187b407a686ec",
"shared/assets/chars/400.webp":"fe2556a807c67b9d",
"shared/assets/chars/401.webp":"78f4976d8300acac",
"shared/assets/chars/410.webp":"1f781f0e738bc0e8",
"shared/assets/chars/411.webp":"5a559ce95b62f442",
"shared/assets/chars/420.webp":"e0c959a9856301cd",
"shared/assets/chars/421.webp":"8742e90766e8fdaf",
"shared/assets/chars/500.webp":"d12dcfdead75509c",
"shared/assets/chars/501.webp":"5d8817832c5e08c5",
"shared/assets/chars/510.webp":"5181abc99dabe6e5",
"shared/assets/chars/511.webp":"16216df70c29dded",
"shared/assets/chars/520.webp":"67195bab7414c990",
"shared/assets/chars/521.webp":"33803524783841fe",
"shared/assets/chars/600.webp":"84fadd5c1cb4f5e2",
"shared/assets/chars/601.webp":"e2b561b185a1317b",
"shared/assets/chars/610.webp":"9638c2c52ad8a8a3",
"shared/assets/chars/611.webp":"f80f9e52768c86d4",
"shared/assets/chars/620.webp":"51a53db54c85752a",
"shared/assets/chars/621.webp":"7615adb267f056b5",
"shared/assets/dog.webp":"00491abd1b704866",
"shared/assets/forest.webp":"b58712be71316d3f",
"shared/assets/notes.woff2":"db20627e727e67a7",
"shared/assets/river.webp":"884b82ae8018e9e2",
"shared/assets/town.webp":"6aacda0656cceb33",
"shared/assets/water.webp":"36f2275a626d8c70",
"shared/base.css":"a257edb229ccfc84",
"shared/cubic11.woff2":"d28e92846e00c369",
"shared/egg-album.css":"2045933f725a642d",
"shared/egg-album.js":"e6d8ac4633f3cc56",
"shared/extras.css":"b21ba81c12f110b0",
"shared/i18n-dict.js":"12f81dd9fa1fa35a",
"shared/i18n.js":"4a87b2bd3cb11fc0",
"shared/scene-eggs.js":"cb49a4c90ef56b31",
"shared/scene.js":"636ebb9dadc07fe2",
"shared/theme-ui.css":"dc1c4c160f695bbe",
"shared/theme-ui.js":"b7db27a4704fde17",
"shared/view-modes.css":"69012c8ad9fba511"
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
