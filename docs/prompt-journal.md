# AI Prompt Journal

**Minggu:** sepanjang proyek, dari kickoff sampai PAS · **Dinilai di:** PTS, kriteria *AI Prompt Journal* (30 poin) dan PAS, kriteria *AI Prompt Journal lanjutan* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Evaluation**, ditambah pilar apa pun yang sedang kamu kerjakan saat bertanya ke AI. AI boleh dipakai sebebasnya. Nilaimu datang dari **menemukan dan membuktikan** kesalahannya, bukan dari seberapa sering kamu bertanya.

## 1. Yang harus ada

**Sampai PTS (rilis `v-pts`)**

- [ ] **Minimal 5 entri**, termasuk **minimal 3 kesalahan AI** yang ditemukan dan dikoreksi dengan bukti (aturannya di bawah).

**Sampai PAS (rilis `v-pas`)**

- [ ] **Minimal 3 entri baru** setelah rilis `v-pts`, termasuk **minimal 1 kesalahan AI baru** yang ditemukan dan dikoreksi dengan bukti.

**Setiap entri** memuat tujuh bagian ini, dengan urutan ini: **Tanggal · Tujuan · Prompt · Ringkasan jawaban AI · Penilaian saya · Koreksi & alasan · Pilar CT.**

**Satu entri dihitung sebagai "kesalahan AI dikoreksi"** kalau memenuhi ketiganya:

1. Penilaian saya: `salah` atau `kurang`.
2. Koreksi & alasan menulis **jawaban yang benar** dan **bukti pemeriksaan** yang bisa diulang orang lain: output kode yang kamu jalankan, kode baris data dari `01` (misalnya T05), uji tangan, atau jawaban narasumber.
3. Koreksi itu **dipakai**: sebut file atau commit tempat hasil koreksinya ada.

Penilaian `salah` atau `kurang` tanpa bukti tidak dihitung sebagai kesalahan AI. Dosen boleh menanyakan entri mana pun saat tanya jawab PAS, jadi tulis hanya yang benar-benar kamu alami dan pahami.

Anjuran (tidak dinilai sebagai minimum): sebarkan entri PTS ke minimal 3 pilar CT berbeda, supaya AI dipakai di setiap tahap blueprint, bukan hanya untuk kode.

## 2. Cara mengerjakan

1. **Tulis entri saat itu juga**, bukan di akhir minggu. Prompt dan jawabannya cepat terlupa.
2. **Salin prompt persis** seperti yang kamu kirim. Sebut nama tool AI-nya di awal. Prompt yang sangat panjang boleh dipotong dengan `[...]`, asal bagian pentingnya tetap ada.
3. **Ringkas jawaban AI** dengan kalimatmu sendiri, maksimal 5 kalimat. Kode boleh ditempel kalau pendek.
4. **Periksa sebelum menilai.** Jalankan kodenya, hitung ulang dari datamu, atau telusuri pseudocode-nya dengan satu contoh. Jangan menilai `benar` hanya karena jawabannya terdengar meyakinkan.
5. **Pilih satu pilar CT** yang paling dilatih di entri itu: Decomposition, Pattern Recognition, Abstraction, Algorithm Design, atau Evaluation.
6. Isi tabel rekap di bagian 5 setiap kali menambah entri.

Kesalahan AI yang sering ditemukan mahasiswa:

- Salah menghitung dari tabel yang ditempel ("7 dari 20", padahal 5).
- Mengarang jawaban narasumber atau data yang terdengar masuk akal.
- Flowchart dengan keputusan yang hanya punya satu cabang, atau cabang tanpa label.
- Memakai nama atribut yang tidak ada di model datamu.
- Kode yang lulus untuk contoh biasa tetapi gagal di kasus tepi: input kosong, data dihapus, hari libur.
- Menyebut sumber atau angka statistik yang tidak bisa dicek.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Contoh ini adalah satu entri fase PTS. Kesalahan AI-nya halus: kodenya berjalan tanpa error dan lulus untuk contoh biasa.

### J03 · Nomor tiket otomatis untuk FW1

**Tanggal:** `<tanggal sesi kerja>`, minggu PTS−1

**Tujuan:** Mendapatkan cara membuat nomor tiket berikutnya untuk FW1, lalu menuliskannya di pseudocode FW1.

**Prompt:**

