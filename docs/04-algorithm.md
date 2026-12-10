# 04 · Algorithm Design: Flowchart dan Pseudocode per Fitur Wajib

**Minggu:** PTS−1 · **Dinilai di:** PTS, kriteria *Algorithm (flowchart + pseudocode)* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Algorithm Design.** Setiap Fitur Wajib ditulis sebagai langkah yang cukup kaku untuk diterjemahkan ke kode, dan cukup jelas untuk dibaca pemilik UMKM. Bagian kasus tepi melatih **Evaluation**: kamu mencari di mana algoritmamu bisa salah sebelum kodenya ada.

## 1. Yang harus ada

Untuk **setiap** Fitur Wajib (FW1, FW2, dan seterusnya, sama dengan README bagian 5), ada empat bagian:

- [ ] **Input dan output**: data apa yang masuk (nama atribut dari `03`) dan apa yang keluar, termasuk pesan galat.
- [ ] **1 flowchart Mermaid** dengan node `Mulai` dan `Selesai`, dan **minimal 1 keputusan** (belah ketupat) yang punya **tepat 2 cabang berlabel** (misalnya `Ya` dan `Tidak`).
- [ ] **Pseudocode** yang memakai **nama atribut yang sama persis** dengan model data di `03`.
- [ ] **Minimal 1 kasus tepi**, dengan hasil yang diharapkan.

Ditambah satu bagian untuk seluruh file:

- [ ] **1 uji tangan** untuk FW yang paling rumit: satu contoh input yang kamu jalankan sendiri baris demi baris sampai keluar output.

## 2. Cara mengerjakan

### 2.1 Aturan pseudocode

- Kata kunci: `JIKA ... MAKA ... SELAIN ITU`, `UNTUK SETIAP ... DALAM ...`, `SELAMA`, `KEMBALIKAN`. Nama proses ditulis `NAMA_PROSES(input)`.
- Satu langkah satu baris. Isi blok ditulis menjorok.
- Tidak ada kata yang tidak bisa diprogram: "secukupnya", "segera", "biasanya", "kalau perlu".
- Angka aturan ditulis jelas, dan asalnya ada di `03` (misalnya `estimasiHari` dari pola P2).

### 2.2 Aturan flowchart

- Oval untuk mulai dan selesai: `S(["Mulai"])`. Kotak untuk langkah: `A["Hitung total"]`. Belah ketupat untuk keputusan: `D{"Stok kurang dari 5?"}`.
- Setiap keputusan punya tepat 2 cabang berlabel: `D -- "Ya" --> ...` dan `D -- "Tidak" --> ...`. Cabang tanpa label adalah tempat bug bersembunyi.
- Perulangan digambar sebagai panah yang kembali ke keputusan sebelumnya.
- Label selalu diberi tanda kutip, dan jangan memakai `end` sebagai ID node.

### 2.3 Mencari kasus tepi

Bug paling sering muncul di batas, bukan di tengah. Tanyakan untuk setiap input:

- Bagaimana kalau kosong, nol, atau negatif?
- Bagaimana kalau tepat di batas aturan, dan satu langkah di luar batas?
- Bagaimana kalau datanya sangat banyak atau sangat besar?
- Bagaimana kalau ada dua pilihan sekaligus, atau data yang sama dimasukkan dua kali?
- Bagaimana kalau hasilnya jatuh di hari libur atau jam tutup?

Kasus tepi di sini menjadi bahan kasus uji di `05-testing.md`.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Contoh ini hanya menunjukkan **satu** fitur (FW2), dan FW2 juga dipilih untuk uji tangan karena paling rumit. File milikmu memuat empat bagian untuk **setiap** FW, ditambah satu uji tangan.

### FW2 · Janji ambil otomatis

**Input:** `tglMasuk` (tanggal), `kodePekerjaan` (daftar kode), tabel `JENIS_PEKERJAAN` (`kode`, `estimasiHari`).
**Output:** `janjiAmbil` (tanggal), atau pesan galat. Kios tutup hari Minggu, jadi lama pengerjaan dihitung dalam hari kerja.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca tglMasuk dan kodePekerjaan"]
    I --> D1{"kodePekerjaan kosong?"}
    D1 -- "Ya" --> E1["Tampilkan galat: Pilih minimal satu pekerjaan"]
    E1 --> X(["Selesai"])
    D1 -- "Tidak" --> L0["lama ← 0"]
    L0 --> D2{"Masih ada kode yang belum dicek?"}
    D2 -- "Ya" --> D3{"Kode ada di JENIS_PEKERJAAN?"}
    D3 -- "Tidak" --> E2["Tampilkan galat: Pekerjaan tidak dikenal"]
    E2 --> X
    D3 -- "Ya" --> M["lama ← MAKS(lama, estimasiHari)"]
    M --> D2
    D2 -- "Tidak" --> J0["janjiAmbil ← tglMasuk; sisa ← lama"]
    J0 --> D4{"sisa > 0?"}
    D4 -- "Ya" --> J1["janjiAmbil ← janjiAmbil + 1 hari"]
    J1 --> D5{"janjiAmbil hari Minggu?"}
    D5 -- "Ya" --> D4
    D5 -- "Tidak" --> J2["sisa ← sisa - 1"]
    J2 --> D4
    D4 -- "Tidak" --> O["Tampilkan janjiAmbil"]
    O --> X
