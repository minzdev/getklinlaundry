# 🧺 Getklin Laundry Express - Dokumentasi Web Resmi
<img width="1335" height="634" alt="image" src="https://github.com/user-attachments/assets/dcfc2e8c-0459-46c2-81da-08d6b9fc3cc7" />

Selamat datang di repositori dokumentasi untuk Landing Page **Getklin Laundry Express** — platform web modern, responsif, dan interaktif yang dirancang untuk memperkenalkan layanan laundry premium dengan tagline *"Laundry Bersih, Hidup Lebih Ringan"*.

Website ini dibangun menggunakan teknologi mutakhir seperti **React 19**, **Vite 8**, dan **Tailwind CSS v4** dengan penekanan pada estetika premium, animasi mikro yang halus, serta integrasi pemesanan langsung melalui WhatsApp.

---

## 🚀 Demo & Tautan Penting

- **Tautan Produksi:** [https://getklin.com](https://getklin.com)
- **Desain Font Utama:** [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **Komponen Icon:** [Lucide React](https://lucide.dev)

---

## 🛠️ Stack Teknologi

Proyek ini dibangun di atas fondasi teknologi modern berikut:

| Kategori | Teknologi | Deskripsi |
|---|---|---|
| **Core Framework** | [React 19](https://react.dev/) | Library JavaScript modern untuk membangun UI berbasis komponen yang interaktif. |
| **Build Tool** | [Vite 8](https://vite.dev/) | Bundler super cepat untuk mendukung Hot Module Replacement (HMR) yang instan. |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Kerangka kerja CSS berbasis utilitas dengan performa tinggi menggunakan engine compiler terbaru (`@tailwindcss/vite`). |
| **Icons** | [Lucide React](https://lucide.dev/) | Set ikon SVG bersih dan seragam untuk elemen navigasi dan dekorasi visual. |

---

## ✨ Fitur & Komponen Utama

Landing page ini terdiri dari 11 komponen utama yang terorganisir dengan rapi di dalam direktori `src/components`:

### 1. 🧭 Navigation Bar (`Navbar.jsx`)
- **Navigasi Sticky:** Tetap berada di atas saat pengguna melakukan scroll.
- **Deteksi Scroll:** Memiliki efek bayangan (`nav-shadow`) dan latar belakang semi-transparan (blur/glassmorphism) yang aktif secara dinamis ketika halaman discroll.
- **Menu Responsif:** Menu hamburger interaktif untuk perangkat mobile.

### 2. ⚡ Hero Section (`Hero.jsx`)
- **Aesthetics Premium:** Background gradient yang lembut (`hero-bg`) dipadukan dengan teks gradient biru yang menawan.
- **Animasi Floating:** Efek mengambang pada kartu ilustrasi visual untuk memberikan kesan website yang dinamis dan hidup.
- **Panggilan Aksi (CTA):** Tombol utama untuk langsung memesan atau melihat daftar harga.

### 3. 👚 Services (`Services.jsx`)
Menyediakan 8 kategori layanan utama dengan ikon berkode warna yang elegan:
- **Laundry Kiloan:** Layanan praktis untuk cucian harian.
- **Laundry Setoan:** Perawatan khusus kain halus/delicate.
- **Premium Care:** Perawatan pakaian eksklusif dengan gantungan khusus kayu.
- **Bed Cover & Karpet:** Pembersihan mendalam untuk perlengkapan tidur dan karpet.
- **Boneka & Mainan:** Pencucian mainan anak dengan formula yang aman.
- **Sepatu & Tas:** Perawatan premium untuk produk branded dan sneakers.
- **Cuci Gordyn:** Layanan khusus pembersihan gorden/tirai.
- **Setrika Express:** Layanan kilat merapikan pakaian.

### 4. ℹ️ Tentang Kami (`About.jsx`)
- **Visi & Misi:** Menjelaskan visi menjadi laundry express terbaik di Indonesia.
- **Ilustrasi Interaktif:** Animasi mesin cuci berputar secara berkelanjutan menggunakan SVG murni.
- **Statistik Bisnis:** Menampilkan data pencapaian (500+ Pelanggan Setia, 10K+ Cucian Bulanan, 98% Kepuasan Pelanggan, 5+ Tahun Pengalaman).

### 5. 🛡️ Keunggulan (`WhyChoose.jsx`)
- Menyajikan keunggulan utama Getklin seperti penggunaan teknologi pembersihan ACR (Advanced Clean & Rinse), detergen premium yang ramah lingkungan, serta proses higienis.
- Terdapat visual proses laundry dengan animasi gelembung sabun bergerak naik.

### 6. 💳 Pricing & Paket (`Pricing.jsx`)
- **Sistem Tab Interaktif:** Pengguna dapat beralih dengan mulus antara paket **Kiloan** (Reguler, Premium, Express) dan **Satuan** (Pakaian Standar, Premium & Spesial, Perlengkapan Rumah).
- **Integrasi Pesan WhatsApp Khusus:** Menghasilkan template pesan otomatis sesuai paket yang dipilih (misal: *Halo, saya tertarik dengan layanan Laundry Kiloan paket Premium*).

### 7. 🗺️ Cara Kerja (`HowItWorks.jsx`)
Panduan 4 langkah mudah dalam memesan:
1. **Pesan Layanan** (WhatsApp/Website)
2. **Jemput Cucian** (Gratis antar-jemput)
3. **Proses Laundry** (Standar kualitas terbaik)
4. **Antar Kembali** (Cucian wangi & rapi diantar ke rumah)

### 8. 💬 Testimonials (`Testimonials.jsx`)
- Menampilkan ulasan-ulasan positif dari pelanggan setia dengan visualisasi rating bintang emas.

### 9. 📞 Kontak (`Contact.jsx`)
- Integrasi **Google Maps** (embed iframe) yang responsif.
- Tautan media komunikasi resmi: WhatsApp, Telegram, Email, serta detail Alamat fisik.

### 10. 💬 WhatsApp Floating Button (`WhatsAppFloat.jsx`)
- Tombol mengambang di pojok kanan bawah dengan animasi denyut ring hijau halus untuk memudahkan pengguna menghubungi admin kapan saja.

---

## 📁 Struktur Direktori

Berikut adalah susunan folder utama pada proyek ini:

```bash
laundry/
├── public/                 # Aset statis (logo.png, dll.)
├── src/
│   ├── assets/             # Aset gambar atau logo lokal
│   ├── components/         # Komponen modular UI
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pricing.jsx
│   │   ├── Services.jsx
│   │   ├── Testimonials.jsx
│   │   ├── WhatsAppFloat.jsx
│   │   └── WhyChoose.jsx
│   ├── App.jsx             # Entry component utama
│   ├── index.css           # File CSS utama (Konfigurasi Tema Tailwind CSS v4)
│   └── main.jsx            # Entry point React
├── index.html              # HTML utama dengan tag SEO & Meta Data
├── package.json            # Daftar dependensi & script proyek
├── vite.config.js          # Konfigurasi bundler Vite
└── README.md               # Dokumentasi proyek (File Ini)
```

---

## 🎨 Konfigurasi Desain & Animasi (`src/index.css`)

Konfigurasi tema Tailwind v4 diintegrasikan langsung menggunakan direktif `@theme` di dalam file `src/index.css`:

### 🎨 Palet Warna Getklin
- **Primary Blue (Warna Utama):** `--color-primary-50` hingga `--color-primary-900` (Warna utama Getklin: `#1a56db`).
- **Accent Sky:** `--color-accent-100` hingga `--color-accent-500` (Warna aksen air & kesegaran: `#0ea5e9`).
- **Typography Font:** Menggunakan `'Plus Jakarta Sans'` sebagai font sans-serif utama.

### ✨ Kelas Utilitas Kustom & Animasi
- `.text-gradient-blue`: Gradient teks premium dari biru tua ke biru muda langit.
- `.hero-bg`: Background gradient dinamis untuk area hero.
- `.glass-card`: Efek kartu transparan berkabut (backdrop filter blur).
- `.animate-float`: Animasi melayang naik-turun secara halus untuk visualisasi elemen.
- `.animate-bounce-slow`: Animasi melenting lambat untuk elemen interaktif.
- Kustomisasi scrollbar dengan warna tema primer biru.

---

## 💻 Panduan Instalasi Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek di mesin lokal Anda:

### Prasyarat
Pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (Sangat direkomendasikan versi LTS terbaru)
- npm (Bawaan dari Node.js)

### Langkah 1: Kloning Repositori
```bash
git clone https://github.com/username/laundry-getklin.git
cd laundry-getklin
```

### Langkah 2: Instal Dependensi
Jalankan perintah berikut untuk menginstal semua paket library yang dibutuhkan:
```bash
npm install
```

### Langkah 3: Menjalankan Server Pengembangan
Jalankan server lokal untuk mulai melakukan pengembangan:
```bash
npm run dev
```
Setelah berjalan, buka browser dan akses alamat yang tertera pada terminal (biasanya `http://localhost:5173`).

### Langkah 4: Build untuk Produksi
Untuk mengompilasi dan mengoptimalkan kode proyek agar siap diunggah ke hosting/produksi:
```bash
npm run build
```
Hasil kompilasi akan berada di dalam direktori `dist/`.

### Langkah 5: Preview Hasil Build
Untuk menguji hasil build produksi secara lokal sebelum melakukan proses deployment:
```bash
npm run preview
```

---

## 🔍 Optimasi SEO & Aksesibilitas

Website ini dirancang dengan memperhatikan praktik terbaik SEO:
- **Tag Title & Meta Deskripsi:** Sudah dioptimalkan di `index.html` dengan kata kunci relevan tentang laundry express, laundry premium, kiloan, dan gratis antar-jemput.
- **Open Graph (OG) & Twitter Cards:** Tersemat lengkap untuk meningkatkan estetika tampilan ketika link website dibagikan ke media sosial.
- **Struktur Heading:** Mengikuti hierarki tag HTML5 semantik (`header`, `main`, `section`, `footer`, `h1`-`h4`) demi mempermudah dibaca oleh web crawler / robot pencari Google.

---

## 📄 Lisensi

Proyek ini dilindungi di bawah lisensi komersial/pribadi pemilik Getklin Laundry. Semua hak cipta atas logo dan konten dilindungi undang-undang.
