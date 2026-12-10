# 01 · Data Lapangan

**Minggu:** PTS−4 · **Dinilai di:** PTS, kriteria *Pattern & data lapangan* (15 poin, bersama bagian pola di `03`)

> [!TIP]
> **Pilar CT yang dilatih: Pattern Recognition.** Pola hanya bisa ditemukan dari data yang nyata. Minggu ini kamu mengumpulkan bahan mentahnya: kejadian, angka, dan kutipan. Kamu belum menyimpulkan apa-apa; menghitung pola dilakukan di `03`.

## 1. Yang harus ada

Pilih **satu jalur**. Minimum terpenuhi kalau satu jalur lengkap. Dua jalur yang sama-sama setengah jadi (misalnya 2 narasumber dan 10 transaksi) **tidak** memenuhi minimum.

**Jalur A: minimal 3 narasumber**

- [ ] 3 orang berbeda (kode `N1`, `N2`, `N3`) yang benar-benar terlibat dengan jenis UMKM kasusmu: pemilik, karyawan, atau pelanggan tetap.
- [ ] Setiap narasumber menjawab **minimal 5 pertanyaan** tentang kejadian yang sudah terjadi (bukan pendapat atau rencana).
- [ ] Setiap narasumber punya **minimal 1 kutipan langsung**.

**Jalur B: minimal 20 data transaksi**

- [ ] **20 baris** transaksi nyata (kode `T01` sampai `T20`), dari catatan pemilik (dengan izin) atau dari pengamatanmu langsung.
- [ ] Setiap baris punya **minimal 5 kolom** terisi.

**Kedua jalur**

- [ ] Bagian "Sumber dan izin" terisi: dari mana data didapat, bagaimana caranya, dan izin yang diberikan.
- [ ] **Minimal 3 temuan awal**, masing-masing menyebut kode buktinya (misalnya `N2`, `T05`).
- [ ] Tidak ada data pribadi (lihat 2.3).

Data yang dikarang, oleh kamu sendiri atau oleh AI, tidak dihitung. Nilai plus: minimal satu narasumber (Jalur A) adalah **pemilik** UMKM nyata yang sejenis dengan kasusmu, dan izinnya tercatat. Plus ini menaikkan nilai satu tingkat, hanya kalau hitungan polamu di `03` cocok dengan data di file ini.

## 2. Cara mengerjakan

### 2.1 Wawancara singkat: tanya kejadian, bukan pendapat

Pakai tiga aturan dari Rob Fitzpatrick, *The Mom Test* (2013):

1. Bicarakan hidup dan pekerjaan mereka, bukan ide aplikasimu.
2. Tanyakan kejadian spesifik yang sudah terjadi, bukan pendapat atau rencana ke depan.
3. Lebih banyak mendengar daripada bicara.

Orang cenderung menjawab "iya, bagus" kalau ditanya pendapat, supaya sopan. Kejadian nyata lebih sulit dikarang. Bandingkan:

| Pertanyaan buruk (pendapat atau masa depan) | Pertanyaan baik (kejadian nyata) |
|---|---|
| "Bapak butuh aplikasi tiket servis?" | "Kapan terakhir ada jam pelanggan yang tertukar? Ceritakan dari awal." |
| "Janji ambil sering meleset, ya?" | "Minggu lalu, berapa pelanggan yang datang tapi jamnya belum jadi?" |
| "Berapa lama biasanya servis mesin?" | "Jam terakhir yang diservis mesinnya, masuk hari apa dan selesai hari apa?" |
| "Kalau ada aplikasinya, Bapak mau pakai?" | "Sekarang titipan jam dicatat di mana? Boleh saya lihat?" |

Tips praktis:

- 10 sampai 15 menit per narasumber cukup. Siapkan 6 sampai 8 pertanyaan, pakai minimal 5.
- Setiap jawaban yang menarik, susul dengan "Lalu apa yang Bapak/Ibu lakukan?" atau "Itu terjadi berapa kali bulan ini?"
- Catat angka, nama hari, dan kejadian. Jangan mencatat kesimpulanmu sendiri sebagai jawaban.
- Jangan menceritakan ide aplikasimu sampai wawancara selesai.

### 2.2 Mengumpulkan 20 transaksi

1. Tentukan kolom dulu (minimal 5), misalnya waktu, barang atau jasa, jumlah, harga, dan catatan masalah.
2. Ambil 20 transaksi **berturut-turut**, bukan memilih yang menarik saja. Pilihan yang disaring membuat pola palsu.
3. Tulis sumbernya: buku nota pemilik, rekap kasir, atau pengamatan langsung di jam tertentu.

### 2.3 Izin dan privasi

Repo kamu **public**. Siapa pun bisa membacanya.

