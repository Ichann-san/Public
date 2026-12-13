# Video GnuCash

Iklan penjelasan vertikal berdurasi 03:00. Narasi bersumber dari `../voice over.wav`. `../VIDEO.md` mencatat rencana produksi dan temuan ritme dari rea-video. Animasi, judul, dan ilustrasi transaksi dibangun di Remotion. Enam gambar karakter dirender dari rig avatar RobMotion by Ridwan Tamami yang disertakan pengguna. Plus Jakarta Sans digunakan sesuai lisensi SIL OFL yang ada di `public/fonts`.

## Pratinjau dan edit

Jalankan `npm run dev` dari folder ini. Pilih **GnuCash** untuk pratinjau penuh atau pilih satu klip di folder **Klip**. Edit daftar adegan, isi kartu, dan waktu sumber di `src/story.ts`. `src/Video.tsx` mengatur animasi dan tata letak. `src/Portrait.tsx` mengatur avatar.

## Render per klip

Node.js, FFmpeg, dan FFprobe diperlukan. Setelah `npm ci`, gunakan langkah di bawah. Lewati render avatar bila gambar sudah tersedia di `public/portraits`.

```powershell
node scripts/produce.mjs portraits
node scripts/produce.mjs qa
node scripts/produce.mjs clips
node scripts/produce.mjs join
```

`qa` menyimpan satu gambar per adegan. `clips` merender enam klip terpisah dengan bagian narasi masing-masing. `join` memeriksa setiap klip sebelum menyatukan gambar sesuai urutan dengan satu trek master narasi. Gunakan direktori hasil baru atau arsipkan render yang lama sebelum merender ulang setelah perubahan. Satu klip bisa dipilih dengan menambahkan ID, misalnya `node scripts/produce.mjs clips Klip03Rina`.

Untuk menyiapkan ulang narasi dari berkas sumber, gunakan:

```powershell
ffmpeg -i '../voice over.wav' -af 'atempo=1.18,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000,adelay=350,apad=whole_len=8640000,atrim=end_sample=8640000' -ar 48000 -ac 1 -c:a pcm_s16le public/audio/narration.wav
```
