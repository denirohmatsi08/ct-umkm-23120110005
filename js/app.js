(() => {
  let state = loadStore();

  const el = {
    memberForm: document.getElementById("member-form"),
    kodeMember: document.getElementById("kode-member"),
    panggilan: document.getElementById("panggilan"),
    tanggalMulai: document.getElementById("tanggal-mulai"),
    tanggalBerakhir: document.getElementById("tanggal-berakhir"),

    checkStatusForm: document.getElementById("check-status-form"),
    statusKodeMember: document.getElementById("status-kode-member"),
    tanggalAcuan: document.getElementById("tanggal-acuan"),

    checkinForm: document.getElementById("checkin-form"),
    idCheckIn: document.getElementById("id-checkin"),
    checkinKodeMember: document.getElementById("checkin-kode-member"),
    tanggalCheckIn: document.getElementById("tanggal-checkin"),
    waktuCheckIn: document.getElementById("waktu-checkin"),

    memberList: document.getElementById("member-list"),
    checkinList: document.getElementById("checkin-list"),
    checkinCount: document.getElementById("checkin-count"),
    emptyState: document.getElementById("empty-state"),

    exportBtn: document.getElementById("export-btn"),
    importBtn: document.getElementById("import-btn"),
    importFile: document.getElementById("import-file"),
    resetBtn: document.getElementById("reset-btn"),
    status: document.getElementById("status")
  };

  function setStatus(message, isError = false) {
    if (!el.status) return;
    el.status.textContent = message;
    el.status.dataset.state = isError ? "error" : "ok";
  }

  function computeStatus(tanggalAcuan, tanggalBerakhir) {
    if (!tanggalAcuan || !tanggalBerakhir) return "Kedaluwarsa";
    return tanggalAcuan <= tanggalBerakhir ? "Aktif" : "Kedaluwarsa";
  }

  function render() {
    el.memberList.innerHTML = "";
    state.members.forEach((m) => {
      const li = document.createElement("li");
      li.className = "note-item";
      li.textContent = `${m.kodeMember} · ${m.panggilan} · s/d ${m.tanggalBerakhir} · [${m.statusAktif}]`;
      el.memberList.appendChild(li);
    });

    el.checkinList.innerHTML = "";
    state.checkIns.forEach((c) => {
      const li = document.createElement("li");
      li.className = "note-item";
      li.textContent = `${c.idCheckIn} · ${c.kodeMember} · ${c.tanggalCheckIn} ${c.waktuCheckIn} · [${c.statusSaatCheckIn}]`;
      el.checkinList.appendChild(li);
    });

    el.checkinCount.textContent = `${state.checkIns.length} check-in`;
    const isEmpty = state.members.length === 0 && state.checkIns.length === 0;
    el.emptyState.hidden = !isEmpty;
  }

  // FW1: Data member
  el.memberForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const kodeMember = el.kodeMember.value.trim();
    const panggilan = el.panggilan.value.trim();
    const tanggalMulai = el.tanggalMulai.value.trim();
    const tanggalBerakhir = el.tanggalBerakhir.value.trim();

    if (!kodeMember || !panggilan) {
      setStatus("Kode dan panggilan wajib diisi.", true);
      return;
    }
    if (!tanggalMulai || !tanggalBerakhir) {
      setStatus("Tanggal mulai dan tanggal berakhir wajib diisi.", true);
      return;
    }
    if (tanggalBerakhir < tanggalMulai) {
      setStatus("Tanggal berakhir tidak boleh sebelum tanggal mulai.", true);
      return;
    }
    const duplicate = state.members.some(
      (m) => m.kodeMember.toLowerCase() === kodeMember.toLowerCase()
    );
    if (duplicate) {
      setStatus(`Kode member sudah dipakai: ${kodeMember}`, true);
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const statusAktif = computeStatus(today, tanggalBerakhir);

    state.members.push({
      kodeMember,
      panggilan,
      tanggalMulai,
      tanggalBerakhir,
      statusAktif
    });
    state = saveStore(state);
    render();
    el.memberForm.reset();
    setStatus(`Member ${kodeMember} tersimpan (${statusAktif}).`);
  });

  // FW2: Cek masa aktif
  el.checkStatusForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const kodeMember = el.statusKodeMember.value.trim();
    const tanggalAcuan = el.tanggalAcuan.value.trim();

    if (!kodeMember || !tanggalAcuan) {
      setStatus("Kode member dan tanggal acuan wajib diisi.", true);
      return;
    }

    const target = state.members.find(
      (m) => m.kodeMember.toLowerCase() === kodeMember.toLowerCase()
    );
    if (!target) {
      setStatus(`Member tidak ditemukan: ${kodeMember}`, true);
      return;
    }

    const statusAktif = computeStatus(tanggalAcuan, target.tanggalBerakhir);
    target.statusAktif = statusAktif;
    state = saveStore(state);
    render();
    setStatus(
      `Status ${target.kodeMember}: ${statusAktif} (berakhir ${target.tanggalBerakhir}).`
    );
  });

  // FW3: Check-in harian
  el.checkinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const idCheckIn = el.idCheckIn.value.trim();
    const kodeMember = el.checkinKodeMember.value.trim();
    const tanggalCheckIn = el.tanggalCheckIn.value.trim();
    const waktuCheckIn = el.waktuCheckIn.value.trim();

    if (!idCheckIn || !waktuCheckIn) {
      setStatus("ID check-in dan waktu wajib diisi.", true);
      return;
    }
    if (!kodeMember || !tanggalCheckIn) {
      setStatus("Kode member dan tanggal check-in wajib diisi.", true);
      return;
    }

    const member = state.members.find(
      (m) => m.kodeMember.toLowerCase() === kodeMember.toLowerCase()
    );
    if (!member) {
      setStatus(`Kode member tidak terdaftar: ${kodeMember}`, true);
      return;
    }

    const statusSaatCheckIn = computeStatus(tanggalCheckIn, member.tanggalBerakhir);
    state.checkIns.push({
      idCheckIn,
      kodeMember: member.kodeMember,
      tanggalCheckIn,
      waktuCheckIn,
      statusSaatCheckIn
    });
    state = saveStore(state);
    render();
    el.checkinForm.reset();

    if (statusSaatCheckIn === "Aktif") {
      setStatus(`Check-in ${idCheckIn} berhasil (Aktif).`);
    } else {
      setStatus(
        `Check-in tercatat (Peringatan: masa aktif Kedaluwarsa untuk ${member.kodeMember}).`,
        true
      );
    }
  });

  // Ekspor / Impor / Reset
  el.exportBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gym-senam-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    setStatus("Data berhasil diekspor ke JSON.");
  });

  el.importBtn.addEventListener("click", () => {
    el.importFile.click();
  });

  el.importFile.addEventListener("change", async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      state = saveStore(JSON.parse(text));
      render();
      setStatus("Data JSON berhasil diimpor.");
    } catch (err) {
      setStatus("File JSON tidak valid.", true);
    } finally {
      event.target.value = "";
    }
  });

  el.resetBtn.addEventListener("click", () => {
    state = resetStoreToSample();
    render();
    setStatus("Data contoh berhasil dipulihkan.");
  });

  render();
})();