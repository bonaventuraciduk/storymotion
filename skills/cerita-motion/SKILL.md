---
name: cerita-motion
description: Buat atau revisi animasi pendek cat air 2.5D dengan parallax dan komedi kartun 3D di Blender, termasuk gaya aksi Dunia Roy dengan tokoh baru. Gunakan untuk membuat karakter contoh, menata gerak dan suara, merender MP4, atau memeriksa loop animasi.
---

# Cerita Motion

Bekerja dalam bahasa pengguna. Utamakan aset, format, dan durasi yang mereka pilih. Bedakan permintaan contoh, revisi, dan film baru. Jika diminta ide saja, berikan ide. Jika diminta film baru, sesuaikan adegan dan akting dengan cerita sebelum mengekspor.

- Untuk dongeng, lukisan, atau foto referensi ilustrasi, baca [cat air](references/watercolor.md). Contoh Piko berdurasi 10 detik, 16:9, 24 fps.
- Untuk komedi fisik, loop vertikal atau gaya Dunia Roy, baca [kartun 3D](references/cartoon-3d.md). Contoh Bimo berdurasi 3 detik, 9:16, 24 fps. Terapkan teknik komedi dengan tokoh pengguna atau tokoh baru. Paket hanya berisi contoh orisinal.
- Jika pengguna meminta gaya lain, jelaskan bagian yang perlu disesuaikan. Kedua contoh berdiri sendiri tanpa plugin eksternal.

## Produksi

1. Tentukan aksi utama, reaksi dan pose penutup. Tandai waktu untuk kontak, perubahan ekspresi dan suara. Bila ada dialog, tentukan waktunya sebelum memoles mulut dan subtitle.
2. Kerjakan salinan di folder proyek pengguna. Untuk menjalankan demo, panggil `python "<folder skill>/scripts/studio.py" demo MODE --out FOLDER_BARU`. Untuk karya baru, salin isi `assets/MODE` ke folder kerja baru lalu ubah sumber sesuai panduan mode. Perintah `doctor MODE` memeriksa lokasi program. Gunakan `--blender` jika Blender ada di luar PATH.
3. Lihat frame awal, kontak, dan akhir sebelum render penuh. Periksa perpotongan, kaki bergeser, arah tatapan, tumpuan, dan batas gambar. Koreksi gerak yang terlepas dari benda yang dipegang.
4. Periksa hasil dengan FFprobe. Cocokkan fps, dimensi, durasi, trek suara, dan jumlah frame. Untuk loop, cek dua putaran dan urutan empat frame yang melintasi sambungan. Sebutkan pengecekan yang belum dilakukan.
5. Berikan MP4 dan lokasi berkas yang dapat diedit. Jaga hasil lama, jangan sertakan kunci, rekaman pribadi, atau direktori dependensi saat membuat paket berbagi.
