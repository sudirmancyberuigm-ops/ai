# Kuis Edukasi Anak

Kuis edukasi dalam Bahasa Indonesia untuk siswa SD. Pemain memilih kategori
(Matematika, Bahasa Indonesia, atau IPA) dan tingkat kesulitan (Mudah, Sedang,
Sulit), lalu menjawab 10 soal secara berurutan. Setiap soal memiliki timer, dan
jawaban benar diberi poin plus bonus waktu. Skor terbaik untuk setiap
kombinasi kategori & tingkat disimpan secara lokal di peramban (localStorage).

Game ini dibuat sebagai situs statis murni: HTML, CSS, dan JavaScript modern
(ES Modules). Tidak ada proses build, tidak ada framework, dan tidak ada
dependensi runtime. Cukup buka `index.html` atau deploy folder ini ke layanan
static hosting favoritmu.

## Fitur

- 3 kategori: Matematika, Bahasa Indonesia, IPA
- 3 tingkat kesulitan: Mudah, Sedang, Sulit
- 90+ soal siap pakai (10 soal per ronde, dipilih acak)
- Timer per soal dengan indikator "urgent" saat waktu hampir habis
- Papan skor terbaik otomatis per kombinasi kategori & tingkat
- Efek suara via Web Audio API (tanpa file audio eksternal)
- Tombol bisu (mute) yang preferensinya disimpan di localStorage
- Tampilan responsif ramah anak, nyaman dipakai di layar HP mulai 320px

## Cara Bermain

1. Buka halaman utama.
2. Pilih kategori dan tingkat kesulitan di layar mulai.
3. Tekan tombol **Mulai**. Kamu akan mengerjakan 10 soal berturut-turut.
4. Klik salah satu dari 4 pilihan jawaban sebelum waktu habis. Jawaban benar
   memberi skor lebih banyak jika kamu menjawab cepat.
5. Di layar hasil akhir, kamu bisa memilih **Main Lagi** atau **Ganti
   Kategori** untuk kembali ke layar mulai.

## Menjalankan Lokal

Karena ini situs statis tanpa build step, kamu bisa menjalankannya dengan dua
cara:

1. **Klik dua kali `index.html`.** Peramban modern akan langsung membuka
   halaman. Beberapa peramban membatasi `file://` untuk ES modules, jadi kalau
   ada masalah, gunakan cara kedua.
2. **Jalankan static server sederhana.** Dari root proyek:

   ```bash
   python3 -m http.server 8000
   ```

   Lalu buka `http://localhost:8000/` di peramban.

## Deploy

### GitHub Pages

1. Push repositori ini ke GitHub (branch `main`).
2. Masuk ke **Settings -> Pages**.
3. Di bagian **Build and deployment -> Source** pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu beberapa menit; URL `https://<user>.github.io/<repo>/` akan aktif.

### Netlify

- **Drag-and-drop:** buka [app.netlify.com/drop](https://app.netlify.com/drop)
  lalu seret folder proyek ke halaman tersebut.
- **Connect repo:** klik **Add new site -> Import an existing project**, pilih
  repositori GitHub kamu. Isi konfigurasi:
  - Build command: *(kosongkan)*
  - Publish directory: `.`
  Klik **Deploy site**. Selesai.

### Vercel

1. Klik **Add New... -> Project** di dashboard Vercel.
2. Import repositori GitHub.
3. Pilih **Framework Preset: Other**.
4. Build command: *(kosongkan)*
5. Output directory: `.`
6. Klik **Deploy**.

## Struktur Proyek

```
.
|-- index.html              Markup 3 layar (mulai / kuis / hasil)
|-- css/
|   `-- styles.css          Tema ramah anak, responsif 320px+
|-- js/
|   |-- main.js             Titik masuk (wiring DOM - lihat FEAT-002)
|   |-- audio.js            Efek suara Web Audio API
|   |-- storage.js          Wrapper localStorage
|   `-- data/
|       `-- questions.js    Bank soal (90+ soal, 3 kategori x 3 tingkat)
|-- scripts/
|   |-- verify.sh           Skrip verifikasi syntax + smoke test
|   `-- smoke.mjs           Uji DOM + jumlah soal via jsdom
|-- README.md
`-- .gitignore
```

## Verifikasi

Untuk menjalankan pemeriksaan otomatis:

```bash
npm install --no-save jsdom   # sekali saja, agar smoke test DOM berjalan penuh
bash scripts/verify.sh
```

Skrip akan menjalankan `node --check` pada semua file JS, menjalankan static
server sementara, dan mengeksekusi `scripts/smoke.mjs` untuk memastikan semua
id DOM penting ada dan bank soal memenuhi jumlah minimum (>= 90 soal).

## Lisensi

MIT.
