export type ActivityCategory =
  | 'Semua'
  | 'Alam & Lingkungan'
  | 'Budaya & Tradisi'
  | 'Pertanian & Kuliner'
  | 'Edukasi & Outbound';

export type VisitorProfileId = 'keluarga' | 'sekolah' | 'studi_banding' | 'komunitas';
export type VisitDurationId = 'setengah_hari' | 'sehari_penuh' | 'live_in_2h1m';

export interface ActivityItem {
  id: string;
  title: string;
  category: Exclude<ActivityCategory, 'Semua'>;
  durationHint: string;
  audience: string;
  summary: string;
  whatYouDo: string[];
  image?: string;
  imageCaption?: string;
  featured?: boolean;
}

export interface ProfilePreset {
  id: VisitorProfileId;
  label: string;
  shortDesc: string;
  recommendedFocus: string;
  itineraries: Record<VisitDurationId, {
    title: string;
    flow: { timeLabel: string; activity: string; detail: string }[];
  }>;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_pentingsari_merapi_1795415968232.jpg',
  alt: 'Pemandangan pagi Desa Wisata Pentingsari dengan rumah joglo tradisional, sawah terasering hijau, dan siluet Gunung Merapi di latar belakang',
  caption: 'Fig. 1 — Lanskap Dusun Pentingsari di lereng selatan Gunung Merapi, Desa Umbulharjo, Cangkringan, Sleman.',
};

