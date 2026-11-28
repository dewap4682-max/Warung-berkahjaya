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

## Pemindaian barcode di Kasir

Buka menu **Kasir**. Fokus otomatis diarahkan ke kolom **Scan barcode · langsung ke keranjang**. Scanner USB/Bluetooth yang berfungsi sebagai keyboard (HID) dapat langsung dipakai: arahkan ke barcode, dan barang yang cocok otomatis masuk ke keranjang. Setelah satu scan, kolom tetap siap untuk scan berikutnya; barcode yang sama menambah qty. Scanner dengan akhiran Enter/Tab didukung, dan scanner tanpa akhiran diproses setelah jeda singkat. Kolom pencarian nama/kategori tetap terpisah.

Tombol **Scan** membuka kamera dan tetap aktif untuk pemindaian berurutan. Untuk memindai barang yang sama lagi dengan kamera, jauhkan barcode dari kamera sebentar lalu arahkan kembali. Barang yang belum terdaftar, nonaktif/belum berharga, atau stoknya 0 tidak masuk keranjang.

## Penting tentang penyimpanan dan cadangan

- Penyimpanan state aplikasi kini memakai **kompresi lokal**. State JSON lama yang sudah tersimpan pada kunci aplikasi yang sama akan dimuat lalu dicoba dikompresi di tempat; tidak perlu menghapus data browser.
- Pemulihan menerima file cadangan JSON dari paket sebelumnya serta snapshot JSON lama yang memiliki objek `store` dan daftar data. Data dikompresi sebelum disimpan di perangkat.
- Kompresi mengurangi ukuran, tetapi **bukan enkripsi** dan tidak menghapus batas ruang penyimpanan browser. Jika file masih terlalu besar, aplikasi mempertahankan data yang ada dan menampilkan pesan; jangan hapus data browser.
- Data kasir disimpan **di browser/perangkat tempat aplikasi dipakai**. Tidak ada sinkronisasi otomatis ke cloud atau antar-perangkat. Memasang PWA di HP lain tidak memindahkan data.
- Untuk membuat cadangan: **Pengaturan → Penyimpanan Data → Unduh cadangan JSON**. Simpan file itu di tempat aman (misalnya komputer atau Drive). Untuk pindah perangkat, buka PWA di perangkat tujuan → **Pulihkan cadangan JSON**. Pemulihan mengganti data PWA Warung Berkah Jaya pada perangkat tujuan saja; data aplikasi lain tidak dihapus.
- Tombol ekspor CSV mengekspor daftar nota. **Impor CSV katalog** hanya membaca daftar produk (bukan transaksi); importer JSON menerima backup `warung-pos-backup` versi 1. File cadangan JSON milik PWA sendiri dipulihkan lewat tombol **Pulihkan cadangan JSON**.
- Aplikasi dan datanya tidak dienkripsi oleh server; amankan perangkat dan simpan cadangan dengan baik.

## Impor backup Warung POS

Buka **Pengaturan → Penyimpanan Data → Impor backup POS UMKM**, pilih file JSON, lalu periksa pratinjau sebelum melanjutkan. File sumber tidak diubah. PWA tidak memverifikasi checksum backup, jadi gunakan file tepercaya dan simpan salinan aslinya.

- **Gabungkan** adalah pilihan awal: menambahkan data baru tanpa menimpa barang/nota PWA yang sudah ada. ID impor yang sama dilewati; konflik barcode/SKU tidak menimpa barang lama. Field profil toko yang masih kosong/default dapat diisi. Jika baris transaksi tidak dapat ditautkan ke katalog, nama, qty, harga, dan modalnya tetap disimpan sebagai barang bebas.
- **Ganti katalog & nota** memerlukan konfirmasi dan mengunduh cadangan PWA sebelum perubahan. Yang diganti hanya katalog, kategori, nota, serta field profil toko/ukuran kertas yang cocok. Pelanggan, rekening, PIN, log PWA, arsip impor sebelumnya, dan data aplikasi lain di browser tetap dipertahankan.
- Produk nonaktif dan demo tetap diimpor dengan statusnya, tetapi tidak muncul di pilihan kasir dan tidak dapat dijual sampai statusnya diubah di **Barang & Stok**.
- Penjualan yang didukung menjadi nota historis lunas dengan nilai subtotal, diskon, pajak/tarif pajak, total, dan pembayaran sumber. Karena backup ini tidak mempunyai daftar pelanggan, transaksi ditautkan ke **Pelanggan Umum**.
- Shift, kas move, log audit, counter, tampilan, dan pengaturan printer yang tidak didukung disimpan sebagai arsip lokal di state PWA. Akun POS tidak diaktifkan sebagai login; metadata dasar akun dapat diarsipkan, tetapi salt/hash kredensial **tidak disalin** karena tidak cocok dengan sistem PIN PWA. Simpan file asli untuk mempertahankan kredensial sumber.

## Impor CSV katalog

Buka **Pengaturan → Penyimpanan Data → Impor CSV katalog**, pilih file UTF-8 `.csv`, lalu tinjau pratinjau. Header bahasa Indonesia/Inggris umum dikenali untuk nama, barcode, SKU, kategori, satuan, modal, harga jual, dan stok. Format koma, titik koma, atau tab didukung.

- Impor CSV hanya menambah katalog; transaksi dan data lama tidak ditimpa. ID/barcode/SKU yang sama dilewati; konflik dengan nama berbeda dilaporkan dan tidak mengganti produk yang ada.
- Nilai mentah tiap baris dan kolom tambahan disimpan pada metadata/arsip impor lokal dan ikut ke backup PWA. CSV asli tetap tidak diubah; simpan salinannya.
- Harga jual kosong atau nol menghasilkan produk **nonaktif** bertanda “harga belum diisi”; produk tidak dapat dijual sampai harga diisi dan “Aktif dijual” diaktifkan di **Barang & Stok**. Modal kosong ditandai karena laporan laba belum akurat; stok kosong ditafsirkan sebagai 0 dan dicatat pada metadata.

## Lisensi

Mekanisme demo/aktivasi dari aplikasi sumber tetap dipertahankan. ZIP ini tidak menyertakan kunci aktivasi; gunakan lisensi yang sah bila masa demo berakhir.
