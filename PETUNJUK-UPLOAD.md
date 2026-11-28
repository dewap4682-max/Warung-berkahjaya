# Warung Berkah Jaya — PWA kasir

Paket statis yang bisa dipasang di web hosting. Tidak mengubah `https://bolang.tail0d62fb.ts.net/` atau `notaku.html` yang sudah ada.

## Isi paket

- `index.html` — aplikasi kasir Notaku yang disiapkan khusus untuk **Warung Berkah Jaya**.
- `manifest.webmanifest` — nama dan identitas PWA.
- `sw.js` — cache offline dengan nama cache terpisah.
- `lz-string.min.js` — pustaka kompresi yang dibundel lokal (tidak memerlukan CDN).
- `THIRD-PARTY-NOTICES.txt` — lisensi MIT pustaka kompresi.
- `icons/` — ikon Android/Chrome, maskable, favicon, dan Apple touch icon.

## Cara upload

1. Unduh dan ekstrak ZIP.
2. Upload **isi** folder hasil ekstrak (pastikan `index.html` berada di dalam folder tujuan) ke folder web baru, misalnya `/opt/notaku/warung-berkah-jaya/`. Jangan timpa `index.html` utama atau `notaku.html` yang sekarang.
3. Pastikan folder itu bisa diakses lewat **HTTPS**. Contoh URL jika memakai domain yang sama: `https://bolang.tail0d62fb.ts.net/warung-berkah-jaya/`.
4. Buka URL tersebut sekali saat online agar aset dan service worker tersiapkan, lalu pasang:
   - Android/Chrome: menu ⋮ → **Install app** atau **Tambahkan ke layar utama**.
   - Windows/macOS Chrome atau Edge: pilih ikon **Install** di bilah alamat atau menu browser.
   - iPhone/iPad: buka di Safari → **Bagikan** → **Add to Home Screen**.
5. Jika ikon atau versi lama masih tertahan, tutup PWA sepenuhnya dan buka lagi setelah terhubung internet. Jangan gunakan *Clear site data*.

### Jika memakai GitHub Pages

Upload isi ZIP ke root repo (atau ke folder `docs/` jika Pages dikonfigurasi memakai folder itu), lalu buka **Settings → Pages**, pilih branch `main` dan folder yang sesuai, kemudian **Save**. URL umumnya berbentuk `https://USERNAME.github.io/NAMA-REPO/`. Path PWA dibuat relatif sehingga bisa berjalan di subfolder repo. Jika repo/situs publik, jangan commit API key, kredensial, atau file cadangan transaksi.

## Data awal dan pengaturan toko

- Profil awal hanya **Warung Berkah Jaya**. Nama pemilik, nomor telepon, alamat, kota, email, rekening, barang, stok, dan transaksi tidak diisi dengan data contoh.
- Katalog, transaksi, dan rekening awal kosong. Tambahkan barang beserta harga beli/jual dan stok yang benar sebelum transaksi pertama.
- Satu profil toko digunakan pada setiap instalasi; tidak ada pemilih banyak toko.
- PIN aplikasi belum disetel. Buat PIN 4–6 angka di **Pengaturan → Password** sebelum dipakai bersama kasir lain.

## Penting tentang penyimpanan dan cadangan

- Penyimpanan state aplikasi kini memakai **kompresi lokal**. State JSON lama yang sudah tersimpan pada kunci aplikasi yang sama akan dimuat lalu dicoba dikompresi di tempat; tidak perlu menghapus data browser.
- Pemulihan menerima file cadangan JSON dari paket sebelumnya serta snapshot JSON lama yang memiliki objek `store` dan daftar data. Data dikompresi sebelum disimpan di perangkat.
- Kompresi mengurangi ukuran, tetapi **bukan enkripsi** dan tidak menghapus batas ruang penyimpanan browser. Jika file masih terlalu besar, aplikasi mempertahankan data yang ada dan menampilkan pesan; jangan hapus data browser.
- Data kasir disimpan **di browser/perangkat tempat aplikasi dipakai**. Tidak ada sinkronisasi otomatis ke cloud atau antar-perangkat. Memasang PWA di HP lain tidak memindahkan data.
- Untuk membuat cadangan: **Pengaturan → Penyimpanan Data → Unduh cadangan JSON**. Simpan file itu di tempat aman (misalnya komputer atau Drive). Untuk pindah perangkat, buka PWA di perangkat tujuan → **Pulihkan cadangan JSON**. Pemulihan mengganti data PWA Warung Berkah Jaya pada perangkat tujuan saja; data aplikasi lain tidak dihapus.
- Tombol ekspor CSV hanya mengekspor daftar nota. Impor CSV/Excel tidak diaktifkan pada paket ini.
- Aplikasi dan datanya tidak dienkripsi oleh server; amankan perangkat dan simpan cadangan dengan baik.

## Lisensi

Mekanisme demo/aktivasi dari aplikasi sumber tetap dipertahankan. ZIP ini tidak menyertakan kunci aktivasi; gunakan lisensi yang sah bila masa demo berakhir.
