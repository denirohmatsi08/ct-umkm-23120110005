# 06 · Refleksi: Blueprint vs Realisasi

**Minggu:** PAS−1 · **Dinilai di:** PAS, kriteria *Refleksi gap* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Evaluation.** Blueprint PTS adalah tebakan terbaikmu sebelum membangun. Refleksi membandingkan tebakan itu dengan kenyataan: apa yang berubah, kenapa, dan apa yang kamu pelajari dari perubahan itu.

## 1. Yang harus ada

- [ ] **Tabel gap minimal 3 baris.** Setiap baris menyebut bagian blueprint (file `02`, `03`, atau `04` dan bagiannya), rencana di PTS, realisasi di PAS, alasan berubah, dan bukti (commit, kasus uji, atau entri journal).
- [ ] **Minimal 2 pelajaran**, masing-masing menyebut pilar CT dan baris gap atau kasus uji yang menjadi dasarnya.
- [ ] **Minimal 2 kesalahan AI**, masing-masing dengan kode entri dari `prompt-journal.md`, apa salahnya, dan bagaimana kamu mengetahuinya.
- [ ] **Minimal 2 hal yang akan kamu lakukan berbeda** kalau mengulang proyek ini. Setiap hal menyebut sesuatu yang **khas kasusmu** (data, atribut, fitur, atau kejadian tertentu), bukan saran umum seperti "mulai lebih awal" atau "lebih sering menguji".

## 2. Cara mengerjakan

1. Buka `02`, `03`, dan `04` versi PTS: di halaman **Releases**, klik nama tag `v-pts` untuk melihat isi repo pada saat rilis itu. Bandingkan dengan aplikasi yang sekarang berjalan.
2. Cari perubahan di tiga tempat: atribut yang ditambah atau dibuang, langkah algoritma yang berubah, dan fitur yang ternyata dikerjakan dengan cara lain.
3. Untuk setiap perubahan, tulis **kenapa** dengan kejadian nyata: kasus uji yang gagal, masukan pemilik, atau keterbatasan HP. "Ternyata lebih baik" bukan alasan.
4. Pelajaran ditulis spesifik. "Saya belajar banyak tentang JavaScript" tidak bisa diperiksa. "Pseudocode yang benar tidak menjamin kode benar; U03 gagal karena kode menjumlahkan, bukan MAKS" bisa diperiksa.
5. Kalau tidak ada yang berubah sama sekali, itu tanda kamu belum menguji cukup keras. Kembali ke `05` dulu.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Kode J03 dan J07 merujuk ke entri journal contoh; J03 ditulis lengkap di `prompt-journal.md`.

### Gap blueprint vs realisasi

| ID | Bagian blueprint | Rencana (PTS) | Realisasi (PAS) | Mengapa berubah | Bukti |
|---|---|---|---|---|---|
| G1 | `03` 5.2, `TIKET.status` | `menginap`, `siap`, `diambil` | Ditambah `batal` | Saat uji coba, satu pelanggan membatalkan servis mesin. Kalau tiketnya dihapus, jam yang dikembalikan tanpa servis tidak tercatat. | commit `<hash>` |
| G2 | `04` FW1, input `ciriJam` | Teks bebas | Tiga pilihan cepat (analog/digital, warna, tali) ditambah teks bebas | Saat uji di HP, mengetik ciri jam adalah langkah paling lama dalam membuat tiket. | commit `<hash>`, uji U01 diulang |
| G3 | `03` 5.2, `JENIS_PEKERJAAN.estimasiHari` | Angka tetap di kode | Bisa diubah di halaman Pengaturan | Saat uji coba di kios, Pak Darto minta estimasi servis mesin bisa dinaikkan menjadi 6 hari kalau suku cadangnya harus dipesan dulu. Dengan angka tetap di kode, permintaan itu hanya bisa dipenuhi lewat saya. | commit `<hash>` |

### Yang saya pelajari

1. **Abstraction (G3):** estimasi mesin 4 hari kerja berasal dari 5 tiket saja (P2), dan permintaan Pak Darto menunjukkan angka itu memang berubah-ubah. Angka aturan seperti ini disimpan sebagai data yang bisa diubah pemilik, bukan ditanam di kode.
2. **Algorithm Design (U03):** pseudocode yang benar tidak menjamin kode benar. Uji tangan yang saya lakukan di `04` perlu diulang terhadap kode, bukan hanya terhadap pseudocode.

### Yang AI salah

| Entri | Apa salahnya | Bagaimana saya tahu |
|---|---|---|
| J03 | Nomor tiket dibuat dari panjang daftar, sehingga nomor lama dipakai ulang setelah ada tiket yang dihapus. | Menjalankan kode AI di Node.js: setelah D-002 dihapus, tiket baru diberi nomor D-003 yang sudah ada. |
| J07 | Kode AI menjumlahkan `estimasiHari` semua pekerjaan, padahal blueprint memakai MAKS. | Kasus uji U03 gagal: janji keluar Selasa, seharusnya Senin. |

