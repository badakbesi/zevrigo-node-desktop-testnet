/** Teks antarmuka dua bahasa (Indonesia bawaan, Inggris). Kunci kedua bahasa wajib sama (diperiksa TypeScript). */

export type Lang = 'id' | 'en';

const id = {
  app: {
    nama: 'Zevrigo Node Testnet',
    lencanaJaringan: 'Jaringan testnet',
    spandukPeringatan:
      'TESTNET — jaringan pengujian ketahanan dan keamanan, bukan latihan santai; koin tidak bernilai secara resmi.',
    tutupSpanduk: 'Tutup pemberitahuan',
    menutupAplikasi: 'Menghentikan node dengan aman...',
    menutupAplikasiSub: 'Mohon tunggu sebentar hingga seluruh proses berhenti rapi.',
  },
  tema: {
    labelTombol: 'Ganti tema tampilan',
    sistem: 'Tema: Sistem',
    terang: 'Tema: Terang',
    gelap: 'Tema: Gelap',
  },
  bahasa: {
    labelTombol: 'Ganti bahasa',
  },
  node: {
    judul: 'Node',
    nyalakan: 'Nyalakan node',
    hentikan: 'Hentikan node',
    sedangMenyalakan: 'Menyalakan...',
    sedangMenghentikan: 'Menghentikan...',
    labelStatus: 'Status node',
    status: {
      mati: 'Mati',
      menyala: 'Menyala',
      menyambung: 'Menyambung ke jaringan',
      mengejar: 'Mengejar chain',
      sinkron: 'Sinkron',
      galat: 'Galat',
    },
    tinggiLokal: 'Tinggi blok lokal',
    tinggiJaringan: 'Tinggi jaringan',
    kemajuanSinkron: (lokal: string, jaringan: string) =>
      `${lokal} dari ${jaringan} blok`,
    rekanTersambung: 'Rekan tersambung',
    folderData: 'Folder data',
    bukaFolder: 'Buka folder',
    bantuan:
      'Node tersambung sendiri ke seed resmi testnet; RPC hanya di komputer ini.',
    konfirmasiHentikanJudul: 'Penambang sedang berjalan',
    konfirmasiHentikanIsi:
      'Menghentikan node akan menghentikan penambang terlebih dahulu. Lanjutkan?',
    konfirmasiYa: 'Ya, hentikan semua',
    konfirmasiBatal: 'Batal',
  },
  tambang: {
    judul: 'Menambang',
    labelAlamat: 'Alamat hadiah',
    placeholderAlamat: 'Tempel alamat tzvrg1... dari Zevrigo Wallet Testnet',
    tombolTempel: 'Tempel',
    gagalTempel: 'Tidak dapat membaca papan klip. Silakan tempel langsung dengan Ctrl+V.',
    statusAlamat: {
      kosong: 'Masukkan alamat penerimaan Zevrigo testnet terlebih dahulu.',
      format: 'Format alamat tidak sesuai. Gunakan alamat tzvrg1 huruf kecil dari Zevrigo Wallet Testnet.',
      jaringanLain:
        'Alamat ini berasal dari jaringan lain (bukan jaringan testnet tzvrg1).',
      sah: 'Alamat sah',
      memeriksa: 'Memeriksa alamat...',
    },
    labelJeda: 'Jeda antar blok',
    opsiJeda: {
      satuMenit: '1 menit',
      duaMenit: '2 menit',
      duaMenitRekomendasi: 'disarankan, beban jaringan lebih ringan',
      limaMenit: '5 menit',
    },
    mulai: 'Mulai menambang',
    berhenti: 'Berhenti',
    alasanNonaktif: {
      nodeDanAlamat: 'Nyalakan node hingga sinkron dan isi alamat hadiah yang sah.',
      nodeBelumSinkron: 'Tunggu hingga status node Sinkron sebelum mulai menambang.',
      alamatBelumSah: 'Isi alamat hadiah jaringan testnet (tzvrg1...) yang sah.',
    },
    labelStatus: 'Status penambang',
    status: {
      berhenti: 'Berhenti',
      menambang: 'Menambang blok...',
      menunggu: 'Menunggu jeda',
    },
    blokSesiIni: 'Blok ditemukan sesi ini',
    daftarBlokJudul: '5 blok terakhir yang ditemukan',
    belumAdaBlok: 'Belum ada blok ditemukan pada sesi ini.',
    tinggiBlokPrefix: 'Blok #',
    lihatDiExplorer: 'Lihat di explorer',
    catatanHadiah:
      'Hadiah blok bisa dipakai sesudah 100 blok; saldo dilihat di Zevrigo Wallet Testnet.',
  },
  log: {
    judul: 'Log Aktivitas',
    saring: {
      semua: 'Semua',
      node: 'Node',
      penambang: 'Penambang',
    },
    salinLog: 'Salin log',
    tersalin: 'Tersalin',
    laporkanMasalah: 'Laporkan masalah',
    lompatKeBawah: 'Ke baris terbaru',
    kosong: 'Belum ada catatan aktivitas. Nyalakan node untuk memulai.',
    sumber: {
      node: 'node',
      penambang: 'tambang',
      aplikasi: 'app',
    },
  },
  galat: {
    detailTeknis: 'Detail teknis',
    salinDetail: 'Salin detail',
    tersalin: 'Detail tersalin',
  },
  kaki: {
    panduan: 'Panduan',
    explorer: 'Explorer',
    simulasiGalat: 'Simulasikan galat node',
  },
};