```

**Pseudocode**

```text
HITUNG_JANJI_AMBIL(tglMasuk, kodePekerjaan, JENIS_PEKERJAAN)
  JIKA kodePekerjaan kosong MAKA
    KEMBALIKAN galat "Pilih minimal satu pekerjaan"
  lama ← 0
  UNTUK SETIAP kode DALAM kodePekerjaan
    JIKA kode tidak ada di JENIS_PEKERJAAN MAKA
      KEMBALIKAN galat "Pekerjaan tidak dikenal: " + kode
    lama ← MAKS(lama, JENIS_PEKERJAAN[kode].estimasiHari)
  janjiAmbil ← tglMasuk
  sisa ← lama
  SELAMA sisa > 0
    janjiAmbil ← janjiAmbil + 1 hari
    JIKA janjiAmbil bukan hari Minggu MAKA
      sisa ← sisa - 1
  KEMBALIKAN janjiAmbil
```

`MAKS`, bukan jumlah: jam T11 (mesin dan kaca) selesai dalam 4 hari kerja, sama dengan lama mesin saja. Cek ke data `01`: dengan aturan ini, 20 dari 20 tiket contoh selesai paling lambat pada janji ambilnya.

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `kodePekerjaan` kosong | Galat "Pilih minimal satu pekerjaan"; tiket tidak disimpan | FW1: setiap tiket memuat pekerjaan |
| K2 | Masuk Sabtu, pekerjaan `KCA` (1 hari) | `janjiAmbil` = Senin, Minggu dilewati | Kios tutup Minggu (`01`) |
| K3 | Pekerjaan `MSN` dan `KCA` sekaligus | `lama` = 4, bukan 5 | Pola P2 dan tiket T11 |

**Uji tangan (FW2, fitur paling rumit):** masuk Rabu, `kodePekerjaan` = `["MSN", "KCA"]`

| Langkah | `lama` | `janjiAmbil` | `sisa` |
|---|---|---|---|
| Kode `MSN`: MAKS(0, 4) | 4 | | |
| Kode `KCA`: MAKS(4, 1) | 4 | | |
| Mulai hitung hari | 4 | Rabu | 4 |
| +1 hari | 4 | Kamis | 3 |
| +1 hari | 4 | Jumat | 2 |
| +1 hari | 4 | Sabtu | 1 |
| +1 hari, Minggu dilewati | 4 | Minggu | 1 |
| +1 hari | 4 | Senin | 0 |

Output: `janjiAmbil` = **Senin**.

## 4. Cek sebelum commit

- [ ] Setiap FW di README punya bagian di file ini.
- [ ] Setiap flowchart punya Mulai, Selesai, dan keputusan dengan dua cabang berlabel, serta tampil sebagai gambar di github.com.
- [ ] Nama atribut di pseudocode sama persis dengan model data di `03`.
- [ ] Setiap FW punya minimal 1 kasus tepi, dan ada 1 uji tangan untuk FW paling rumit yang sudah kujalankan sendiri.
- [ ] Langkah dan keputusan di flowchart sama dengan pseudocode-nya (cek diri, supaya kode nanti tidak bingung mengikuti yang mana).

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

Salin blok FW di bawah ini sekali untuk setiap FW. Nomori kasus tepi berurutan di seluruh file (K1, K2, dan seterusnya). Uji tangan ditulis sekali saja, di bagian paling bawah.

## 5. Isianmu

### FW1 · Data member

**Input:** `kodeMember` (teks), `panggilan` (teks), `tanggalMulai` (tanggal), `tanggalBerakhir` (tanggal), daftar member tersimpan.
**Output:** Data member tersimpan dengan `statusAktif` awal (`Aktif` atau `Kedaluwarsa`), atau pesan galat jika input tidak valid atau `kodeMember` ganda.

**Flowchart**

```mermaid
flowchart TD
    StartFW1(["Mulai"]) --> InputFW1["Baca kodeMember, panggilan, tanggalMulai, tanggalBerakhir"]
    InputFW1 --> CekKosong{"kodeMember atau panggilan kosong?"}
    CekKosong -- "Ya" --> GalatKosong["Tampilkan galat: Kode dan panggilan wajib diisi"]
    CekKosong -- "Tidak" --> CekTanggal{"tanggalBerakhir lebih awal dari tanggalMulai?"}
    CekTanggal -- "Ya" --> GalatTanggal["Tampilkan galat: Tanggal berakhir tidak boleh sebelum tanggal mulai"]
    CekTanggal -- "Tidak" --> CekDuplikat{"kodeMember sudah terdaftar?"}
    CekDuplikat -- "Ya" --> GalatDuplikat["Tampilkan galat: Kode member sudah dipakai"]
    CekDuplikat -- "Tidak" --> SimpanFW1["Simpan data member dan tetapkan statusAktif awal"]
    SimpanFW1 --> SelesaiFW1(["Selesai"])
    GalatKosong --> SelesaiFW1
    GalatTanggal --> SelesaiFW1
    GalatDuplikat --> SelesaiFW1