> (tool AI: `<nama tool>`) Saya membuat aplikasi tiket servis jam untuk kios kecil. Data tiket disimpan di localStorage sebagai array objek dengan atribut noTiket, panggilan, ciriJam. Buatkan fungsi JavaScript buatNoTiket(daftarTiket) yang menghasilkan nomor tiket berikutnya dengan format D-001, D-002, dan seterusnya. Nomor tiket tidak boleh dipakai ulang.

**Ringkasan jawaban AI:** AI memberi fungsi yang mengambil panjang daftar tiket, menambah 1, lalu menambahkan nol di depan. Menurut AI, nomornya "selalu bertambah sehingga tidak akan dipakai ulang".

```js
function buatNoTiket(daftarTiket) {
  const urut = daftarTiket.length + 1;
  return "D-" + String(urut).padStart(3, "0");
}
```

**Penilaian saya:** salah

**Koreksi & alasan:**

Nomor hanya bertambah selama tidak ada tiket yang dihapus. Saya menyalin fungsi dari AI ke file `uji-tiket.js`, menambahkan tiga baris di bawah ini (satu tiket dihapus), lalu menjalankan `node uji-tiket.js`:

```js
let daftar = [{ noTiket: "D-001" }, { noTiket: "D-002" }, { noTiket: "D-003" }];
daftar = daftar.filter((t) => t.noTiket !== "D-002"); // D-002 dihapus (salah input)
console.log(buatNoTiket(daftar)); // nomor baru
```

Output: `D-003`. Nomor itu sudah dipakai jam lain. Di kios, label kertas D-003 masih terikat di jam lama, jadi dua jam berlabel sama: persis masalah jam tertukar di pola P3.

Ada dua cara memperbaiki, dan masing-masing sendirian masih bolong:

- "Nomor terbesar di data + 1": kalau tiket terakhir (D-003) yang dihapus, nomor D-003 keluar lagi.
- Penghitung `nomorTerakhir` yang hanya naik: kalau cadangan JSON diimpor di HP lain, penghitung di HP itu masih 0, jadi nomor D-001 keluar lagi padahal sudah ada di data.

Koreksinya memakai keduanya: nomor baru = yang terbesar di antara `nomorTerakhir` dan nomor di data, ditambah 1. `nomorTerakhir` disimpan di koleksi data yang sama (misalnya koleksi `pengaturan`), supaya ikut terekspor. Saya menjalankan `node koreksi-tiket.js`:

```js
const assert = require("node:assert");

// Versi koreksi: lanjut dari yang terbesar di antara penghitung dan nomor yang ada di data
function nomorDari(noTiket) {
  return Number(noTiket.slice(2)); // "D-017" menjadi 17
}

function buatNoTiket(daftarTiket, nomorTerakhir) {
  let terbesar = nomorTerakhir;
  for (const t of daftarTiket) {
    terbesar = Math.max(terbesar, nomorDari(t.noTiket));
  }
  const urut = terbesar + 1;
  return { noTiket: "D-" + String(urut).padStart(3, "0"), nomorTerakhir: urut };
}

const tiga = [{ noTiket: "D-001" }, { noTiket: "D-002" }, { noTiket: "D-003" }];

// 1. D-002 dihapus
let daftar = tiga.filter((t) => t.noTiket !== "D-002");
assert.strictEqual(buatNoTiket(daftar, 3).noTiket, "D-004");

// 2. Tiket terakhir (D-003) dihapus: nomor D-003 tidak boleh keluar lagi
daftar = tiga.filter((t) => t.noTiket !== "D-003");
assert.strictEqual(buatNoTiket(daftar, 3).noTiket, "D-004");

// 3. Cadangan diimpor di HP lain: penghitung di HP itu masih 0
assert.strictEqual(buatNoTiket(tiga, 0).noTiket, "D-004");

// 4. Lewat 999
assert.strictEqual(buatNoTiket([{ noTiket: "D-999" }], 999).noTiket, "D-1000");
assert.strictEqual(buatNoTiket([{ noTiket: "D-1000" }], 0).noTiket, "D-1001");

console.log("semua uji lulus");
```

Output: `semua uji lulus`. Keempat uji mewakili hapus di tengah, hapus tiket terakhir, impor di HP lain, dan nomor di atas 999. Koreksi ini dipakai di pseudocode FW1 (`04-algorithm.md`) dan menjadi kasus uji U01 di `05-testing.md`.

**Pilar CT:** Evaluation

## 4. Cek sebelum commit