- Minta izin lisan, jelaskan bahwa data dipakai untuk tugas kuliah dan akan tampil di internet tanpa nama. Tulis hasilnya: `Izin: ya (lisan)`.
- Pakai kode: narasumber `N1`, pelanggan `P-01`, transaksi `T01`.
- **Jangan** menulis nama lengkap, nomor HP, alamat rumah, plat nomor, atau foto wajah. Jangan mengunggah foto nota yang memuat nama atau nomor pelanggan.
- Nama usaha hanya ditulis kalau pemiliknya mengizinkan. Kalau tidak, tulis jenis dan wilayahnya, misalnya "laundry kiloan dekat kampus".

Dasar hukumnya: UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.

> [!CAUTION]
> **Data pribadi nyata di repo menurunkan nilai.** Kalau nama lengkap, nomor HP, alamat rumah, plat nomor, atau foto wajah narasumber atau pelanggan ada di file mana pun di repo, kriteria *Pattern & data lapangan* di PTS langsung bernilai Kurang. Di PAS, data pribadi nyata di repo atau di video membuat kriteria *Prototipe* langsung Kurang.

### 2.4 Peran AI minggu ini

AI boleh membantu menyusun daftar pertanyaan atau memeriksa apakah pertanyaanmu menanyakan pendapat. AI **tidak boleh** mengarang jawaban atau transaksi. Catat pemakaiannya di `prompt-journal.md`.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto** (kios servis jam kecil; masalahnya: jam pelanggan tertukar dan janji ambil sering meleset). Kasus ini tidak ada di bank kasus. **Data fiktif untuk keperluan pembelajaran.** Contoh ini memakai Jalur B.

**Jalur:** B (transaksi)

**Sumber dan izin:** buku nota Pak Darto, 20 tiket berturut-turut sejak Senin pekan pertama pengamatan. Disalin di kios dengan izin lisan Pak Darto (`Izin: ya (lisan)`). Nama dan nomor HP pelanggan tidak disalin. Hari ditulis sebagai "hari ke-": hari ke-1 = Senin, hari ke-7 = Minggu (kios tutup).

<details>
<summary><b>Lihat 20 baris transaksi contoh</b></summary>

| Kode | Masuk (hari ke-) | Pekerjaan | Ciri jam | Janji ambil (hari ke-) | Selesai (hari ke-) | Biaya (Rp) | Catatan |
|---|---|---|---|---|---|---|---|
| T01 | 1 | Baterai | analog perak, rantai | 1 | 1 | 25.000 | |
| T02 | 1 | Mesin | analog hitam, kulit | 3 | 4 | 150.000 | pelanggan datang hari ke-3, belum jadi |
| T03 | 2 | Tali | digital hitam, karet | 2 | 2 | 35.000 | |
| T04 | 2 | Kaca | analog emas, rantai | 4 | 3 | 60.000 | |
| T05 | 2 | Baterai | digital biru, karet | 2 | 2 | 25.000 | |
| T06 | 3 | Mesin | analog hitam, kulit | 5 | 8 | 150.000 | tertukar dengan T02 |
| T07 | 3 | Baterai | analog putih, kulit | 3 | 3 | 25.000 | |
| T08 | 4 | Kaca | digital hitam, karet | 6 | 5 | 60.000 | |
| T09 | 4 | Baterai | analog perak, rantai | 4 | 4 | 25.000 | |
| T10 | 4 | Tali | analog cokelat, kulit | 4 | 4 | 40.000 | |
| T11 | 5 | Mesin + Kaca | analog perak, rantai | 8 | 10 | 200.000 | pelanggan tanya lewat WA 2 kali |
| T12 | 5 | Baterai | digital hitam, karet | 5 | 5 | 25.000 | |
| T13 | 6 | Kaca | analog emas, kulit | 8 | 8 | 60.000 | |
| T14 | 6 | Baterai | analog hitam, kulit | 6 | 6 | 25.000 | |
| T15 | 8 | Mesin | analog hitam, kulit | 10 | 11 | 150.000 | hampir tertukar dengan T16 |
| T16 | 8 | Kaca | analog hitam, kulit | 10 | 9 | 60.000 | hampir tertukar dengan T15 |
| T17 | 9 | Tali | digital putih, karet | 9 | 9 | 35.000 | |
| T18 | 9 | Baterai | analog emas, rantai | 9 | 9 | 25.000 | |
| T19 | 10 | Mesin | digital hitam, karet | 12 | 13 | 150.000 | |
| T20 | 11 | Baterai | analog perak, kulit | 11 | 11 | 25.000 | |

</details>

**Temuan awal**

