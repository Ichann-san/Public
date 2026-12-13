export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL = 180 * FPS;
export const TEMPO = 1.18;
export const LEAD = 0.35;

export const frameAt = (sourceSeconds: number) =>
  sourceSeconds === 0 ? 0 : Math.round((sourceSeconds / TEMPO + LEAD) * FPS);

export const cast = {
  rina: { name: 'Rina', role: 'Keuangan pribadi', city: 'Bekasi', accent: '#C5F36A' },
  hendra: { name: 'Pak Hendra', role: 'Pembukuan klien', city: 'Yogyakarta', accent: '#A8CEFF' },
  sari: { name: 'Bu Sari', role: 'Keuangan usaha', city: 'Surabaya', accent: '#FFB78C' },
};
export type Person = keyof typeof cast;
export type Layout = 'hero' | 'portrait' | 'ledger' | 'number' | 'flow' | 'compare' | 'cast' | 'end';
type Row = [string, string];
export type Shot = {
  at: number;
  layout: Layout;
  label: string;
  title: string;
  detail: string;
  rows: Row[];
  person?: Person;
  value?: string;
};

function shot(at: number, layout: Layout, label: string, title: string, detail: string, rows: Row[] = [], person?: Person, value?: string): Shot {
  return { at, layout, label, title, detail, rows, person, value };
}