- [ ] Setiap entri punya ketujuh bagian, dengan prompt yang disalin persis.
- [ ] Setiap penilaian `salah` atau `kurang` punya bukti pemeriksaan yang bisa diulang dan menyebut file atau commit tempat koreksinya dipakai.
- [ ] Tabel rekap sesuai dengan isi entri.
- [ ] Menjelang PTS: minimal 5 entri, termasuk 3 kesalahan AI dikoreksi. Menjelang PAS: minimal 3 entri baru, termasuk 1 kesalahan AI baru.

## 5. Isianmu

### Rekap

| Fase | Jumlah entri | Kesalahan AI dikoreksi (kode entri) | Pilar CT yang tercakup |
|---|---|---|---|
| PTS | 5 | J02, J04, J05 | Decomposition, Pattern Recognition, Abstraction, Algorithm Design, Evaluation |
| PAS | 0 | - | - |

### Fase PTS

#### J01 · Penentuan identitas kasus dan rencana data lapangan

**Tanggal:** 2026-12-10, minggu PTS

**Tujuan:** Menetapkan identitas kasus No. 35 (Gym / studio senam kecil), fitur wajib, dan rencana 3 narasumber di `README.md`.

**Prompt:**

> (tool AI: Gemini) Susun isian README.md bagian 1, 2, 3, 5, dan 11 untuk kasus gym / studio senam kecil serta rencana narasumber tanpa data pribadi.

**Ringkasan jawaban AI:** AI menyusun draf bagian `README.md` beserta rencana narasumber `N1` (pemilik/pengelola gym), `N2` (petugas front desk), dan `N3` (member aktif gym).

**Penilaian saya:** benar

**Koreksi & alasan:** Struktur isian sesuai dengan kasus No. 35 dan rencana narasumber sudah diarahkan tanpa mencantumkan data pribadi. Diterapkan pada file `README.md`.

**Pilar CT:** Decomposition

#### J02 · Pencatatan data lapangan wawancara 3 narasumber

**Tanggal:** 2026-12-10, minggu PTS

**Tujuan:** Menyusun catatan kejadian nyata dari `N1`, `N2`, dan `N3` beserta temuan awal di `docs/01-data-lapangan.md`.

**Prompt:**

> (tool AI: Gemini) bikinin sekalian aja deh. kalo ngecek mah dia dibuku. kalo perubahan aturan paling harga naik dari 80 jadi 90rb sebulan, kenapanya ya masalah ekonomi ae. kalo yang n2 itu pas lagi padet biasanya sore jam setengah 5 ampe malem mau tutup jam 10. kalo n3itu yaa bentukan bkti atau catatan bayar si ya kartu member, kalo yang member lupa si terakhir seminggu lalu, emang orangnya lupaan aja atau masalah ekonomi

**Ringkasan jawaban AI:** AI mengubah fakta singkat tersebut menjadi 5 pertanyaan kejadian nyata dan kutipan langsung untuk `N1`, `N2`, dan `N3` serta 3 temuan awal (`TM1`–`TM3`).

**Penilaian saya:** kurang

**Koreksi & alasan:** AI menambahkan rincian waktu atau kronologi tambahan (seperti detail jam spesifik di beberapa jawaban lanjutan) yang tidak saya sebutkan langsung saat wawancara/mengingat kejadian. Jawaban yang benar harus tetap mengacu pada fakta nyata yang benar-benar terjadi: pencatatan di buku tulis dan kartu member fisik, kenaikan tarif dari Rp80.000 ke Rp90.000 karena faktor ekonomi, jam ramai sekitar pukul 16.30–22.00 WIB, serta kejadian member lupa tanggal habis paket sekitar seminggu lalu. Bukti pemeriksaan: pencocokan isi tiap pertanyaan/kutipan `N1`, `N2`, dan `N3` di `docs/01-data-lapangan.md` dengan fakta lapangan yang saya ingat. Koreksi diterapkan pada file `docs/01-data-lapangan.md`.

**Pilar CT:** Pattern Recognition

#### J03 · Dekomposisi pohon masalah kasus gym

**Tanggal:** 2026-12-10, minggu PTS

**Tujuan:** Memecah masalah masa aktif member tidak terpantau menjadi pohon masalah Mermaid di `docs/02-decomposition.md`.

**Prompt:**

> (tool AI: Gemini) Buatkan pohon masalah Mermaid untuk kasus Gym / studio senam kecil dengan 1 akar, 3 cabang tingkat 1, anak cabang hingga tingkat 3, penanda (FW1), (FW2), (FW3), dan tabel bukti dari `01-data-lapangan.md`.

