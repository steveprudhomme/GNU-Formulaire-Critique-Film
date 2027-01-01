// SPDX-License-Identifier: GPL-3.0-or-later
let dbPromise;
function openDB(){return dbPromise??=new Promise((resolve,reject)=>{const req=indexedDB.open('gnu-filmcritic',1);req.onupgradeneeded=()=>req.result.createObjectStore('reviews',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function tx(mode,action){const db=await openDB();return new Promise((resolve,reject)=>{const t=db.transaction('reviews',mode);const q=action(t.objectStore('reviews'));t.oncomplete=()=>resolve(q.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});}
export const all=()=>tx('readonly',s=>s.getAll());
export const put=r=>tx('readwrite',s=>s.put(structuredClone(r)));
export const remove=id=>tx('readwrite',s=>s.delete(id));