const chapters = [
  {
    id: 'Klip01Pembuka', name: 'Pembuka', shots: [
      shot(0, 'number', 'Masalah 01', 'Belum akhir bulan', 'Saldo rekening sudah menipis.', [['Saldo', 'Menipis']], 'rina', 'Rp'),
      shot(3.4, 'ledger', 'Masalah 02', 'Nota menumpuk', 'Pembukuan satu klien bisa punya banyak nota.', [['Biji kopi', 'Nota'], ['Susu', 'Nota'], ['Kemasan', 'Nota']], 'hendra'),
      shot(5.5, 'ledger', 'Masalah 03', 'Siapa belum bayar?', 'Tagihan gampang terlewat ketika catatan tersebar.', [['Pesanan katering', 'Belum lunas'], ['Rekap pelanggan', 'Perlu dicek']], 'sari'),
      shot(10.15, 'flow', 'Pencatatan manual', 'Catatan tersebar', 'Setiap nota menambah satu pekerjaan lagi.', [['Nota', '01'], ['Chat', '02'], ['Mutasi', '03']]),
      shot(15.38, 'hero', 'Ada cara yang lebih rapi', 'Satu buku keuangan', 'Catatan pribadi dan usaha dalam satu aplikasi desktop.', [['Akun', '01'], ['Transaksi', '02'], ['Laporan', '03']]),
    ],
  },
  {
    id: 'Klip02Kenalan', name: 'Kenalan dengan GnuCash', shots: [
      shot(20.12, 'hero', 'Kenalan', 'GnuCash', 'Aplikasi manajemen keuangan dan akuntansi untuk desktop.', [['Gratis', '01'], ['Sumber terbuka', '02']]),
      shot(26.08, 'cast', 'Tiga cerita', 'Kenalan dengan mereka', 'Rina, Pak Hendra, dan Bu Sari punya kebutuhan yang berbeda.'),
    ],
  },
  {
    id: 'Klip03Rina', name: 'Rina', shots: [
      shot(30.51, 'portrait', 'Cerita Rina', 'Nabung untuk DP mobil', 'Rina ingin tahu ke mana uang bulanannya pergi.', [], 'rina'),
      shot(36.0, 'number', 'Akhir bulan', 'Kok uang cepat habis?', 'Rina mulai memeriksa pengeluarannya.', [['Tujuan', 'DP mobil']], 'rina', 'Rp'),
      shot(41.48, 'ledger', 'Akun pribadi', 'Mulai dari satu buku', 'Rina memakai templat akun pribadi dan menambahkan akun yang dipakai sehari-hari.', [['Bank BCA', 'Bank'], ['Bank BNI', 'Bank'], ['GoPay', 'Dompet'], ['ShopeePay', 'Dompet']], 'rina'),
      shot(51.27, 'flow', 'Impor transaksi', 'Masukkan file mutasi', 'Unduh mutasi rekening, pilih berkas, lalu tinjau transaksi sebelum disimpan.', [['Unduh mutasi', '01'], ['Impor file', '02'], ['Tinjau', '03']], 'rina'),
      shot(56.9, 'ledger', 'Tinjauan impor', 'Periksa hasil pencocokan', 'Rina meninjau pengelompokan dan kemungkinan transaksi ganda.', [['Belanja harian', 'Cocok'], ['Transfer', 'Tinjau'], ['Kemungkinan ganda', 'Cek ulang']], 'rina'),
      shot(61.9, 'number', 'Transaksi terjadwal', 'Jadwalkan bayar kos', 'Gunakan jadwal untuk mencatat pengeluaran rutin.', [['Frekuensi', 'Bulanan'], ['Kategori', 'Biaya kos']], 'rina', '1×'),
      shot(65.9, 'compare', 'Rekonsiliasi', 'Cocokkan dua catatan', 'Bandingkan register GnuCash dengan rekening koran.', [['Register', 'Catatan'], ['Bank', 'Rekening koran']], 'rina'),
      shot(71.9, 'number', 'Selisih ditemukan', 'Biaya admin terlewat', 'Rina menemukan biaya bank yang belum dicatat.', [['Jenis transaksi', 'Biaya admin']], 'rina', 'Rp2.500'),
      shot(76.9, 'flow', 'Koreksi catatan', 'Tambahkan transaksinya', 'Setelah biaya admin dicatat, selisih rekonsiliasi menjadi nol.', [['Biaya admin', 'Rp2.500'], ['Catat di register', '✓'], ['Selisih', 'Rp0']], 'rina'),
      shot(80.85, 'compare', 'Budget vs Actual', 'Cek anggaran belanja', 'Realisasi belanja 25% lebih tinggi dari anggaran.', [['Anggaran', '100%'], ['Realisasi', '125%']], 'rina', '+25%'),
      shot(88.0, 'portrait', 'Hasil untuk Rina', 'Lebih paham pengeluaran', 'Sekarang Rina tahu pos mana yang perlu dikendalikan.', [], 'rina'),
    ],
  },
  {
    id: 'Klip04Hendra', name: 'Pak Hendra', shots: [
      shot(93.24, 'portrait', 'Cerita Pak Hendra', 'Klien baru, kedai kopi', 'Akuntan lepas di Yogyakarta menyiapkan pembukuan untuk kliennya.', [], 'hendra'),
      shot(99.68, 'ledger', 'Bagan akun', 'Susun akun kedai', 'Sesuaikan akun dengan kebutuhan kedai dan cek Neraca Saldo.', [['Penjualan kopi', 'Pendapatan'], ['Bahan baku', 'Beban'], ['Kas dan bank', 'Aset']], 'hendra'),
      shot(105.10, 'compare', 'Penutupan buku', 'Periksa akun Imbalance', 'Transaksi pembelian masih perlu ditempatkan di akun yang sesuai.', [['Sebagai', 'Imbalance'], ['Seharusnya', 'Bahan baku']], 'hendra'),
      shot(112.48, 'flow', 'Koreksi akun', 'Klasifikasi ulang pembelian', 'Pindahkan pencatatan ke Beban Bahan Baku.', [['Imbalance', 'Awal'], ['Bahan baku', 'Koreksi']], 'hendra'),
      shot(115.82, 'ledger', 'Transaksi duplikat', 'Void, dengan alasan', 'Pembatalan dicatat sehingga riwayat transaksi tetap dapat ditelusuri.', [['Status', 'Void'], ['Alasan', 'Duplikat'], ['Riwayat', 'Tersimpan']], 'hendra'),
      shot(125.38, 'ledger', 'Laporan Desember', 'Siapkan laporan klien', 'Buat Laba Rugi dan Neraca, lalu simpan laporan sebagai PDF.', [['Laba Rugi', 'PDF'], ['Neraca', 'PDF']], 'hendra'),
      shot(133.14, 'portrait', 'Hasil untuk Pak Hendra', 'Pembukuan lebih rapi', 'Laporan siap diserahkan kepada klien, tanpa biaya langganan aplikasi.', [], 'hendra'),
    ],
  },
  {
    id: 'Klip05Sari', name: 'Bu Sari', shots: [
      shot(137.66, 'portrait', 'Cerita Bu Sari', 'Pesanan Dapur Sari', 'Pemilik usaha katering di Surabaya menerima pesanan makan siang.', [], 'sari'),
      shot(143.65, 'number', 'Pesanan katering', 'Kotak makan siang', 'Pesanan pelanggan perlu diterbitkan sebagai faktur.', [['Pelanggan', 'Pesanan baru']], 'sari', '200'),
      shot(145.75, 'ledger', 'Piutang usaha', 'Buat dan posting faktur', 'Tetapkan jatuh tempo 30 hari, posting faktur, lalu simpan PDF.', [['Jumlah', '200 kotak'], ['Jatuh tempo', '30 hari'], ['Status', 'Posted']], 'sari'),
      shot(151.15, 'compare', 'Pembayaran sebagian', 'Baru dibayar separuh', 'Process Payment mencatat pembayaran dan menampilkan sisa piutang.', [['Sudah dibayar', '50%'], ['Sisa piutang', '50%']], 'sari'),
      shot(159.68, 'number', 'Hutang usaha', 'Tagihan pembelian beras', 'Bu Sari mencatat pembelian beras sebagai Bill.', [['Jenis', 'Tagihan pemasok']], 'sari', 'Rp3 juta'),
      shot(164.59, 'ledger', 'Bills Due', 'Pantau jatuh tempo', 'Lihat tagihan pemasok yang akan segera jatuh tempo.', [['Beras', 'Segera jatuh tempo'], ['Bahan lain', 'Terjadwal']], 'sari'),
      shot(169.35, 'portrait', 'Hasil untuk Bu Sari', 'Tahu siapa belum bayar', 'Sisa piutang dan tagihan bisa ditinjau dalam buku usaha.', [], 'sari'),
    ],
  },
  {
    id: 'Klip06Penutup', name: 'Penutup', shots: [
      shot(174.77, 'cast', 'Tiga kebutuhan, satu solusi', 'Lebih mudah mengelola', 'Pahami pengeluaran, rapikan pembukuan, dan pantau keuangan usaha.'),
      shot(188.58, 'flow', 'Dari catatan ke keputusan', 'Fitur dalam satu buku', 'Pilih fitur yang sesuai untuk kebutuhan pribadi atau usaha kecil.', [['Transaksi', '01'], ['Rekonsiliasi', '02'], ['Anggaran & laporan', '03'], ['Faktur & tagihan', '04']]),
      shot(199.23, 'hero', 'Kebiasaan yang lebih baik', 'Kenali keuanganmu', 'Mulai dengan mencatat, lalu lihat bagaimana uang digunakan.', [['Catat', '01'], ['Tinjau', '02'], ['Rencanakan', '03']]),
      shot(205.69, 'end', 'Gratis dan sumber terbuka', 'GnuCash', 'Akuntansi buat siapa aja.'),
    ],
  },
];

export const clips = chapters.map((chapter, index) => ({
  ...chapter,
  from: frameAt(chapter.shots[0].at),
  end: index + 1 < chapters.length ? frameAt(chapters[index + 1].shots[0].at) : TOTAL,
}));
export type Clip = typeof clips[number];