| Kode | Temuan | Bukti |
|---|---|---|
| TA1 | Ganti baterai dan ganti tali selalu selesai di hari yang sama dengan hari masuk. | T01, T03, T05, T07, T09, T10, T12, T14, T17, T18, T20 |
| TA2 | Janji ambil yang meleset selalu pekerjaan mesin. | T02, T06, T11, T15, T19 |
| TA3 | Jam yang tertukar atau hampir tertukar sama-sama analog hitam bertali kulit, dan semuanya menginap. | T02, T06, T15, T16 |

Perhatikan: temuan awal hanya menyebut apa yang terlihat. Menghitung dan menyimpulkan baru dilakukan di `03`.

## 4. Cek sebelum commit

- [ ] Satu jalur sudah lengkap: 3 narasumber dengan masing-masing 5 pertanyaan dan 1 kutipan, **atau** 20 baris transaksi dengan 5 kolom.
- [ ] Setiap pertanyaan menanyakan kejadian yang sudah terjadi, bukan pendapat atau rencana.
- [ ] Ada 3 temuan awal dan setiap temuan menyebut kode buktinya.
- [ ] Tidak ada nama lengkap, nomor HP, alamat, plat nomor, atau foto wajah di file ini.
- [ ] Bagian jalur yang tidak dipakai (5.3A atau 5.3B) sudah dihapus.

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

### 5.1 Jalur yang dipilih

`<isi: A (narasumber)>`

### 5.2 Sumber dan izin

`<**Lokasi UMKM:** Gym lokal / tempat latihan kebugaran skala UMKM (identitas lengkap lokasi dan nama narasumber disamarkan demi privasi data pribadi).>
<**Waktu pengambilan data:** Desember 2026 (wawancara tatap muka langsung di lokasi gym).>`
<**Izin pengambilan data:** Pemilik/pengelola gym (`N1`), petugas jaga (`N2`), dan member aktif (`N3`) telah memberikan izin lisan untuk pencatatan alur operasional dan kejadian nyata terkait pengelolaan masa aktif serta *check-in* member untuk keperluan tugas proyek akademik, dengan syarat tidak mencantumkan nama asli, nomor telepon, alamat, maupun foto wajah.>

### 5.3A Narasumber (hapus bagian ini kalau memakai Jalur B)

#### Narasumber 1 (`N1`) — Pemilik / Pengelola Gym
- **Peran:** Pemilik dan pengelola utama gym (UMKM sejenis kasus No. 35).
- **Izin:** Ya, bersedia diwawancarai langsung di meja administrasi gym tanpa mencantumkan identitas pribadi.

| No | Pertanyaan (Kejadian Nyata) | Jawaban Narasumber |
|---|---|---|
| 1 | Di mana data pendaftaran member dan tanggal berakhir paket saat ini dicatat? | Semua dicatat manual di buku tulis besar khusus member; setiap pendaftaran atau perpanjangan ditulis tanggal masuk dan tanggal habisnya di baris buku tersebut. |
| 2 | Bagaimana cara pengelola mengecek status keanggotaan saat member datang atau bertanya sisa masa aktifnya? | Pengelola harus membuka kembali halaman buku tulis dan mencari nama member satu per satu dari daftar bulan berjalan atau bulan sebelumnya. |
| 3 | Kapan terakhir ada perubahan aturan atau tarif keanggotaan, dan apa kejadian pemicunya? | Tarif iuran bulanan baru saja naik dari Rp80.000 menjadi Rp90.000 per bulan karena biaya operasional dan kebutuhan ekonomi yang meningkat. |
| 4 | Kapan terakhir terjadi kasus member yang masa aktifnya lewat tetapi tidak langsung terpantau? | Sekitar seminggu lalu ada member yang tetap datang latihan seperti biasa padahal tanggal habis paketnya di buku sudah terlewat beberapa hari dan belum tercatat perpanjangan. |
| 5 | Apa kendala yang sering terjadi saat merekap siapa saja yang harus perpanjang paket dalam minggu berjalan? | Karena semua data bercampur berurutan berdasarkan tanggal bayar di buku tulis, pengelola sulit memfilter cepat daftar member yang masa aktifnya habis hari ini atau dalam 3 hari ke depan. |

- **Kutipan langsung (`N1`):**
  > "Kalau mau ngecek member aktif atau sudah habis ya harus buka-buka buku tulis dulu satu per satu, kadang ketahuan lewatnya pas orangnya sudah datang latihan."

#### Narasumber 2 (`N2`) — Petugas Jaga / Front Desk Gym
- **Peran:** Petugas jaga yang mencatat kehadiran harian (*check-in*) dan melayani transaksi di meja depan.
- **Izin:** Ya, bersedia memberikan keterangan terkait alur *check-in* dan jam operasional tanpa data pribadi.

