import {bukaDatabaseLokal} from "./skema-data-lokal.js";
export async function antrekanTransaksi(transaksi) {
  const db = await bukaDatabaseLokal();
  const item = {...transaksi, id: transaksi.id || crypto.randomUUID(), dibuatPada: new Date().toISOString(), status:"menunggu"};
  return new Promise((resolve,reject) => {
    const req = db.transaction("outbox","readwrite").objectStore("outbox").put(item);
    req.onsuccess = () => { db.close(); resolve(item); };
    req.onerror = () => { db.close(); reject(req.error); };
  });
}
export async function ambilAntrean() {
  const db = await bukaDatabaseLokal();
  return new Promise((resolve,reject) => {
    const req = db.transaction("outbox","readonly").objectStore("outbox").getAll();
    req.onsuccess = () => { db.close(); resolve(req.result); };
    req.onerror = () => { db.close(); reject(req.error); };
  });
}
export async function hapusDariAntrean(id) {
  const db = await bukaDatabaseLokal();
  return new Promise((resolve,reject) => {
    const req = db.transaction("outbox","readwrite").objectStore("outbox").delete(id);
    req.onsuccess = () => { db.close(); resolve(true); };
    req.onerror = () => { db.close(); reject(req.error); };
  });
}
