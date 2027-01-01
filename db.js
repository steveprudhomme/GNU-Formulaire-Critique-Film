// SPDX-License-Identifier: GPL-3.0-or-later
let dbPromise;
function openDB(){return dbPromise??=new Promise((resolve,reject)=>{const req=indexedDB.open('gnu-filmcritic',1);req.onupgradeneeded=()=>req.result.createObjectStore('reviews',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function tx(mode,action){const db=await openDB();return new Promise((resolve,reject)=>{const t=db.transaction('reviews',mode);const q=action(t.objectStore('reviews'));t.oncomplete=()=>resolve(q.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});}
export const all=()=>tx('readonly',s=>s.getAll());
export const put=r=>tx('readwrite',s=>s.put(structuredClone(r)));
export const remove=id=>tx('readwrite',s=>s.delete(id));

/** Add only missing IDs in one transaction. A competing tab cannot overwrite a review. */
export async function addMissing(reviews){const db=await openDB();return new Promise((resolve,reject)=>{const transaction=db.transaction('reviews','readwrite'),store=transaction.objectStore('reviews'),added=[];const request=store.getAllKeys();request.onsuccess=()=>{const seen=new Set(request.result);for(const review of reviews){if(seen.has(review.id))continue;seen.add(review.id);store.add(structuredClone(review));added.push(review);}};transaction.oncomplete=()=>resolve(added);transaction.onerror=()=>reject(transaction.error);transaction.onabort=()=>reject(transaction.error||Error('restore aborted'));});}
