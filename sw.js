'use strict';
// Minden kiadáskor új verzió. Csak a saját alkönyvtár készletét kezeljük.
const prefix='skolix:'+self.registration.scope+':';
const name=prefix+'2.5.0';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const root=self.registration.scope;
 const page=await fetch(root,{cache:'reload'});
 if(!page.ok)throw Error('A kezdőlap nem érhető el.');
 const html=await page.clone().text();
 const files=[...html.matchAll(/(?:src|href)="((?:(?:kurzusok|assets|fonts)\/[\w.-]+|manifest.webmanifest|icon\.svg)(?:\?v=[0-9.]+)?)"/g)].map(x=>x[1]);
 if(!files.some(path=>path.split('?')[0]==='assets/app.js'))throw Error('Hiányos oldal');
 const css=await (await fetch('fonts/fonts.css',{cache:'reload'})).text();
 for(const [,font] of css.matchAll(/url\(\.\/([\w.-]+\.woff2)\)/g))files.push('fonts/'+font);
 const cache=await caches.open(name);
 await cache.addAll([...new Set(files)].map(path=>new Request(new URL(path,root),{cache:'reload'})));
 await cache.put(root,page);
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,root=self.registration.scope;
 if(req.method!=='GET'||!req.url.startsWith(root))return;
 const page=req.url.split('?')[0];
 const key=page===root||page===root+'index.html'?root:req;
 event.respondWith(caches.open(name).then(c=>c.match(key)).then(r=>r||fetch(req)));
});
