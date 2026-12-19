# Cat air 2.5D

Di salinan folder `assets/watercolor`, jalankan perintah ini.

```sh
npm ci --ignore-scripts --no-audit --no-fund
node music.js
node piko.js 960 0 2.8 4.2 6.9 7.24 9.95
node piko.js 1920 movie
```

Perintah ketiga membuat PNG. Terakhir membuat MP4. Gunakan lebar 1280 untuk tes, 3840 untuk ekspor 4K. Aset raster tetap memiliki resolusi sumber. Gunakan nama keluaran baru untuk versi berikutnya.

## Ganti tokoh atau aksi

- Periksa `piko.png` sebagai contoh atlas transparan. Untuk tokoh baru, persiapkan kepala, badan tanpa kepala, dan ekor atau aksesori sebagai kepingan terpisah. Jika tersedia, alat gambar dapat membuat atlas dengan panduan berikut.

> Lukisan cat air bertekstur kertas. Buat tiga potongan terpisah pada PNG transparan persegi. Kepala utuh tampak depan di tengah atas. Di kiri bawah letakkan tubuh sampai kaki tanpa kepala. Di kanan bawah letakkan ekor terpisah. Sisakan celah di semua sisi, tanpa tulisan atau bayangan lantai. Pertahankan warna dan siluet referensi.

- Ukur kembali batas bagian pada PNG baru. Di `piko.js`, ubah pemeriksaan dimensi dan panggilan `drawImage(rig, sx, sy, sw, sh, dx, dy, dw, dh)`. Empat nilai pertama memilih sumber, empat sisanya menempatkan gambar relatif ke sendi. Kepala Piko memakai dua potongan untuk menghindari ujung ekor. Pusat putar badan ada di kaki, ekor di pangkal, dan kepala dekat hidung.
- Piko mempunyai ekspresi yang dilukis permanen. Untuk akting bangun tidur, sediakan tiga kepala dengan posisi hidung identik atau layer kelopak terpisah. Tahan mata tertutup, buka sebagian selama 3–5 frame, lalu arahkan pandangan ke sumber cahaya. Pisahkan tangan dan prop jika ada genggaman. Jangan mengubah skala seluruh ilustrasi untuk mensimulasikan kedipan.
- Ubah `lean`, `angle`, `stretch`, `hop` dan jalur `sx/sy` di `frame(t)`. Saat menangkap benda, pindahkan titik acuannya dari koordinat dunia ke tangan agar tidak meluncur. Gerakkan ekor sedikit setelah kepala. Pertahankan kaki pada tanah selama napas.
- Untuk opening lentera, susun tidur 0–2 dtk, kedatangan bintang 2–4, bangun 4–6, lentera menyala 6–8 dan kamera mundur 8–10. Gambar lentera mati dan nyala pada titik gantung yang sama, lalu lapisi cahaya di bulu dan tanah. Bedakan gerak hutan, karakter dan daun depan memakai `bgH`, `zoom` dan `fw`.
- Sesuaikan not dan efek di `music.js` dengan detik kontak. Jika durasi berubah, ubah panjang audio, fade akhir, jumlah frame di `piko.js` dan pemeriksaan hasil yang terkait. Jalankan skrip langsung untuk durasi khusus karena pemeriksa demo mengharapkan 240 frame.
