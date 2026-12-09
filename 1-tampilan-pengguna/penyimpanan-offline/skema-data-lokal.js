const NAMA_DB = "serba-nayoh-market";
const VERSI_DB = 1;
export function bukaDatabaseLokal() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("Browser tidak mendukung IndexedDB."));
    const request = indexedDB.open(NAMA_DB, VERSI_DB);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("produk")) db.createObjectStore("produk", {keyPath:"id"});
      if (!db.objectStoreNames.contains("outbox")) db.createObjectStore("outbox", {keyPath:"id"});
      if (!db.objectStoreNames.contains("metadata")) db.createObjectStore("metadata", {keyPath:"kunci"});
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function simpanBanyak(namaTabel, data) {
  const db = await bukaDatabaseLokal();
  return new Promise((resolve,reject) => {
    const tx = db.transaction(namaTabel,"readwrite");
    data.forEach(item => tx.objectStore(namaTabel).put(item));
    tx.oncomplete = () => { db.close(); resolve(true); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}
export async function bacaSemua(namaTabel) {
  const db = await bukaDatabaseLokal();
  return new Promise((resolve,reject) => {
    const req = db.transaction(namaTabel,"readonly").objectStore(namaTabel).getAll();
    req.onsuccess = () => { db.close(); resolve(req.result); };
    req.onerror = () => { db.close(); reject(req.error); };
  });
}
