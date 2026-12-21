const STORAGE_KEY = "ct_umkm_23120110005_gym_v1";

const DEFAULT_DATA = {
  members: [
    {
      kodeMember: "MBR-001",
      panggilan: "Rama",
      tanggalMulai: "2026-12-01",
      tanggalBerakhir: "2026-12-31",
      statusAktif: "Aktif"
    },
    {
      kodeMember: "MBR-002",
      panggilan: "Dina",
      tanggalMulai: "2026-11-07",
      tanggalBerakhir: "2026-12-07",
      statusAktif: "Kedaluwarsa"
    }
  ],
  checkIns: []
};

function createEmptyStore() {
  return {
    members: [],
    checkIns: []
  };
}

function normalizeStore(raw) {
  if (!raw || typeof raw !== "object") {
    return createEmptyStore();
  }
  const members = Array.isArray(raw.members) ? raw.members : [];
  const checkIns = Array.isArray(raw.checkIns) ? raw.checkIns : [];
  return {
    members: members.map((m) => ({
      kodeMember: String(m.kodeMember || "").trim(),
      panggilan: String(m.panggilan || "").trim(),
      tanggalMulai: String(m.tanggalMulai || "").trim(),
      tanggalBerakhir: String(m.tanggalBerakhir || "").trim(),
      statusAktif: m.statusAktif === "Kedaluwarsa" ? "Kedaluwarsa" : "Aktif"
    })),
    checkIns: checkIns.map((c) => ({
      idCheckIn: String(c.idCheckIn || "").trim(),
      kodeMember: String(c.kodeMember || "").trim(),
      tanggalCheckIn: String(c.tanggalCheckIn || "").trim(),
      waktuCheckIn: String(c.waktuCheckIn || "").trim(),
      statusSaatCheckIn: c.statusSaatCheckIn === "Kedaluwarsa" ? "Kedaluwarsa" : "Aktif"
    }))
  };
}

function loadStore() {
  try {
    const rawText = window.localStorage.getItem(STORAGE_KEY);
    if (!rawText) {
      const seeded = normalizeStore(DEFAULT_DATA);
      saveStore(seeded);
      return seeded;
    }
    return normalizeStore(JSON.parse(rawText));
  } catch (err) {
    return createEmptyStore();
  }
}

function saveStore(store) {
  const clean = normalizeStore(store);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  return clean;
}

function resetStoreToSample() {
  return saveStore(DEFAULT_DATA);
}