<div align="center">

# SeterahCloth

### Wear It Your Way

Website fashion brand yang menampilkan identitas, koleksi, dan lookbook SeterahCloth dengan tampilan modern, bersih, dan responsive.

</div>

## Tentang Project

SeterahCloth adalah landing page untuk clothing brand yang mengutamakan karakter, kenyamanan, dan kebebasan dalam berpakaian. Website ini dibuat sebagai website statis sehingga dapat dijalankan langsung di browser tanpa database atau server backend.

Tampilan website menggunakan pendekatan corporate editorial: layout terstruktur, whitespace yang cukup, warna putih dengan aksen biru, tipografi tegas, serta visual produk yang menjadi fokus utama.

## Fitur

- Hero section dengan headline dan call-to-action.
- Navigasi ke bagian Home, About, Collection, Lookbook, dan Contact.
- Menu hamburger untuk tampilan handphone.
- Section About untuk menjelaskan nilai brand.
- Daftar koleksi unggulan SeterahCloth.
- Feature section untuk menampilkan koleksi terbaru.
- Lookbook dengan gambar dan informasi setiap look.
- Statistik brand seperti tahun berdiri dan jumlah koleksi.
- Section proses dari konsep sampai produk siap dipakai.
- Tombol sosial media dan contact melalui email.
- Active navigation berdasarkan posisi section saat scroll.
- Animasi reveal dan efek interaksi ringan.
- Responsive untuk laptop, tablet, dan handphone.

## Struktur Folder

```text
seterahcloth/
├── Index.html              # Halaman utama website
├── readme.md               # Dokumentasi project
├── css/
│   ├── font.css            # Font lokal
│   └── style.css           # Seluruh styling dan responsive layout
├── js/
│   └── animation.js        # Menu mobile, active navigation, dan animasi
├── image/
│   ├── body.png            # Gambar Lookbook 01
│   ├── gambar.png          # Gambar hero dan Lookbook 02
│   ├── hero.png            # Gambar feature dan Lookbook 03
│   └── seterah.png         # Logo brand
└── font/
	└── Inter_1.ttf         # File font lokal
```

## Cara Menjalankan

### Cara paling sederhana

1. Buka folder project `seterahcloth`.
2. Klik dua kali file `Index.html`.
3. Website akan terbuka di browser.

### Menggunakan VS Code

1. Buka folder project di VS Code.
2. Buka file `Index.html`.
3. Jalankan menggunakan extension **Live Server**, atau buka file tersebut langsung di browser.

Project ini tidak membutuhkan `npm install`, database, atau konfigurasi backend.

## Teknologi

- HTML5 untuk struktur halaman.
- CSS3 untuk layout, warna, typography, responsive design, dan animasi visual.
- JavaScript vanilla untuk interaksi website.
- Intersection Observer untuk active navigation dan scroll reveal.
- Font lokal Inter untuk menjaga tampilan tetap konsisten.

## Responsive Design

Website menyesuaikan layout berdasarkan ukuran layar:

- Desktop: navigasi horizontal dan layout hero dua kolom.
- Tablet: ukuran kolom dan spacing diperkecil agar tetap seimbang.
- Handphone: navigasi berubah menjadi menu hamburger dan seluruh section menggunakan satu kolom.

Layout juga sudah dicegah agar tidak menimbulkan horizontal scroll pada layar handphone.

## Mengubah Konten

### Mengubah teks

Edit teks langsung di `Index.html`. Bagian website sudah dipisahkan berdasarkan komentar seperti `HERO`, `ABOUT`, `COLLECTION`, `LOOKBOOK`, dan `FOOTER`.

### Mengubah gambar

1. Masukkan gambar baru ke folder `image/`.
2. Ganti nilai atribut `src` pada tag `<img>` di `Index.html`.
3. Sesuaikan atribut `alt` agar menjelaskan isi gambar.

Contoh:

```html
<img src="image/nama-gambar.png" alt="Deskripsi gambar" class="project-image">
```

### Mengubah warna dan tampilan

Warna utama dan ukuran radius tersedia sebagai CSS variable di bagian awal `css/style.css`. Aturan responsive berada di bagian akhir file tersebut.

## Catatan Pengembangan

- Gunakan path asset relatif dari file `Index.html`, contohnya `image/hero.png` dan `js/animation.js`.
- Nama folder asset menggunakan `image`, bukan `images`.
- Setelah mengganti gambar, periksa ukuran file agar website tetap cepat dibuka.
- Link Instagram, TikTok, dan WhatsApp masih menggunakan link contoh dan dapat diganti dengan link resmi brand.
- Alamat email `hello@seterahcloth.com` juga dapat diganti sesuai alamat contact yang digunakan.

## Status Project

Project ini siap digunakan sebagai website company profile atau landing page clothing brand. Struktur HTML, CSS, dan JavaScript dibuat sederhana agar mudah dikembangkan tanpa framework tambahan.

## Lisensi

Konten, logo, gambar, dan identitas SeterahCloth adalah milik pemilik project. Jangan menggunakan asset brand untuk keperluan lain tanpa izin.
