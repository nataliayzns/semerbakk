# Semerbak Aroma Pouch (website)

Website toko Semerbak: HTML, CSS, dan JavaScript biasa (tanpa framework).

## Isi folder
- `index.html` : halaman utama, termasuk tag SEO dan data terstruktur
- `style.css` : tampilan, warna ada di bagian `:root` paling atas
- `script.js` : animasi, keranjang, form pesanan (nomor WhatsApp dan syarat gratis ongkir ada di bagian atas)
- `images/` : foto produk (saat ini mockup, ganti dengan foto asli, nama file dibiarkan sama)
- `videos/` : video promo dan video coba produk
- `robots.txt`, `sitemap.xml` : untuk mesin pencari

## Membuka di VS Code
1. File, Open Folder, pilih folder ini.
2. Pasang ekstensi **Live Server**, klik kanan `index.html`, pilih **Open with Live Server**.

## Yang perlu Anda sesuaikan
| Apa | Di mana |
|---|---|
| Nomor WhatsApp | `script.js`, baris `NOMOR_WA` (awali 62, tanpa +) |
| Syarat gratis ongkir | `script.js` (`GRATIS_ONGKIR_MIN`) dan teks di `index.html` (cari "Gratis ongkir") |
| Alamat web (USERNAME) | `index.html`, `robots.txt`, `sitemap.xml`: tekan Ctrl+Shift+H di VS Code, ganti `USERNAME` dengan nama akun GitHub Anda. Kalau nama repo bukan `semerbak`, ganti juga kata itu |
| Link video YouTube | `index.html`, cari `rQJihD7NrdU` |
| Nama akun Instagram, TikTok, marketplace | tambahkan di bagian footer `index.html` |

## Mengunggah ke GitHub (GitHub Pages)
1. Buat repository baru di github.com, misalnya bernama `semerbak` (kosong, tanpa README).
2. Di terminal VS Code (Ctrl+`), dari folder ini:
```
git init
git add .
git commit -m "Website Semerbak"
git branch -M main
git remote add origin https://github.com/USERNAME/semerbak.git
git push -u origin main
```
3. Di GitHub: Settings, Pages, Source: **Deploy from a branch**, branch `main`, folder `/ (root)`, Save.
4. Tunggu beberapa menit. Website tayang di `https://USERNAME.github.io/semerbak/`.
5. Setiap kali selesai mengubah file: `git add .`, `git commit -m "pesan perubahan"`, `git push`.

## Agar muncul di mesin pencari (SEO)
1. Pastikan `USERNAME` sudah diganti dan website sudah tayang.
2. Buka Google Search Console (search.google.com/search-console), tambahkan properti **URL prefix** dengan alamat website.
3. Verifikasi (pilih metode tag HTML: salin tag `<meta name="google-site-verification" ...>` ke `<head>` di `index.html`, push, lalu klik Verify).
4. Menu **Sitemaps**: kirim `sitemap.xml`. Menu **URL inspection**: tempel alamat website, klik **Request indexing**.
5. Cek hasilnya beberapa hari kemudian dengan mengetik `site:USERNAME.github.io/semerbak` di Google.

## Google Maps
Buat profil usaha di business.google.com (Google Business Profile): isi nama Semerbak, alamat Jl. Pasir Kumeli, Kel. Baros, Kec. Cimahi Tengah, Kota Cimahi, nomor WhatsApp, dan link website. Verifikasi dari Google diperlukan sebelum lokasi tampil di Maps.

## Google Trends (untuk laporan)
1. Buka trends.google.co.id, pilih wilayah Indonesia.
2. Bandingkan kata kunci: `pengharum lemari`, `sachet pewangi baju`, `pengharum mobil`, `aroma pouch`. Atur periode 12 bulan terakhir (atau 5 tahun untuk melihat pola musiman Lebaran).
3. Tangkap layar grafik, lihat juga bagian **Kueri terkait** dan **Wilayah**, lalu tempel di laporan.