**Ringkasan jawaban AI:** AI membuat diagram `flowchart TD` dengan 1 akar yang menyebut pihak yang dirugikan dan waktu kejadian, 3 cabang tingkat 1, cabang hingga tingkat 3, label `(FW1)`–`(FW3)`, dan tabel bukti `N1`–`N3`.

**Penilaian saya:** benar

**Koreksi & alasan:** Cabang pohon masalah dan penanda `FW1`–`FW3` sudah selaras dengan temuan di `docs/01-data-lapangan.md`. Diterapkan pada file `docs/02-decomposition.md`.

**Pilar CT:** Decomposition

#### J04 · Pola hitungan "x dari y", model data, dan abstraksi

**Tanggal:** 2026-12-10, minggu PTS

**Tujuan:** Menyusun pola dengan hitungan "x dari y", model data (`MEMBER` dan `CHECK_IN`), serta hal yang diabaikan di `docs/03-pattern-abstraction.md`.

**Prompt:**

> (tool AI: Gemini) Buat pola dengan hitungan "x dari y" dan bukti dari 01, model data entitas MEMBER dan CHECK_IN beserta atribut dan PK, serta daftar hal yang diabaikan untuk kasus gym.

**Ringkasan jawaban AI:** AI menyusun 3 pola (`P1`–`P3`) dengan hitungan berbasis 3 narasumber, tabel atribut `MEMBER` dan `CHECK_IN` beserta PK dan pemakaiannya, serta 3 hal yang sengaja diabaikan.

**Penilaian saya:** kurang

**Koreksi & alasan:** AI menghasilkan angka hitungan pola tanpa saya hitung ulang sendiri terlebih dahulu dari `docs/01-data-lapangan.md`, padahal aturan mewajibkan hitungan dicocokkan sendiri ke data `01`. Jawaban yang benar: setiap hitungan ("3 dari 3" pada `P1`, "2 dari 3" pada `P2`, dan "1 dari 3" pada `P3`) diperiksa ulang langsung pada blok `N1`, `N2`, dan `N3` di `docs/01-data-lapangan.md`. Bukti pemeriksaan: pengecekan ulang manual terhadap 3 narasumber (`N1`, `N2`, `N3`) di `docs/01-data-lapangan.md`. Koreksi diterapkan pada file `docs/03-pattern-abstraction.md`.

**Pilar CT:** Evaluation

#### J05 · Flowchart, pseudocode, kasus tepi, dan uji tangan FW3

**Tanggal:** 2026-12-10, minggu PTS

**Tujuan:** Merancang alur `FW1`–`FW3` dan uji tangan `FW3` di `docs/04-algorithm.md` dengan nama atribut yang sama persis dengan model data.

**Prompt:**

> (tool AI: Gemini) ini yang di fw 3 bagian uji tangan tabelnya make yang garis garis dah biar enak jarakinnya [...] | Langkah | `<variabel 1>` | `<variabel 2>` | yang begini maksud aing

**Ringkasan jawaban AI:** AI membuat draf `FW1`–`FW3` lengkap dengan flowchart, pseudocode, kasus tepi, dan tabel uji tangan `FW3` yang awalnya memakai tabel garis ASCII lalu diubah ke format tabel Markdown polos.

**Penilaian saya:** kurang

**Koreksi & alasan:** Pada respons sebelumnya, AI sempat memberikan tabel bergaris ASCII (`+---+`) yang kurang cocok dengan gaya tabel Markdown standar di file template (`|---|---|`). Jawaban yang benar memakai tabel Markdown polos dengan nama atribut persis seperti di `03-pattern-abstraction.md` (`kodeMember`, `tanggalCheckIn`, `waktuCheckIn`, `statusAktif`, `idCheckIn`). Bukti pemeriksaan: penelusuran uji tangan `FW3` dengan input `idCheckIn = "CHK-012"`, `kodeMember = "MBR-002"`, `tanggalCheckIn = 2026-12-10`, `waktuCheckIn = "18:45"`, dan `tanggalBerakhir = 2026-12-07` menghasilkan status `Kedaluwarsa` dan output peringatan kedaluwarsa. Koreksi diterapkan pada file `docs/04-algorithm.md`.

**Pilar CT:** Algorithm Design

### J06 · 2026-12-21 · Implementasi Web App (`index.html`, `js/storage.js`, `js/app.js`)