export const HOMESTAY_MEDIA = {
  image: '/src/assets/images/homestay_pendopo_village_1795415968591.jpg',
  alt: 'Rumah homestay warga dengan arsitektur Jawa tradisional, beranda kayu, dan kebun tropis asri di Desa Wisata Pentingsari',
  caption: 'Fig. 6 — Suasana homestay warga yang dikelilingi pekarangan hijau untuk pengalaman tinggal bersama (live-in).',
};

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'bajak-sawah',
    title: 'Bajak Sawah & Tanam Padi Tradisional',
    category: 'Pertanian & Kuliner',
    durationHint: '± 1,5 – 2 Jam',
    audience: 'Keluarga, Sekolah, Komunitas',
    summary:
      'Turun langsung ke petak sawah terasering lereng Merapi bersama petani dusun untuk belajar mengolah lahan basah dan menanam bibit padi (tandur).',
    whatYouDo: [
      'Mengenakan caping bambu dan mengenal cara kerja membajak sawah tradisional.',
      'Mempraktikkan teknik menanam padi mundur (tandur) secara bergotong-royong.',
      'Memahami sistem irigasi subak/pedesaan serta ketahanan pangan warga lereng Merapi.',
    ],
    image: '/assets/aistudio/SYI00022_8ca05998.jpeg',
    imageCaption: 'Fig. 2 — Peserta rombongan pelajar turun langsung ke lumpur sawah menanam bibit padi (tandur) di Pentingsari.',
    featured: true,
  },
  {
    id: 'membatik-janur',
    title: 'Kreasi Anyaman Janur & Membatik Canting',
    category: 'Budaya & Tradisi',
    durationHint: '± 1,5 – 2 Jam',
    audience: 'Pelajar (Kelas 8), Keluarga, Umum',
    summary:
      'Duduk lesehan di pendopo bersama satu angkatan untuk belajar merangkai janur kelapa menjadi bentuk unik—seperti belalang, ulat zigzag, atau keris—serta mengenal teknik membatik canting.',
    whatYouDo: [
      'Merangkai daun janur segar bersama pemandu lokal menjadi kerajinan belalang, keris, atau hiasan anyaman.',
      'Seru-seruan membandingkan hasil karya bersama teman sekelompok di pendopo desa pada sesi sore atau malam.',
      'Mencoba teknik dasar mencanting malam di atas kain batik kecil sebagai kenang-kenangan pulang.',
    ],
    image: '/assets/aistudio/IMG_7488_c5c9d557.jpeg',
    imageCaption: 'Fig. 3 — Peserta rombongan pelajar memamerkan hasil kreasi anyaman janur di pendopo Desa Wisata Pentingsari.',
    featured: true,
  },
  {
    id: 'gamelan-tari',
    title: 'Karawitan Gamelan & Tari Tradisional',
    category: 'Budaya & Tradisi',
    durationHint: '± 1,5 Jam',
    audience: 'Sekolah, Kampus, Keluarga, Studi Banding',
    summary:
      'Belajar menabuh perangkat gamelan Jawa laras pelog/slendro serta mengenal gerak dasar tari tradisional bersama sanggar seni warga.',
    whatYouDo: [
      'Pengenalan instrumen gamelan seperti saron, bonang, kenong, kendang, dan gong.',
      'Berlatih memainkan gending sederhana secara harmonis sebagai latihan kekompakan tim.',
      'Menyaksikan atau ikut mencoba gerak tari rakyat dan kesenian tradisional dusun.',
    ],
    image: '/assets/aistudio/IMG_7497_5602e1c8.png',
    imageCaption: 'Fig. 4 — Rombongan pelajar berlatih menabuh perangkat gamelan Jawa bersama pendamping seni di Desa Wisata Pentingsari.',
    featured: true,
  },
  {
    id: 'jelajah-alam',
    title: 'Tracking Alam, Sungai Kuning & Situs Lokal',
    category: 'Alam & Lingkungan',
    durationHint: '± 1,5 – 2 Jam',
    audience: 'Keluarga, Komunitas, Sekolah',
    summary:
      'Menyusuri jalur hijau pedesaan di tepian Sungai Kuning dan Lembah Kali Kuning untuk mengenal ekologi lereng Merapi serta situs bersejarah desa.',
    whatYouDo: [
      'Berjalan kaki melintasi jembatan bambu, kebun rakyat, dan jalur setapak yang teduh.',
      'Mengunjungi titik alam dan budaya setempat seperti kawasan Pancuran Suci atau Goa Ledok.',
      'Mendengarkan cerita pemandu lokal mengenai konservasi air, tanah vulkanik, dan sejarah dusun.',
    ],
  },
  {
    id: 'kopi-kuliner',
    title: 'UMKM Kopi Merapi, Pengolahan Tradisional & Kuliner Desa',
    category: 'Pertanian & Kuliner',
    durationHint: '± 1 – 1,5 Jam',
    audience: 'Pelajar (Kelas 8), Komunitas, Keluarga, Studi Banding',
    summary:
      'Mengunjungi sentra UMKM kopi warga yang memiliki ruang produksi, lab kopi, dan ruang display untuk melihat bagaimana biji kopi lereng Merapi diolah hingga menjadi produk bernilai ekonomi bagi masyarakat.',
    whatYouDo: [
      'Meninjau langsung area Ruang Produksi, Lab. Kopi, dan Display Kopi milik UMKM lokal di Dusun Pentingsari.',
      'Mempelajari proses pemilihan biji kopi, penyangraian tradisional, hingga pengemasan produk kopi khas lereng Merapi.',
      'Mengenal olahan pangan rakyat lainnya seperti tempe dan jamu tradisional yang menopang ekonomi berkelanjutan warga.',
    ],
    image: '/assets/aistudio/IMG_7496_1335999c.png',
    imageCaption: 'Fig. 5 — Kunjungan pelajar ke sentra UMKM Kopi Merapi (Ruang Produksi, Lab. Kopi, dan Display Kopi) di Desa Wisata Pentingsari.',
    featured: true,
  },
  {
    id: 'outbound-studi-banding',
    title: 'Permainan Tradisional & Studi Tata Kelola Dewi Peri',
    category: 'Edukasi & Outbound',
    durationHint: '± 2 – 3 Jam',
    audience: 'Sekolah, Kampus, Instansi Studi Banding',
    summary:
      'Menggabungkan aktivitas luar ruang berbasis permainan rakyat (egrang, gobak sodor, bakiak) atau sesi diskusi tata kelola pariwisata berkelanjutan bersama pengelola.',
    whatYouDo: [
      'Outbound edukatif di alam terbuka untuk melatih kerja sama melalui permainan tradisional Jawa.',
      'Sesi paparan dan diskusi interaktif bagi instansi atau kampus seputar manajemen Desa Wisata Pentingsari.',
      'Berbagi praktik baik pemberdayaan masyarakat, pengelolaan homestay warga, dan pelestarian lingkungan.',
    ],
  },
];

