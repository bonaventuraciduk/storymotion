# storymotion

A multi-style Codex skill for creating animated stories with 2.5D watercolor illustrations and stylized 3D cartoons. Includes original characters, reusable templates, and automated rendering.

## Cerita Motion (`$cerita-motion`)

Satu skill Codex untuk membuat animasi pendek bergaya cat air 2.5D dan komedi kartun 3D. Mulai dari dua karakter contoh, ubah adegannya, lalu render MP4 di komputer sendiri.

![Piko menangkap bintang di hutan dan Bimo menunggu bola di pantai](preview/cover.jpg)

| Contoh video | Teknik yang bisa dipelajari | Format demo |
| --- | --- | --- |
| [Piko menangkap bintang](preview/Piko.mp4) | Kepala, badan dan ekor terpisah, parallax hutan, partikel cahaya, musik sintetis | 10 detik · 1280 × 720 · 24 fps |
| [Bimo dan bola](preview/Bimo.mp4) | Animasi Blender, tiga pantulan, reaksi bertahap, efek bunyi dan sambungan loop | 3 detik · 540 × 960 · 24 fps |

Piko adalah panda merah dalam ilustrasi cat air. Bimo adalah penguin dengan topi kuning. Contoh 3D menerapkan teknik komedi visual ala Dunia Roy dengan model, latar, dan suara baru. Paket ini tidak memuat karakter, rig atau rekaman asli seri tersebut.

## Apa yang perlu dipasang?

| Kebutuhan | Program |
| --- | --- |
| Memakai skill lewat percakapan | Codex dan folder [cerita-motion](skills/cerita-motion/SKILL.md) |
| Kedua demo | Python 3.10+, FFmpeg dengan libx264 dan AAC, FFprobe |
| Cat air | Node.js 22 dan npm. Skrip memasang @napi-rs/canvas dari lockfile di salinan kerja |
| Kartun 3D | Blender 4.5 LTS dengan Workbench. Blender membawa modul bpy sendiri |

Tidak ada plugin, akun layanan suara, atau API key yang wajib untuk demo. Koneksi internet diperlukan untuk mengunduh dependensi npm jika belum tersedia. Demo juga bisa dijalankan tanpa Codex.

ImageGen dapat membantu membuat atlas baru, Blender MCP untuk mengedit adegan secara interaktif, dan ElevenLabs untuk sulih suara. Remotion dan HyperFrames bisa digunakan dalam proyek lanjutan untuk grafis dan teks. Keduanya di luar template bawaan.

## Coba dari terminal

Ekstrak ZIP atau clone repo. Buka terminal di folder yang berisi README ini. Gunakan `python3` sebagai pengganti `python` jika perlu. Pilih salah satu mode. Perintah doctor memeriksa keberadaan program di PATH. Gunakan direktori keluaran yang belum ada.

### Piko

```sh
python skills/cerita-motion/scripts/studio.py doctor watercolor
python skills/cerita-motion/scripts/studio.py demo watercolor --out karya/piko
```

Buka `karya/piko/Piko-720p.mp4`. Ubah gerak di `piko.js`, musik di `music.js`, atau ikuti [panduan cat air](skills/cerita-motion/references/watercolor.md) untuk mengganti karakter. Wajah Piko dilukis pada satu bagian kepala. Ekspresi baru perlu gambar tambahan.

### Bimo

```sh
python skills/cerita-motion/scripts/studio.py doctor cartoon-3d
python skills/cerita-motion/scripts/studio.py demo cartoon-3d --out karya/bimo
```

Jika Blender belum ada di PATH, tambahkan `--blender "lokasi/file/blender"` pada kedua perintah. Di Windows arahkan ke blender.exe. Buka `karya/bimo/render/Bimo.mp4` atau edit `karya/bimo/render/Bimo.blend`. Baca [panduan kartun 3D](skills/cerita-motion/references/cartoon-3d.md) untuk mengubah model dan gerak.

Kedua perintah demo menerima `--full` untuk render 1080p. Pengujian dilakukan di Windows dengan Node.js 22, Python 3.10 dan Blender 4.5.18. macOS dan Linux belum diuji.

## Pasang di proyek Codex

Ganti `../film-saya` dengan folder proyek tujuan.

```sh
python skills/cerita-motion/scripts/studio.py install --out ../film-saya
```

Installer menyalin skill ke `.agents/skills/cerita-motion` di proyek tujuan. Ia berhenti jika folder skill sudah ada. Buka proyek itu di sesi Codex baru lalu coba salah satu prompt berikut.

> $cerita-motion Pakai mode watercolor. Buat adegan 10 detik saat Piko mengejar kunang-kunang. Saat hinggap di tangannya, seluruh hutan menyala. Render MP4 horizontal dengan musik.

> $cerita-motion Pakai mode cartoon-3d. Buat loop vertikal Bimo 3 detik. Ganti bola dengan jeruk dan buat Bimo makin kaget setiap kali jeruk memantul. Kirim MP4 dan file Blender.

> $cerita-motion Gunakan karakter yang saya lampirkan. Buat komedi 3D 12 detik tentang payung yang terbuka terbalik. Tunjukkan pose utama dan tentukan kapan efek suaranya masuk.

Demo memiliki adegan dan waktu yang sudah diprogram. Saat menggunakan prompt, Codex menyesuaikan kode serta aset di salinan kerja. Mengganti nama file gambar saja belum cukup untuk menyesuaikan bagian tubuh atau titik putar.