1. **Tool AI:** Gemini
2. **Tahap / File terkait:** PAS · `index.html`, `js/storage.js`, `js/app.js`
3. **Ringkasan prompt:** Meminta kode pengganti starter "Catatan" agar sesuai dengan kasus No. 35 (Gym / studio senam kecil) untuk fitur `FW1` (Data member), `FW2` (Masa aktif), dan `FW3` (Check-in harian) dengan penyimpanan `localStorage`.
4. **Ringkasan jawaban AI:** AI memberikan struktur `index.html` baru, `js/storage.js` dengan key `ct_umkm_23120110005_gym_v1` serta objek JSON (`members` dan `checkIns`), dan `js/app.js` dengan validasi input, perhitungan status aktif, serta fitur Ekspor/Impor JSON.
5. **Kesalahan / kekurangan AI:** Tidak ada (kode langsung jalan saat diuji lewat Live Server di VS Code dan mempertahankan `css/style.css` bawaan starter).
6. **Bukti pemeriksaan & koreksi:** Aplikasi dibuka lewat Live Server (`index.html`), lalu dicoba input member baru, cek status masa aktif, dan catat check-in; data tampil di daftar dan tetap tersimpan saat halaman dimuat ulang.
7. **Penerapan di repo:** Diterapkan ke `index.html`, `js/storage.js`, dan `js/app.js`, lalu di-commit dan di-sync ke branch `main`.

---

### J07 · 2026-12-21 · Penyusunan Tabel Pengujian (`docs/05-testing.md`)

1. **Tool AI:** Gemini
2. **Tahap / File terkait:** PAS · `docs/05-testing.md`
3. **Ringkasan prompt:** Meminta bantuan mengisi tabel pengujian `U01`–`U06` untuk `FW1`–`FW3` beserta kolom **Hasil aktual** dan **Lulus/Gagal**.
4. **Ringkasan jawaban AI:** AI sempat menuliskan draf kolom **Hasil aktual** dan status `Lulus` untuk seluruh baris sebelum pengujian langsung di link live Netlify dijalankan.
5. **Kesalahan / kekurangan AI:** **Kesalahan AI** — Draf hasil aktual dan status `Lulus` tidak seharusnya diisi dari perkiraan sebelum aplikasi benar-benar dijalankan di link live Netlify (`https://beamish-gaufre-bc8588.netlify.app/`), karena melanggar aturan `docs/05-testing.md` yang mewajibkan bukti uji nyata.
6. **Bukti pemeriksaan & koreksi:** Saya menjalankan ulang seluruh skenario `U01`–`U06` secara langsung di link live Netlify (termasuk refresh dan tutup–buka browser untuk `U06`), baru memperbarui kolom **Hasil aktual**, **Lulus/Gagal**, dan baris **Lingkungan uji** sesuai hasil sebenarnya.
7. **Penerapan di repo:** Diperbarui di `docs/05-testing.md` dan status `FW1`–`FW3` diubah menjadi `Teruji` di `README.md` Bagian 5.

---

### J08 · 2026-12-21 · Penyusunan Refleksi Akhir (`docs/06-refleksi.md`) & Finalisasi `README.md`

1. **Tool AI:** Gemini
2. **Tahap / File terkait:** PAS · `docs/06-refleksi.md`, `README.md`
3. **Ringkasan prompt:** Meminta draf `docs/06-refleksi.md` dan pengecekan sisa bagian wajib di `README.md` (Bagian 4, 5, dan 11) sebelum rilis `v-pas`.
4. **Ringkasan jawaban AI:** AI menyusun draf tabel gap blueprint vs realisasi (3 baris), 2 pelajaran utama, 2 kesalahan AI dengan kode entri journal, 2 hal yang akan dilakukan berbeda khas kasus gym, serta mengingatkan sisa placeholder `<isi: ...>` di Bagian 11.
5. **Kesalahan / kekurangan AI:** Tidak ada (seluruh butir sesuai dengan daftar minimum PAS di `README.md` Bagian 9).
6. **Bukti pemeriksaan & koreksi:** Memeriksa ulang `docs/06-refleksi.md` dan `README.md` agar tidak ada sisa `<isi: ...>`, memastikan link Netlify `https://beamish-gaufre-bc8588.netlify.app/` dan video demo YouTube sudah terpasang, lalu menyesuaikan jumlah entri journal dan kesalahan AI di Bagian 11 (`8 entri / 4 kesalahan`).
7. **Penerapan di repo:** Disimpan di `docs/06-refleksi.md` dan `README.md`, siap untuk commit final dan rilis `v-pas`.