```

**Pseudocode**

```text
SIMPAN_DATA_MEMBER(kodeMember, panggilan, tanggalMulai, tanggalBerakhir, daftarMember)
  JIKA kodeMember kosong ATAU panggilan kosong MAKA
    KEMBALIKAN galat "Kode dan panggilan wajib diisi"
  JIKA tanggalBerakhir < tanggalMulai MAKA
    KEMBALIKAN galat "Tanggal berakhir tidak boleh sebelum tanggal mulai"
  UNTUK SETIAP m DALAM daftarMember
    JIKA m.kodeMember = kodeMember MAKA
      KEMBALIKAN galat "Kode member sudah dipakai: " + kodeMember
  statusAktif <- "Aktif"
  SIMPAN member(kodeMember, panggilan, tanggalMulai, tanggalBerakhir, statusAktif)
  KEMBALIKAN "Data member tersimpan"
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `<kodeMember atau panggilan kosong / spasi saja>` | `<Galat "Kode dan panggilan wajib diisi"; data tidak tersimpan>` | `<Aturan input wajib FW1>` |
| K2 | `<kodeMember sudah ada (MBR-001 diinput lagi)>` | `<Galat "Kode member sudah dipakai: MBR-001"; tidak membuat duplikat>` | `<kodeMember adalah PK di 03>` |
| K3 | `<tanggalBerakhir lebih awal dari tanggalMulai>` | `<Galat "Tanggal berakhir tidak boleh sebelum tanggal mulai">` | `<Konsistensi rentang tanggal paket>` |

### FW2 · `<Masa aktif>`

`<Input: kodeMember (teks), tanggalMulai (tanggal), tanggalBerakhir (tanggal), tanggalAcuan (tanggal hari ini).Output: tanggalBerakhir dan statusAktif (Aktif atau Kedaluwarsa), atau pesan galat jika kodeMember tidak ditemukan.>`

**Flowchart**
```mermaid
flowchart TD
    StartFW2(["Mulai"]) --> InputFW2["Baca kodeMember, tanggalMulai, tanggalBerakhir, tanggalAcuan"]
    InputFW2 --> CekMemberFW2{"Member dengan kodeMember ada?"}
    CekMemberFW2 -- "Tidak" --> GalatMemberFW2["Tampilkan galat: Member tidak ditemukan"]
    GalatMemberFW2 --> SelesaiFW2(["Selesai"])
    CekMemberFW2 -- "Ya" --> CekMasaAktif{"tanggalAcuan masih dalam batas tanggalBerakhir?"}
    CekMasaAktif -- "Ya" --> SetAktif["statusAktif menjadi Aktif"]
    CekMasaAktif -- "Tidak" --> SetKedaluwarsa["statusAktif menjadi Kedaluwarsa"]
    SetAktif --> TampilFW2["Perbarui statusAktif dan tampilkan tanggalBerakhir"]
    SetKedaluwarsa --> TampilFW2
    TampilFW2 --> SelesaiFW2
```