export const VISITOR_PROFILES: ProfilePreset[] = [
  {
    id: 'keluarga',
    label: 'Keluarga',
    shortDesc: 'Ritme santai, ramah anak, dan dekat dengan alam serta tradisi.',
    recommendedFocus:
      'Kombinasi pengenalan alam yang ringan, kegiatan membatik atau membuat kerajinan, serta mencicipi kuliner desa bersama keluarga.',
    itineraries: {
      setengah_hari: {
        title: 'Kunjungan Pagi / Sore Santai Keluarga',
        flow: [
          { timeLabel: 'Tahap 1', activity: 'Penyambutan & Pengenalan Dusun', detail: 'Minuman sambutan hangat di pendopo dan pengenalan singkat kehidupan warga lereng Merapi.' },
          { timeLabel: 'Tahap 2', activity: 'Workshop Membatik atau Janur', detail: 'Aktivitas kreatif santai yang dapat diikuti anak-anak dan orang tua bersama perajin lokal.' },
          { timeLabel: 'Tahap 3', activity: 'Jalan Pagi Menyusuri Kebun & Sawah', detail: 'Tracking ringan melihat tanaman pekarangan, kopi, dan panorama hijau pedesaan.' },
        ],
      },
      sehari_penuh: {
        title: 'Eksplorasi Sehari Penuh Bersama Keluarga',
        flow: [
          { timeLabel: 'Pagi', activity: 'Tracking Alam & Belajar Tandur Padi', detail: 'Berjalan menyusuri jalur hijau dusun dan mencoba menanam padi bersama petani.' },
          { timeLabel: 'Siang', activity: 'Santap Hidangan Dapur Desa', detail: 'Menikmati masakan tradisional Jawa yang diolah dengan bahan segar dari lingkungan sekitar.' },
          { timeLabel: 'Sore', activity: 'Membatik Canting & Gamelan Ringan', detail: 'Mengenal seni tradisi Jawa sebelum menutup kunjungan dengan seduhan kopi atau jamu desa.' },
        ],
      },
      live_in_2h1m: {
        title: 'Pengalaman Live-In Keluarga (2 Hari 1 Malam)',
        flow: [
          { timeLabel: 'Hari 1', activity: 'Berbaur di Homestay, Membatik & Karawitan', detail: 'Check-in ke rumah induk semang, belajar membatik, dan menikmati suasana malam desa yang tenang.' },
          { timeLabel: 'Malam', activity: 'Ramah Tamah & Kesenian Rakyat', detail: 'Mengobrol bersama keluarga tuan rumah dan menikmati sajian malam atau pentas seni warga.' },
          { timeLabel: 'Hari 2', activity: 'Jalan Pagi, Bajak Sawah & Pengolahan Kopi', detail: 'Sarapan tradisional, turun ke sawah, dan melihat proses sangrai kopi lereng Merapi sebelum pulang.' },
        ],
      },
    },
  },
  {
    id: 'sekolah',
    label: 'Sekolah & Kampus',
    shortDesc: 'Relatable untuk live-in angkatan kelas 8 SMP hingga mahasiswa: menginap di rumah induk semang, kreasi janur, main lumpur di sawah, dan outbound.',
    recommendedFocus:
      'Pengalaman nyata keluar dari zona nyaman: tidur di rumah warga bersama teman sekelompok, kreasi janur di pendopo, tanam padi di sawah, hingga melatih kekompakan satu angkatan.',
    itineraries: {
      setengah_hari: {
        title: 'Kunjungan Edukasi Lapangan (Half-Day)',
        flow: [
          { timeLabel: 'Tahap 1', activity: 'Pengarahan & Permainan Tradisional', detail: 'Ice breaking seru satu angkatan lewat permainan rakyat seperti egrang, bakiak panjang, atau gobak sodor.' },
          { timeLabel: 'Tahap 2', activity: 'Bajak Sawah & Tanam Padi (Tandur)', detail: 'Turun nyeker ke lumpur sawah mengenakan caping untuk belajar membajak dan menanam bibit padi.' },
          { timeLabel: 'Tahap 3', activity: 'Kreasi Janur, Batik & Gamelan', detail: 'Sesi praktik kerajinan janur, membatik canting, atau menabuh gamelan berkelompok di pendopo.' },
        ],
      },
      sehari_penuh: {
        title: 'Program Edukasi & Outbound Sehari Penuh',
        flow: [
          { timeLabel: 'Pagi', activity: 'Tracking Alam Merapi & Outbound', detail: 'Menyusuri jalur hijau dusun, menyeberangi Sungai Kuning, dan permainan kekompakan kelompok.' },
          { timeLabel: 'Siang', activity: 'Bajak Sawah & Santap Siang Bersama', detail: 'Basah-basahan menanam padi lalu membersihkan diri dan makan siang masakan desa bersama teman.' },
          { timeLabel: 'Sore', activity: 'Kreasi Janur, Gamelan & Pembuatan Tempe', detail: 'Duduk bersama di pendopo merangkai janur, belajar karawitan, dan mengenal pangan tradisional.' },
        ],
      },
      live_in_2h1m: {
        title: 'Program Live-In Angkatan Sekolah (2 Hari 1 Malam)',
        flow: [
          { timeLabel: 'Hari 1 Sore', activity: 'Pembagian Rumah Induk Semang & Kunjungan UMKM Kopi', detail: 'Dibagi ke kelompok kecil untuk menginap di rumah warga, lalu mengunjungi sentra UMKM Kopi Merapi (Ruang Produksi, Lab. Kopi, dan Display Kopi) melihat pengolahan kopi desa.' },
          { timeLabel: 'Hari 1 Malam', activity: 'Kreasi Janur, Gamelan & Malam Keakraban di Pendopo', detail: 'Berkumpul satu angkatan di pendopo membuat kerajinan anyaman janur (belalang & zigzag), berlatih gamelan, serta menikmati hidangan hangat.' },
          { timeLabel: 'Hari 2 Pagi', activity: 'Bantu Warga, Bajak Sawah, Outbound & Pamitan', detail: 'Bangun pagi membantu aktivitas ringan tuan rumah, turun ke sawah berlumpur menanam padi, main permainan tradisional, lalu berpamitan haru dengan induk semang.' },
        ],
      },
    },
  },
  {
    id: 'studi_banding',
    label: 'Instansi Studi Banding',
    shortDesc: 'Pendalaman tata kelola desa wisata berkelanjutan dan pemberdayaan warga.',
    recommendedFocus:
      'Dialog langsung bersama pengelola Dewi Peri mengenai kelembagaan, manajemen homestay warga, konservasi lingkungan, dan ekonomi sirkular desa.',
    itineraries: {
      setengah_hari: {
        title: 'Diskusi Tata Kelola & Observasi Lapangan',
        flow: [
          { timeLabel: 'Tahap 1', activity: 'Paparan Kelembagaan Desa Wisata', detail: 'Sesi pemaparan sejarah, struktur pengelola (Pokdarwis/Dewi Peri), dan prinsip pariwisata berkelanjutan.' },
          { timeLabel: 'Tahap 2', activity: 'Tanya Jawab Manajemen Homestay & Paket', detail: 'Diskusi pembagian peran warga, standar pelayanan tamu, dan pelibatan UMKM dusun.' },
          { timeLabel: 'Tahap 3', activity: 'Tinjau Lapangan Area Aktivitas & Homestay', detail: 'Melihat langsung kesiapan pendopo, homestay warga, dan titik-titik edukasi.' },
        ],
      },
      sehari_penuh: {
        title: 'Studi Banding Komprehensif & Praktik Wisata',
        flow: [
          { timeLabel: 'Pagi', activity: 'Forum Diskusi Tata Kelola Berkelanjutan', detail: 'Bedah strategi pengembangan desa wisata berbasis masyarakat dan ketangguhan lereng Merapi.' },
          { timeLabel: 'Siang', activity: 'Observasi Dapur Warga & Unit Usaha Desa', detail: 'Meninjau pengolahan kopi, kerajinan batik, serta rantai pasok kuliner lokal.' },
          { timeLabel: 'Sore', activity: 'Pengalaman Singkat Budaya & Evaluasi', detail: 'Merasakan langsung layanan pemandu lokal saat sesi karawitan atau tracking desa.' },
        ],
      },
      live_in_2h1m: {
        title: 'Studi Banding Mendalam & Live-In (2H1M)',
        flow: [
          { timeLabel: 'Hari 1', activity: 'Forum Kelembagaan & Observasi Homestay', detail: 'Diskusi strategis bersama pengurus desa sekaligus merasakan langsung sistem pengelolaan homestay.' },
          { timeLabel: 'Malam', activity: 'Dialog Komunitas Bersama Tokoh Warga', detail: 'Mendengar perspektif induk semang dan pelaku seni dalam menjaga keaslian budaya lokal.' },
          { timeLabel: 'Hari 2', activity: 'Simulasi Alur Kunjungan Wisatawan', detail: 'Mengikuti langsung alur wisata alam dan pertanian dari sudut pandang tamu.' },
        ],
      },
    },
  },
  {
    id: 'komunitas',
    label: 'Komunitas',
    shortDesc: 'Kebersamaan akrab, eksplorasi alam, kopi desa, dan seni budaya.',
    recommendedFocus:
      'Menyatukan anggota komunitas lewat aktivitas luar ruang yang menyegarkan, sesi minum kopi bersama, dan pengalaman budaya yang berkesan.',
    itineraries: {
      setengah_hari: {
        title: 'Gathering Singkat Komunitas di Desa',
        flow: [
          { timeLabel: 'Tahap 1', activity: 'Tracking Alam Lereng Merapi', detail: 'Jalan santai menyusuri jalur hijau, Sungai Kuning, dan spot alam pedesaan.' },
          { timeLabel: 'Tahap 2', activity: 'Pengolahan & Seduh Kopi Merapi', detail: 'Belajar proses sangrai tradisional dan berkumpul santai menikmati kopi rakyat.' },
          { timeLabel: 'Tahap 3', activity: 'Permainan Tradisional atau Membatik', detail: 'Aktivitas kelompok ringan yang memicu keakraban antaranggota.' },
        ],
      },
      sehari_penuh: {
        title: 'Temu Komunitas Sehari Penuh',
        flow: [
          { timeLabel: 'Pagi', activity: 'Outbound & Permainan Rakyat di Alam Terbuka', detail: 'Membangun kekompakan lewat permainan tradisional di udara sejuk pegunungan.' },
          { timeLabel: 'Siang', activity: 'Kuliner Tradisional & Diskusi Komunitas', detail: 'Penggunaan pendopo untuk sesi ramah tamah komunitas ditemani hidangan desa.' },
          { timeLabel: 'Sore', activity: 'Workshop Gamelan & Kopi Merapi', detail: 'Menutup hari dengan harmoni karawitan Jawa dan cerita budaya lokal.' },
        ],
      },
      live_in_2h1m: {
        title: 'Retreat & Live-In Komunitas (2H1M)',
        flow: [
          { timeLabel: 'Hari 1', activity: 'Penyambutan, Batik & Malam Keakraban', detail: 'Menghabiskan sore kreatif bersama warga dan berkumpul hangat di pendopo pada malam hari.' },
          { timeLabel: 'Hari 2 Pagi', activity: 'Tracking Sunrise Pedesaan & Tanam Padi', detail: 'Menghirup udara pagi lereng Merapi dan beraktivitas di sawah bersama.' },
          { timeLabel: 'Hari 2 Siang', activity: 'Kopi Merapi & Perpisahan Warga', detail: 'Sesi santai penutup sebelum bertukar salam dengan keluarga tuan rumah.' },
        ],
      },
    },
  },
];

export const LIVE_IN_PILLARS = [
  {
    label: 'Tinggal Bersama Induk Semang',
    description:
      'Pengunjung tidak menginap di hotel terpisah, melainkan tinggal di rumah-rumah warga yang telah ditata bersih dan nyaman. Anda dapat berinteraksi hangat secara langsung dengan keluarga tuan rumah.',
  },
  {
    label: 'Kuliner & Dapur Tradisional',
    description:
      'Menikmati hidangan rumahan khas pedesaan Sleman—mulai dari sayur desa, tempe, hingga minuman hangat jahe atau kopi lokal yang disiapkan langsung oleh keluarga pemilik homestay.',
  },
  {
    label: 'Kearifan Lokal Lereng Merapi',
    description:
      'Belajar bagaimana masyarakat Dusun Pentingsari hidup berdampingan secara harmonis dengan alam Gunung Merapi melalui tata guna lahan, pelestarian sumber air, dan gotong royong.',
  },
  {
    label: 'Etika Pariwisata Berkelanjutan',
    description:
      'Tamu diajak menghormati adat sopan santun setempat, menjaga kebersihan lingkungan tanpa sampah plastik berlebih, serta menghargai ritme keseharian warga desa.',
  },
];