| No | Pertanyaan (Kejadian Nyata) | Jawaban Narasumber |
|---|---|---|
| 1 | Jam berapa saja kondisi meja depan paling ramai oleh member yang datang latihan? | Biasanya mulai padat di jam sore sekitar pukul 16.30 WIB sampai menjelang gym tutup pukul 22.00 WIB. |
| 2 | Apa yang terjadi di meja depan saat banyak member datang bersamaan pada jam padat tersebut? | Member langsung masuk atau menaruh kartu setelah menyapa, sehingga petugas tidak sempat mencocokkan tanggal habis paket setiap orang di buku besar karena antrean bayar atau daftar baru. |
| 3 | Bagaimana proses pencatatan *check-in* harian yang dilakukan selama ini? | Kehadiran harian dicatat manual di lembar/buku absensi harian terpisah dari buku daftar pembayaran bulanan. |
| 4 | Kapan terakhir ada member yang status masa aktifnya baru dicek setelah selesai latihan atau saat mau pulang? | Minggu lalu saat jam ramai sore sekitar pukul 18.00, ada member yang baru dicek bukunya ketika mau keluar dan ternyata masa aktifnya sudah habis 3 hari sebelumnya. |
| 5 | Apa yang dilakukan petugas ketika member datang untuk memperpanjang paket Rp90.000 per bulan? | Petugas menerima pembayaran, menuliskan tanggal bayar baru dan tanggal jatuh tempo bulan berikutnya di buku besar, lalu memperbarui tulisan tanggal di kartu member fisik. |

- **Kutipan langsung (`N2`):**
  > "Kalau sudah masuk jam setengah lima sore sampai mau tutup jam sepuluh malam itu ramai banget, jadi susah ngecek satu-satu mana member yang masih aktif mana yang sudah lewat."

#### Narasumber 3 (`N3`) — Member Aktif Gym
- **Peran:** Pelanggan / member rutin yang berlatih di gym tersebut.
- **Izin:** Ya, bersedia menceritakan pengalaman pribadi dan kejadian yang diamati saat latihan tanpa identitas pribadi.

| No | Pertanyaan (Kejadian Nyata) | Jawaban Narasumber |
|---|---|---|
| 1 | Bukti atau catatan apa yang dipegang member setelah membayar iuran bulanan sebesar Rp90.000? | Member diberikan kartu member fisik kecil yang berisi catatan tanggal mulai dan tanggal berakhir masa aktif. |
| 2 | Bagaimana cara member mengetahui kapan paket latihannya akan habis? | Hanya mengandalkan ingatan sendiri atau melihat tulisan tanggal pada kartu member fisik kalau kartunya sedang dibawa. |
| 3 | Kapan terakhir terjadi kejadian member lupa tanggal berakhir masa aktifnya? | Terakhir sekitar seminggu lalu, ada member yang datang latihan dan baru sadar masa aktifnya sudah habis saat ditanya petugas, karena memang lupa tanggal habisnya atau belum menyiapkan biaya perpanjangan. |
| 4 | Apa kendala yang pernah dialami terkait penggunaan kartu member fisik? | Kartu member sering tertinggal di rumah atau tulisan tanggal perpanjangannya menumpuk sehingga member tidak yakin tanggal pasti habis paketnya. |
| 5 | Kapan terakhir proses konfirmasi status member atau pembayaran di depan memakan waktu lebih lama? | Pada jam latihan sore sekitar pukul 17.00–20.00 ketika petugas harus membolak-balik buku tulis mencari riwayat bayar bulan lalu sebelum mencatat perpanjangan baru. |

- **Kutipan langsung (`N3`):**
  > "Bukti bayarnya pakai kartu member fisik aja, jadi kalau kartunya lupa dibawa atau orangnya memang lupaan tanggal habisnya, baru sadar pas sudah sampai di gym."


### 5.4 Temuan awal

| Kode | Temuan | Bukti |
|---|---|---|
| TA1 | `<**Pencatatan manual di buku tulis menyulitkan pelacakan status aktif:** Seluruh data member dan masa aktif dicatat berurutan di buku tulis tanpa filter status otomatis, sehingga pengelola dan petugas harus mencari manual satu per satu dan sering kecolongan member yang masa aktifnya sudah lewat.>` | `<`N1`, `N2`>` |
| TA2 | `<**Lonjakan kedatangan pada jam padat menghambat verifikasi *check-in*:** Pada rentang jam ramai pukul 16.30–22.00 WIB, pencatatan absensi harian yang terpisah dari buku masa aktif membuat petugas tidak sempat memvalidasi status keanggotaan setiap member yang masuk.>` | `<`N2`, `N3`>` |
| TA3 | `<**Ketergantungan pada kartu member fisik dan ingatan member:** Member tidak mendapat pengingat otomatis menjelang masa aktif berakhir (terakhir terjadi kasus member lupa tanggal habis paket seminggu lalu) dan hanya bergantung pada kartu member fisik yang rawan tertinggal.>` | `<`N1`, `N3`>` |
