# Frontend
Yang dilihat kasir dan pemilik. Semua panggilan ke server lewat `penghubung-server/`. Data offline di `penyimpanan-offline/`, dikirim lewat `antrean-sinkron/`.

Jalankan antarmuka dari direktori ini dengan `npm run dev`. `index.html` adalah
entry HTML Vite, sedangkan `main.jsx` memasang aplikasi React dan menampilkan
layar masuk sebelum dashboard pemilik atau layar kasir.

Untuk hosting frontend statis di Render, gunakan Blueprint `../render.yaml`
dengan root repositori pada direktori proyek ini. Setelah backend tersedia,
atur environment variable `VITE_API_URL` pada static site ke URL backend
sebelum build ulang. Tanpa backend, halaman dapat dimuat tetapi login dan
permintaan API belum berfungsi.
