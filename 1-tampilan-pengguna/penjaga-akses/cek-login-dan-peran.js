import {tokenAkses} from "../penghubung-server/_api.js";
export function cekLogin() { return Boolean(tokenAkses()); }
export function bolehMengakses(peranPengguna, peranDiizinkan = []) {
  return peranDiizinkan.length === 0 || peranDiizinkan.includes(peranPengguna);
}
export function wajibLogin(arahLogin = "/masuk") {
  if (!cekLogin()) { window.location.assign(arahLogin); return false; }
  return true;
}
