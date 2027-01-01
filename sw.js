// SPDX-License-Identifier: GPL-3.0-or-later
const CACHE='gnu-filmcritic-pages-0.2.0-alpha.1';
const FILES=['./','./index.html','./style.css','./manifest.webmanifest','./icon-192.png','./icon-512.png','./Formulaire-critique-film.fr.pdf','./app.js','./watch.js','./panels.js','./exports.js','./core.js','./db.js','./providers.js','./i18n.js','./session.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gnu-filmcritic-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.match(event.request).then(c=>c||fetch(event.request).catch(()=>event.request.mode==='navigate'?caches.match('./index.html'):Response.error())));});
