# GnuCash — Kemudahan Manajemen Keuangan

Rencana produksi Kelompok 9 · Rekayasa Kebutuhan

**Format:** iklan penjelasan vertikal, 1080 × 1920, 30 fps, sekitar 3 menit. Berangkat dari `Script Story.pdf` dan `voice over.wav`. Pertahankan narasi Indonesia, dengan perubahan tempo yang menjaga nada suara. Pakai pola potong langsung dan pergantian tiga tokoh dari iklan sebelumnya sebagai referensi ritme. Bangun semua visual melalui kode.

| Klip | Perkiraan durasi | Isi dan gambar |
| --- | ---: | --- |
| 01 — Pembuka | 17,40 detik | Saldo menipis, nota menumpuk, dan pelanggan yang belum membayar. Potongan singkat menunjukkan masalah tiap tokoh. |
| 02 — GnuCash | 8,80 detik | Kenalkan aplikasi dan ketiga tokoh lewat judul bergerak, ilustrasi buku besar, dan kartu peran. |
| 03 — Rina | 53,17 detik | Akun pribadi, impor berkas mutasi, pencocokan dan deteksi duplikat, jadwal kos, rekonsiliasi Rp2.500, lalu anggaran vs realisasi +25%. |
| 04 — Pak Hendra | 37,63 detik | Bagan akun kedai kopi, neraca saldo, koreksi akun Imbalance, void dengan alasan, serta laporan Desember. |
| 05 — Bu Sari | 31,47 detik | Pesanan 200 kotak, faktur 30 hari, pembayaran sebagian, tagihan beras Rp3.000.000, dan pemantauan jatuh tempo. |
| 06 — Penutup | 31,53 detik | Satukan tiga manfaat dan akhiri dengan GnuCash, `gnucash.org`, serta ajakan mencatat pengeluaran hari ini. |

Waktu final mengikuti jeda narasi. Setiap klip memuat beberapa potongan yang mengikuti perubahan gagasan. Padukan karakter balok orisinal dari RobMotion dengan diagram dan angka yang mudah dibaca. Ilustrasi menggambarkan alur kerja tanpa menirukan layar aplikasi. Pembayaran diilustrasikan sebagai pencatatan.

**Produksi.** Catat ritme referensi dengan rea-video. Siapkan Remotion dan daftar shot dengan waktu narasi. Buat pratinjau dan periksa satu frame dari setiap potongan. Render enam MP4 dengan parameter seragam secara terpisah. Periksa jumlah frame, audio, dan hasil visual sebelum menyatukan klip dengan FFmpeg. Periksa lagi durasi serta kelancaran audio pada hasil gabungan.

**Temuan referensi.** Analisis lokal rea-video mendeteksi pergantian Rina → Hendra pada 00:03,417, Hendra → Sari pada 00:05,542, serta Sari → penutup pada 00:08,792. Versi baru memakai urutan dan potongan langsung yang sama sebagai dasar, dengan 36 adegan berbasis naskah. Kecepatan audio 1,18× menghasilkan narasi sekitar 2:58 dan memberi ruang singkat untuk masuk dan keluar.