### Kalau mengulang

1. Saat menyalin 20 tiket di PTS−4, menanyakan ke Pak Darto apakah pernah ada servis yang dibatalkan. Dengan begitu status `batal` (G1) sudah ada di model data sejak `03`.
2. Mengamati lebih banyak tiket servis mesin sebelum menetapkan `estimasiHari` = 4, karena dari 20 tiket hanya 5 yang pekerjaan mesin (P2).

## 4. Cek sebelum commit

- [ ] Ada minimal 3 baris gap, masing-masing dengan alasan berupa kejadian nyata dan bukti.
- [ ] Ada minimal 2 pelajaran, masing-masing menyebut pilar CT dan dasarnya (G atau U).
- [ ] Ada minimal 2 kesalahan AI dengan kode entri yang benar-benar ada di `prompt-journal.md`.
- [ ] Ada minimal 2 hal yang akan kulakukan berbeda, masing-masing khas kasusku.

## 5. Isianmu

### A. Gap Blueprint vs Realisasi

| No | Bagian | Rencana di Blueprint (`v-pts`) | Realisasi di Aplikasi (`v-pas`) | Alasan Perubahan / Pelajaran |
|---|---|---|---|---|
| 1 | Penyimpanan data | Menggunakan skema entitas `MEMBER` dan `CHECK_IN` secara terpisah di `03-pattern-abstraction.md` | Disimpan dalam satu objek JSON (`members` dan `checkIns`) di `localStorage` lewat `js/storage.js` dengan fitur Ekspor/Impor JSON bawaan starter | Format JSON memudahkan cadangan dan pemulihan dua daftar data sekaligus tanpa backend/database |
| 2 | Validasi & status awal | Status aktif member (`FW1`/`FW2`) dicek berdasarkan tanggal acuan saat perhitungan dilakukan | Di `js/app.js`, `FW1` langsung menghitung `statusAktif` awal terhadap tanggal hari ini (`new Date()`), sedangkan `FW2` memungkinkan pengecekan dengan `tanggalAcuan` bebas | Mencegah data member baru tampil tanpa status yang jelas sebelum dicek ulang |
| 3 | Pengujian aplikasi | Mengacu pada skenario kasus tepi `K1`–`K7` di `04-algorithm.md` secara teoritis | Diuji langsung di link live Netlify (`U01`–`U06`), termasuk uji muat ulang halaman dan tutup–buka browser | Pengujian di browser nyata memastikan data `localStorage` benar-benar persisten dan tampilan mudah dipakai di HP |

### B. Pelajaran Utama

1. **Memisahkan penyimpanan dan logika tampilan itu penting.** Dengan menaruh pembacaan/penulisan `localStorage` di `js/storage.js` dan interaksi form di `js/app.js`, perubahan alur `FW1`–`FW3` jadi lebih rapi dan mudah dilacak saat ada bug.
2. **Blueprint di awal sangat mempermudah pengujian.** Karena kasus tepi (`K1`, `K4`, `K5`, `K6`) sudah dirumuskan di `04-algorithm.md`, penyusunan tabel uji `U01`–`U06` dan validasi input kosong/kedaluwarsa di `05-testing.md` bisa dilakukan jauh lebih terarah.

### C. Kesalahan AI yang Ditemukan dan Dikoreksi

1. **Kode entri `J03` (sesuaikan):** AI sempat memberi saran/format yang kurang pas dengan aturan tabel atau struktur `docs/` di repo, sehingga dikoreksi agar kembali sesuai `03-pattern-abstraction.md` dan `04-algorithm.md`.
2. **Kode entri `J06` (sesuaikan — fase PAS):** Saat menyiapkan `docs/05-testing.md`, AI sempat membuat draf hasil aktual seolah sudah dijalankan, padahal instruksi mewajibkan pengujian di link live Netlify terlebih dahulu. Draf dikoreksi dan diverifikasi langsung di situs live sebelum ditandai `Lulus`.

### D. Dua Hal yang Akan Dilakukan Berbeda (Khas Kasus Gym)

1. **Validasi perpanjangan masa aktif otomatis:** Di aplikasi sekarang, operator harus mengecek atau memperbarui tanggal secara manual. Ke depannya saya akan menambahkan tombol *Perpanjang 30 Hari* pada daftar member agar staf front desk gym tidak salah hitung tanggal berakhir.
2. **Pembedaan visual yang lebih tegas saat check-in kedaluwarsa:** Saat member `Kedaluwarsa` (`MBR-002`) melakukan check-in (`CHK-012`), status peringatan sudah muncul di teks notifikasi. Untuk penggunaan nyata di meja resepsionis yang ramai, baris member kedaluwarsa sebaiknya diberi warna latar merah mencolok agar langsung terlihat tanpa harus membaca seluruh teks.