export type Dict = typeof id;

const en: Dict = {
  app: {
    nama: 'Zevrigo Node Testnet',
    lencanaJaringan: 'Testnet network',
    spandukPeringatan:
      'TESTNET — a resilience and security testing network, not a casual playground; coins have no official value.',
    tutupSpanduk: 'Dismiss notice',
    menutupAplikasi: 'Shutting down the node safely...',
    menutupAplikasiSub: 'Please wait a moment until everything stops cleanly.',
  },
  tema: {
    labelTombol: 'Change display theme',
    sistem: 'Theme: System',
    terang: 'Theme: Light',
    gelap: 'Theme: Dark',
  },
  bahasa: {
    labelTombol: 'Change language',
  },
  node: {
    judul: 'Node',
    nyalakan: 'Start node',
    hentikan: 'Stop node',
    sedangMenyalakan: 'Starting...',
    sedangMenghentikan: 'Stopping...',
    labelStatus: 'Node status',
    status: {
      mati: 'Off',
      menyala: 'On',
      menyambung: 'Connecting to network',
      mengejar: 'Catching up chain',
      sinkron: 'Synced',
      galat: 'Error',
    },
    tinggiLokal: 'Local block height',
    tinggiJaringan: 'Network height',
    kemajuanSinkron: (lokal: string, jaringan: string) =>
      `${lokal} of ${jaringan} blocks`,
    rekanTersambung: 'Connected peers',
    folderData: 'Data folder',
    bukaFolder: 'Open folder',
    bantuan:
      'The node connects on its own to the official testnet seeds; RPC is local to this computer only.',
    konfirmasiHentikanJudul: 'The miner is running',
    konfirmasiHentikanIsi:
      'Stopping the node will stop the miner first. Continue?',
    konfirmasiYa: 'Yes, stop everything',
    konfirmasiBatal: 'Cancel',
  },
  tambang: {
    judul: 'Mining',
    labelAlamat: 'Reward address',
    placeholderAlamat: 'Paste a tzvrg1... address from Zevrigo Wallet Testnet',
    tombolTempel: 'Paste',
    gagalTempel: 'Could not read the clipboard. Please paste directly with Ctrl+V.',
    statusAlamat: {
      kosong: 'Enter a Zevrigo testnet receiving address first.',
      format: 'Invalid address format. Use a lowercase tzvrg1 address from Zevrigo Wallet Testnet.',
      jaringanLain:
        'This address belongs to another network (not the tzvrg1 testnet network).',
      sah: 'Valid address',
      memeriksa: 'Checking address...',
    },
    labelJeda: 'Delay between blocks',
    opsiJeda: {
      satuMenit: '1 minute',
      duaMenit: '2 minutes',
      duaMenitRekomendasi: 'recommended, lighter load on the network',
      limaMenit: '5 minutes',
    },
    mulai: 'Start mining',
    berhenti: 'Stop',
    alasanNonaktif: {
      nodeDanAlamat: 'Start the node until it is synced and enter a valid reward address.',
      nodeBelumSinkron: 'Wait until the node status is Synced before you start mining.',
      alamatBelumSah: 'Enter a valid testnet reward address (tzvrg1...).',
    },
    labelStatus: 'Miner status',
    status: {
      berhenti: 'Stopped',
      menambang: 'Mining a block...',
      menunggu: 'Waiting for delay',
    },
    blokSesiIni: 'Blocks found this session',
    daftarBlokJudul: 'Last 5 blocks found',
    belumAdaBlok: 'No blocks found this session yet.',
    tinggiBlokPrefix: 'Block #',
    lihatDiExplorer: 'View in explorer',
    catatanHadiah:
      'Block rewards can be spent after 100 blocks; check the balance in Zevrigo Wallet Testnet.',
  },
  log: {
    judul: 'Activity Log',
    saring: {
      semua: 'All',
      node: 'Node',
      penambang: 'Miner',
    },
    salinLog: 'Copy log',
    tersalin: 'Copied',
    laporkanMasalah: 'Report an issue',
    lompatKeBawah: 'Jump to latest',
    kosong: 'No activity logged yet. Start the node to begin.',
    sumber: {
      node: 'node',
      penambang: 'miner',
      aplikasi: 'app',
    },
  },
  galat: {
    detailTeknis: 'Technical details',
    salinDetail: 'Copy details',
    tersalin: 'Details copied',
  },
  kaki: {
    panduan: 'Guide',
    explorer: 'Explorer',
    simulasiGalat: 'Simulate a node error',
  },
};

export const TEKS: Record<Lang, Dict> = { id, en };
