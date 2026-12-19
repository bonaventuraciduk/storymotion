# Komedi kartun 3D

Gunakan siluet yang mudah dikenali di ponsel, properti besar, aksi yang dapat dibaca tanpa dialog dan jeda singkat sebelum reaksi. Ambil pola akting dari komedi Dunia Roy. Buat tokoh dan latar yang sesuai cerita baru.

## Bimo dan Bola

Di salinan `assets/cartoon-3d`, jalankan Blender 4.5 LTS dalam sesi terpisah. Skrip membangun scene kosong di proses latar. Gunakan nama folder keluaran baru setiap kali menjalankan generator.

```sh
blender -b --factory-startup --python-exit-code 1 -P bimo.py -- pose 50 still
blender -b --factory-startup --python-exit-code 1 -P bimo.py -- take01 100
```

Argumen 50 memberi pratinjau separuh resolusi, 100 menghasilkan 1080 × 1920. Mode still menghasilkan frame 14. Untuk 72 frame contoh, jalankan `python "<folder skill>/scripts/studio.py" encode cartoon-3d --out take01` untuk membuat audio benturan dan MP4. Di Blender buka Bimo.blend dan pilih kamera dengan Numpad 0. Gunakan Workbench dengan warna Object. Simpan revisi manual dengan nama baru.

## Ubah adegan

- Bimo memakai hierarki objek berinduk. Sesuaikan warna, bentuk kepala, properti, sudut kamera dan siluet. Untuk lengan berjari atau jalan kompleks, gunakan armature dengan kontrol kaki dan tangan. Jangan menimpa rig milik pengguna dengan generator Bimo.
- Tiga benturan terjadi pada frame Blender 13, 37, 61. Waktu audio adalah (frame Blender − 1) / fps. Ubah fungsi `encode` bila waktu benturan berubah. Untuk adegan lain gunakan audio sesuai cerita.
- Gerakkan mata 2–3 frame lebih awal daripada kepala. Beri ancang-ancang 3–6 frame dan jeda reaksi 4–8 frame sesuai berat benda. Cek kontak satu frame sebelum, saat dan sesudah benturan. Ukur letak ujung benda pada pose tertekan. Pada Bimo, tinggi bola mengikuti tinggi topi dan radius bola.
- Jika tokoh berbicara, tentukan durasi berdasarkan audio. Kunci mulut pada M, B, P, dan cek jeda. Tambahkan subtitle sekali setelah render bersih. Remotion boleh dipakai jika proyek memiliki komposisi React. Konversikan frame Blender 1 menjadi frame komposisi 0.
- Loop 3 detik pada 24 fps memakai frame 1 sampai 72, dengan pose 73 sebagai acuan awal berikutnya. Cek sambungan 71, 72, 1, 2. Periksa arah, kecepatan, pose dan bunyi. Untuk episode lebih panjang, sesuaikan durasi, gerak, kamera, audio dan pemeriksaan. Hindari mengulang klip contoh sebagai pengisi.
