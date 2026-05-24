# RuangAman

Platform pelaporan dan edukasi cyberbullying berbasis web yang dikembangkan sebagai bagian dari penelitian skripsi. Website ini bertujuan untuk menyediakan wadah bagi korban cyberbullying agar dapat melaporkan kasus yang dialami secara aman dan anonim, serta memberikan edukasi mengenai cyberbullying kepada masyarakat.

## Latar Belakang

Tingginya angka kasus cyberbullying di Indonesia, khususnya di kalangan anak dan remaja, menjadi permasalahan serius yang perlu ditangani. Berdasarkan data dari Kementerian PPPA (2023), sekitar 45% anak dan remaja di Indonesia pernah mengalami setidaknya satu bentuk cyberbullying. Sayangnya, banyak korban yang enggan melapor karena rasa malu, takut, atau tidak tahu harus melapor ke mana.

RuangAman hadir sebagai solusi berupa platform berbasis web yang menggabungkan fitur pelaporan dengan konten edukasi dan informasi lembaga bantuan dalam satu tempat.

## Fitur Utama

- **Pelaporan Anonim** — Korban dapat melaporkan kasus cyberbullying tanpa harus mencantumkan identitas.
- **Formulir Multi-Step** — Proses pelaporan yang terstruktur dan mudah diikuti dengan 3 langkah sederhana.
- **Pusat Edukasi** — Kumpulan artikel tentang cyberbullying, jenis-jenisnya, dampak, dan cara menghadapinya.
- **Informasi Bantuan** — Daftar lembaga dan layanan bantuan resmi di Indonesia (KPAI, Sejiwa, Into The Light, Yayasan Pulih).
- **Dashboard Pengguna** — Pengguna terdaftar dapat melihat riwayat laporan dan mengelola profil.
- **Panel Admin** — Halaman admin untuk mengelola dan memantau laporan yang masuk.
- **Responsif** — Tampilan yang menyesuaikan di desktop, tablet, dan perangkat mobile.
- **Mode Gelap/Terang** — Mendukung tema gelap dan terang sesuai preferensi pengguna.

## Teknologi yang Digunakan

| Teknologi | Keterangan |
|-----------|------------|
| [Next.js](https://nextjs.org/) | Framework React untuk pengembangan web |
| [TypeScript](https://www.typescriptlang.org/) | Bahasa pemrograman dengan tipe statis |
| [Tailwind CSS](https://tailwindcss.com/) | Framework CSS utility-first |
| [shadcn/ui](https://ui.shadcn.com/) | Komponen UI yang dapat dikustomisasi |
| [Framer Motion](https://www.framer.com/motion/) | Library animasi untuk React |
| [Phosphor Icons](https://phosphoricons.com/) | Paket ikon yang fleksibel |

## Struktur Halaman

```
├── Halaman Publik
│   ├── Beranda (/)
│   ├── Tentang (/about)
│   ├── Edukasi (/education)
│   ├── Dukungan (/support)
│   ├── Lapor Insiden (/report)
│   ├── Kebijakan Privasi (/privacy)
│   └── Ketentuan Layanan (/terms)
│
├── Autentikasi
│   ├── Login (/login)
│   └── Registrasi (/register)
│
├── Dashboard Pengguna
│   ├── Dashboard (/dashboard)
│   ├── Riwayat Laporan (/dashboard/reports)
│   ├── Tersimpan (/dashboard/saved)
│   └── Profil (/dashboard/profile)
│
└── Admin (/admin)
```

## Cara Menjalankan

### Prasyarat

- Node.js versi 18 atau lebih baru
- npm (biasanya sudah terinstal bersama Node.js)

### Langkah-langkah

1. Clone repository ini

```bash
git clone https://github.com/hayfandyaryaw/RuangAman.git
cd RuangAman
```

2. Install dependencies

```bash
npm install
```

3. Jalankan development server

```bash
npm run dev
```

4. Buka browser dan akses `http://localhost:3000`

## Metodologi Pengembangan

Pengembangan website ini menggunakan metode **Waterfall** dengan tahapan sebagai berikut:

1. **Analisis Kebutuhan** — Mengidentifikasi kebutuhan fungsional dan non-fungsional sistem.
2. **Desain Sistem** — Merancang arsitektur, antarmuka, dan struktur navigasi website.
3. **Implementasi** — Mengimplementasikan desain ke dalam kode menggunakan teknologi yang telah ditentukan.
4. **Pengujian** — Melakukan pengujian menggunakan metode Black Box Testing.
5. **Pemeliharaan** — Perbaikan dan peningkatan berdasarkan hasil pengujian.

## Lisensi

Proyek ini dikembangkan untuk keperluan akademis (skripsi).

---

Dikembangkan oleh **hayfandyaryaw**