**Pseudocode**
```text
HITUNG_MASA_AKTIF(kodeMember, tanggalMulai, tanggalBerakhir, tanggalAcuan)
  JIKA kodeMember tidak ada di daftarMember MAKA
    KEMBALIKAN galat "Member tidak ditemukan"
  JIKA tanggalAcuan <= tanggalBerakhir MAKA
    statusAktif ← "Aktif"
  SELAIN ITU
    statusAktif ← "Kedaluwarsa"
  PERBARUI statusAktif PADA member dengan kodeMember
  KEMBALIKAN statusAktif, tanggalBerakhir
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K4 | `<tanggalAcuan sama persis dengan tanggalBerakhir (hari terakhir aktif)>` | `<statusAktif = "Aktif">` | `<Batas akhir masa aktif masih berlaku>` |
| K5 | `<tanggalAcuan 1 hari setelah tanggalBerakhir>` | `<statusAktif = "Kedaluwarsa">` | `<Pola P2 & temuan keterlambatan sadar habis masa aktif>` |

### FW3 · `<Check-in harian>`

`<Input: idCheckIn (teks), kodeMember (teks), tanggalCheckIn (tanggal), waktuCheckIn (teks).Output: Catatan check-in tersimpan beserta status Aktif atau peringatan Kedaluwarsa, atau pesan galat jika input tidak valid.>`

**Flowchart**
```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca idCheckIn, kodeMember, tanggalCheckIn, waktuCheckIn"]
    I --> D1{"idCheckIn kosong atau waktuCheckIn kosong?"}
    D1 -- "Ya" --> E1["Tampilkan galat: ID check-in dan waktu wajib diisi"]
    E1 --> X(["Selesai"])
    D1 -- "Tidak" --> D2{"Member dengan kodeMember ada?"}
    D2 -- "Tidak" --> E2["Tampilkan galat: Kode member tidak terdaftar"]
    E2 --> X
    D2 -- "Ya" --> C1["Simpan data check-in dengan idCheckIn, kodeMember, tanggalCheckIn, waktuCheckIn"]
    C1 --> D3{"tanggalCheckIn <= tanggalBerakhir?"}
    D3 -- "Ya" --> O1["Tampilkan check-in berhasil dan status Aktif"]
    D3 -- "Tidak" --> O2["Tampilkan check-in tercatat dengan peringatan Kedaluwarsa"]
    O1 --> X
    O2 --> X
```

**Pseudocode**
```text
CATAT_CHECK_IN(idCheckIn, kodeMember, tanggalCheckIn, waktuCheckIn)
  JIKA idCheckIn kosong ATAU waktuCheckIn kosong MAKA
    KEMBALIKAN galat "ID check-in dan waktu wajib diisi"
  JIKA kodeMember tidak ada di daftarMember MAKA
    KEMBALIKAN galat "Kode member tidak terdaftar"
  SIMPAN checkIn(idCheckIn, kodeMember, tanggalCheckIn, waktuCheckIn)
  JIKA tanggalCheckIn <= tanggalBerakhir MAKA
    KEMBALIKAN "Check-in berhasil (Aktif)"
  SELAIN ITU
    KEMBALIKAN "Check-in tercatat (Peringatan: masa aktif Kedaluwarsa)"
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K6 | `<Member Kedaluwarsa melakukan check-in saat jam padat (18:15)>` | `<Check-in tercatat dan memunculkan peringatan Kedaluwarsa agar petugas/member sadar masa aktif sudah lewat>` | `<Pola P2 dan P3 (jam ramai 16.30–22.00)>` |
| K7 | `<kodeMember belum terdaftar saat check-in>` | `<Galat "Kode member tidak terdaftar"; check-in tidak disimpan>` | `<Integritas relasi MEMBER dan CHECK_IN>` |


**Uji tangan (FW3, Check-in harian):** Input yang dicoba, idCheckIn = ["CHK-012"], kodeMember = ["MBR-002"], tanggalCheckIn = [2026-12-10], waktuCheckIn = ["18:45"], tanggalBerakhir = [2026-12-07]`

| Langkah | `kodeMember` | `tanggalCheckIn` | `statusAktif` |
|---|---|---|---|
| Cek `idCheckIn` dan `waktuCheckIn` tidak kosong | `MBR-002` | `2026-12-10` |`-`|
| Cek `kodeMember` ada di `MEMBER` | `MBR-002` |`2026-12-10` |`-` |
| Ambil `tanggalBerakhir` (`2026-12-07`) dan simpan ke `CHECK_IN` | `MBR-002` | `2026-12-10` | `-` |
| Bandingkan `tanggalCheckIn` <= `tanggalBerakhir` (2026-12-10 <= 2026-12-07 bernilai salah) | `MBR-002` | `2026-12-10` | `Kedaluwarsa` |

Output: `Check-in tercatat`= **(Peringatan: masa aktif Kedaluwarsa)**.
