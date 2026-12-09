import {KONFIGURASI} from "../pengaturan/konfigurasi.js";

const TOKEN_KEY = "snm_token";
const API_BASE = KONFIGURASI.alamatServer.replace(/\/+$/, "");
export function tokenAkses() { return localStorage.getItem(TOKEN_KEY); }
export function simpanToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}
export async function permintaanAPI(path, options = {}) {
  const headers = {
    Accept: "application/json",
    ...(options.body ? {"Content-Type": "application/json"} : {}),
    ...(tokenAkses() ? {Authorization: `Bearer ${tokenAkses()}`} : {}),
    ...options.headers,
  };
  const response = await fetch(`${API_BASE}${path}`, {...options, headers});
  const raw = await response.text();
  let data = null;
  if (raw) {
    try { data = JSON.parse(raw); }
    catch { throw new Error("Respons server bukan JSON yang valid."); }
  }
  if (!response.ok) throw new Error(data?.pesan || data?.message || `Permintaan gagal (${response.status}).`);
  return data;
}
