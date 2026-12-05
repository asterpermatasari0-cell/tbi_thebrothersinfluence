export type PillarKey = 'profil' | 'online' | 'kesadaran' | 'visimisi';

export type MainViewMode =
  | 'public'
  | 'codex'
  | 'kapsul-waktu'
  | 'golden-dawn'
  | 'donatur-abadi'
  | 'admin';

export type CodexVolumeId =
  | 'codex-01'
  | 'codex-02'
  | 'codex-03'
  | 'codex-04'
  | 'codex-05'
  | 'codex-06';

export type OrbitCodexFrontSectionId =
  | 'rak-blog-codex'
  | 'apa-itu-codex'
  | 'pengantar-codex'
  | 'memahami-codex';

export type OrbitCodexSectionId = OrbitCodexFrontSectionId | CodexVolumeId;

export type OrbitCodexPageMode = 'front' | CodexVolumeId;

export interface CodexChapter {
  number: string;
  title: string;
  readingTime: string;
  paragraphs: string[];
}

export interface CodexVolume {
  id: CodexVolumeId;
  code: string;
  title: string;
  subtitle: string;
  orbitDomain: string;
  accession: string;
  image: string;
  summary: string;
  pages?: string[];
  axioms: string[];
  chapters: CodexChapter[];
  memberGuide: string;
}

export interface CodexBlogEntry {
  id: number;
  codexCode: string;
  title: string;
  author: string;
  date: string;
  image: string;
  content: string;
  pages?: string[];
}

export type QuickStyleName =
  | 'Normal'
  | 'No Spacing'
  | 'Heading 1'
  | 'Heading 2'
  | 'Heading 3'
  | 'Title';

export type TextAlignOption = 'left' | 'center' | 'right' | 'justify';

export type CaseTransformOption =
  | 'sentence'
  | 'lowercase'
  | 'uppercase'
  | 'capitalize'
  | 'toggle';

export interface TextFormattingConfig {
  fontSize: number;
  stylePreset: QuickStyleName;
  align: TextAlignOption;
  bold: boolean;
  italic: boolean;
  underline: boolean;
}

export const FONT_SIZE_STEPS = [
  8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48,
] as const;

export const QUICK_STYLE_OPTIONS: {
  name: QuickStyleName;
  label: string;
  sampleClass: string;
  desc: string;
}[] = [
  {
    name: 'Normal',
    label: 'Normal',
    sampleClass: 'font-sans text-sm font-normal text-slate-800',
    desc: 'Paragraf standar ruang baca',
  },
  {
    name: 'No Spacing',
    label: 'No Spacing',
    sampleClass: 'font-sans text-sm font-normal leading-tight text-slate-800',
    desc: 'Teks rapat tanpa spasi antarbaris ekstra',
  },
  {
    name: 'Heading 1',
    label: 'Heading 1',
    sampleClass: 'font-serif text-base font-bold text-[#141888]',
    desc: 'Subjudul utama bagian (20pt)',
  },
  {
    name: 'Heading 2',
    label: 'Heading 2',
    sampleClass: 'font-serif text-sm font-bold text-[#0B0F4C]',
    desc: 'Subjudul tingkat dua (16pt)',
  },
  {
    name: 'Heading 3',
    label: 'Heading 3',
    sampleClass: 'font-serif text-xs font-bold text-[#5B21B6]',
    desc: 'Subjudul tingkat tiga (14pt)',
  },
  {
    name: 'Title',
    label: 'Title',
    sampleClass: 'font-serif text-lg font-extrabold text-slate-950',
    desc: 'Judul maklumat utama (26pt)',
  },
];

export const DEFAULT_TEXT_FORMATTING: TextFormattingConfig = {
  fontSize: 11,
  stylePreset: 'Normal',
  align: 'left',
  bold: false,
  italic: false,
  underline: false,
};

export interface SectionPillar {
  title: string;
  image: string;
  desc: string;
  pages?: string[];
  formatting?: TextFormattingConfig;
}

export type SectionDataMap = Record<PillarKey, SectionPillar>;

export type ProgramCategory = 'online' | 'kesadaran';

export interface OnlineBlog {
  id: number;
  program?: ProgramCategory;
  title: string;
  image: string;
  author: string;
  date: string;
  blog: string;
  pdfTotalPages?: number;
  pdfDocumentCode?: string;
  nextPages?: string[];
  pdfOpeningPages?: string[];
  pages?: string[];
  readByMember?: boolean;
  formatting?: TextFormattingConfig;
}

export interface LibraryBook {
  id: number;
  title: string;
  author: string;
  category: string;
  year: string;
  accession: string;
}

export interface SiteLanguage {
  name: string;
  nativeLabel: string;
  code: string;
  shortName: string;
}

export type LegalPolicyKey = 'privasi' | 'syarat' | 'pengembalian';

export type ActionModalKey =
  | 'tambah-buku'
  | 'sukarelawan'
  | 'mitra'
  | 'menyumbangkan'
  | 'membantu'
  | 'hubungi-kami'
  | 'sarankan-edit';

export const ASSET_IMAGES = {
  profil: '/src/assets/images/library_sanctum_profil_1794078525736.jpg',
  kesadaran: '/src/assets/images/consciousness_sanctum_kesadaran_1794078526334.jpg',
  visimisi: '/src/assets/images/civilization_compass_visimisi_1794078527540.jpg',
  blogManuscript: '/src/assets/images/blog_classical_manuscript_1794078527333.jpg',
  blogCosmos: '/src/assets/images/blog_sapphire_cosmos_1794078529097.jpg',
  blogReadingHall: '/src/assets/images/blog_reading_hall_1794078530625.jpg',
} as const;

export const ORBIT_CODEX_SUBMENU: {
  id: OrbitCodexSectionId;
  label: string;
  subtitle: string;
  isDedicatedPage: boolean;
}[] = [
  {
    id: 'rak-blog-codex',
    label: 'Rak Blog Codex',
    subtitle: 'Kumpulan Kajian, Anotasi & Esai Manuskrip Codex',
    isDedicatedPage: false,
  },
  {
    id: 'apa-itu-codex',
    label: 'Apa Itu Codex',
    subtitle: 'Definisi, Hakikat & Fondasi Sistem Manuskrip TBI',
    isDedicatedPage: false,
  },
  {
    id: 'pengantar-codex',
    label: 'Pengantar Codex',
    subtitle: 'Latar Belakang Kurikulum & Tata Urutan Enam Lingkar',
    isDedicatedPage: false,
  },
  {
    id: 'memahami-codex',
    label: 'Memahami Codex',
    subtitle: 'Metodologi Pembacaan Nyaman & Kontemplasi bagi Member',
    isDedicatedPage: false,
  },
  {
    id: 'codex-01',
    label: 'Codex 01',
    subtitle: 'Halaman Khusus: Fondasi Ontologi & Logika Klasik',
    isDedicatedPage: true,
  },
  {
    id: 'codex-02',
    label: 'Codex 02',
    subtitle: 'Halaman Khusus: Hermeneutika Simbol & Bahasa Kosmik',
    isDedicatedPage: true,
  },
  {
    id: 'codex-03',
    label: 'Codex 03',
    subtitle: 'Halaman Khusus: Alkimia Kognitif & Kontemplasi Batin',
    isDedicatedPage: true,
  },
  {
    id: 'codex-04',
    label: 'Codex 04',
    subtitle: 'Halaman Khusus: Arsitektur Etika & Persaudaraan',
    isDedicatedPage: true,
  },
  {
    id: 'codex-05',
    label: 'Codex 05',
    subtitle: 'Halaman Khusus: Harmoni Sains, Geometri & Peradaban',
    isDedicatedPage: true,
  },
  {
    id: 'codex-06',
    label: 'Codex 06',
    subtitle: 'Halaman Khusus: Sintesis Paripurna Lintas Zaman',
    isDedicatedPage: true,
  },
];

export const DEFAULT_APA_ITU_CODEX = {
  title: 'Apa Itu Codex — Sistem Manuskrip & Orbit Kesadaran TBI',
  subtitle:
    'Enam Lingkar Kurikulum Esoteris dan Intelektual yang Menyatukan Khazanah Pustaka Klasik dengan Pencerahan Modern',
  image: ASSET_IMAGES.blogManuscript,
  description:
    'Di dalam Sanctum The Brothers Influence (TBI), Codex bukan sekadar buku atau kumpulan arsip statis, melainkan peta navigasi intelektual yang disusun ke dalam enam lingkar orbit kesadaran (Codex 01 hingga Codex 06). Setiap Codex merepresentasikan tahapan pendalaman—mulai dari penjernihan nalar dasar, pembacaan simbol-simbol kebijaksanaan, transmutasi karakter batin, hingga kontribusi nyata bagi peradaban manusia.',
  principles: [
    'Struktur Berjenjang: Tersusun rapi dari Codex 01 (Fondasi Nalar) menuju Codex 06 (Sintesis Peradaban).',
    'Rak Blog Codex Terpadu: Ruang anotasi hidup tempat dewan kurator dan peneliti menerbitkan ulasan naskah secara berkala.',
    'Halaman Baca Mandiri: Setiap Codex 01–06 memiliki ruang baca khusus yang dirancang agar nyaman dibaca oleh setiap member.',
  ],
};

export const DEFAULT_PENGANTAR_CODEX = {
  title: 'Pengantar Codex — Gerbang Awal Menuju Enam Orbit Pengetahuan',
  subtitle:
    'Mengapa Pengetahuan Perlu Ditata ke dalam Lingkar Orbit yang Berkesinambungan',
  image: ASSET_IMAGES.blogReadingHall,
  description:
    'Pengantar Codex disusun untuk memberikan orientasi menyeluruh bagi setiap member sebelum memasuki halaman baca masing-masing Codex (Codex 01 hingga Codex 06). Dalam tradisi keilmuan klasik, seorang pembelajar tidak langsung melompat ke puncak metafisika tanpa terlebih dahulu menata perangkat logika, bahasa, dan ketenangan batinnya.',
  highlights: [
    'Urutan Kronologis & Epistemologis: Dimulai dari ketertiban berpikir (Codex 01), penafsiran simbol (Codex 02), hingga penjernihan batin (Codex 03).',
    'Keseimbangan Teori & Amal: Dilanjutkan dengan etika persaudaraan (Codex 04), keteraturan kosmos-sains (Codex 05), dan warisan peradaban (Codex 06).',
    'Akses Terbuka & Terstruktur: Setiap member dapat berpindah antar-halaman Codex dengan nyaman sesuai ritme studinya.',
  ],
};

export const DEFAULT_MEMAHAMI_CODEX = {
  title: 'Memahami Codex — Metode Baca Kontemplatif & Panduan Member',
  subtitle:
    'Empat Tahap Membaca, Mencerna, dan Menghidupi Isi Manuskrip di Ruang Baca TBI',
  image: ASSET_IMAGES.blogCosmos,
  description:
    'Memahami Codex menuntut pendekatan yang berbeda dari sekadar membaca cepat. Setiap halaman khusus Codex 01–06 dirancang dengan tipografi yang teduh, pengaturan kenyamanan ukuran huruf, dan pembagian bab yang terukur agar member dapat menyelami makna teks secara utuh tanpa kelelahan visual.',
  steps: [
    {
      step: '01 · Lectio (Pembacaan Jernih)',
      detail:
        'Bacalah setiap bab pada halaman khusus Codex secara perlahan. Gunakan pengatur ukuran teks dan mode kertas di bagian atas halaman Codex untuk kenyamanan mata Anda.',
    },
    {
      step: '02 · Meditatio (Penimbangan Nalar)',
      detail:
        'Hubungkan aksioma inti di setiap Codex dengan pengalaman nyata dan disiplin ilmu yang sedang Anda tekuni.',
    },
    {
      step: '03 · Annotatio (Dialog di Rak Blog Codex)',
      detail:
        'Catat temuan atau sintesis pemikiran Anda, lalu bagikan melalui Rak Blog Codex agar menjadi bahan diskusi yang mencerahkan.',
    },
    {
      step: '04 · Actio (Penerapan Beradab)',
      detail:
        'Wujudkan nilai-nilai kejernihan berpikir, ketenangan batin, dan etika persaudaraan dalam karya sehari-hari.',
    },
  ],
};

export const DEFAULT_CODEX_VOLUMES: CodexVolume[] = [
  {
    id: 'codex-01',
    code: 'Codex 01',
    title: 'Codex 01 — Fondasi Ontologi & Kejernihan Logika Klasik',
    subtitle:
      'Lingkar Pertama: Disiplin Berpikir, Epistemologi, dan Pemurnian Persepsi',
    orbitDomain: 'Epistemologi & Logika',
    accession: 'CDX.TBI.01.MMXXVI',
    image: ASSET_IMAGES.profil,
    summary:
      'Codex 01 meletakkan batu penjuru bagi setiap pencari pengetahuan di Sanctum TBI. Fokus utamanya adalah melatih ketajaman observasi, membebaskan pikiran dari bias kognitif, serta memahami hukum-hukum dasar logika formal dan dialektika klasik sebelum memasuki kajian simbolis yang lebih dalam.',
    axioms: [
      'Kejernihan definisi mendahului kedalaman kontemplasi.',
      'Membedakan antara opini sesaat dan prinsip yang tak lekang oleh waktu.',
      'Ketertiban nalar sebagai gerbang pertama menuju kebijaksanaan.',
    ],
    memberGuide:
      'Bacalah Codex 01 dengan kesiapan untuk menguji kembali asumsi-asumsi dasar Anda. Luangkan waktu sejenak di setiap akhir bab untuk memeriksa bagaimana sebuah premis dibangun.',
    chapters: [
      {
        number: 'Halaman 01',
        title: 'Arsitektur Nalar & Hukum Identitas',
        readingTime: '6 menit baca',
        paragraphs: [
          'Setiap bangunan pengetahuan yang kokoh selalu berdiri di atas fondasi definisi yang jernih. Di dalam Bab Pertama Codex 01 ini, setiap member diajak kembali pada prinsip paling mendasar dari penyelidikan intelektual: kemampuan membedakan antara apa yang sungguh-sungguh diketahui dan apa yang sekadar diasumsikan.',
          'Dalam tradisi Trivium klasik, Tata Bahasa (Grammar) menyediakan bahan baku pengertian, Logika (Logic) menguji konsistensi hubungan antar-pengertian, dan Retorika (Rhetoric) menyampaikan kebenaran tersebut secara mulia. Tanpa ketertiban pada dua tahap pertama, kefasihan berbicara hanya akan memperindah kekeliruan.',
          'Oleh sebab itu, latihan pertama bagi setiap anggota Sanctum TBI adalah menyusun definisi yang tepat, mengenali batas-batas istilah, dan menolak penyederhanaan dangkal yang mengaburkan hakikat persoalan.',
        ],
      },
      {
        number: 'Halaman 02',
        title: 'Mengenali Bias Kognitif & Sesat Pikir',
        readingTime: '7 menit baca',
        paragraphs: [
          'Pikiran manusia sering kali cenderung mencari pembenaran atas apa yang telah ia sukai, ketimbang mencari kebenaran secara objektif. Fenomena ini dikenal baik oleh para filsuf kuno maupun ilmuwan kognitif modern sebagai kabut persepsi.',
          'Bab Kedua Codex 01 memetakan berbagai bentuk sesat pikir (logical fallacies)—mulai dari serangan personal, generalisasi tergesa-gesa, hingga dikotomi palsu. Ketika seorang member mampu mengenali pola-pola kerancuan ini di dalam dirinya sendiri sebelum mengkritik orang lain, ia telah melangkah naik satu derajat dalam kematangan intelektual.',
        ],
      },
      {
        number: 'Halaman 03',
        title: 'Dialektika Menuju Kebenaran Primer',
        readingTime: '6 menit baca',
        paragraphs: [
          'Dialektika di dalam Sanctum TBI bukanlah pertarungan ego untuk memenangkan perdebatan, melainkan seni bersama-sama menyingkap tirai ketidaktahuan. Dua pemikir yang berdialog dengan jujur ibarat dua bilah besi yang saling menajamkan.',
          'Dengan menyelesaikan Codex 01, member memiliki kompas epistemologis yang tangguh untuk melangkah menuju pembacaan simbol dan kosmologi pada Codex 02.',
        ],
      },
    ],
  },
  {
    id: 'codex-02',
    code: 'Codex 02',
    title: 'Codex 02 — Hermeneutika Simbol & Bahasa Kosmik',
    subtitle:
      'Lingkar Kedua: Membaca Makna Tersirat dalam Naskah, Mitologi, dan Arsitektur',
    orbitDomain: 'Hermeneutika & Simbolisme',
    accession: 'CDX.TBI.02.MMXXVI',
    image: ASSET_IMAGES.blogManuscript,
    summary:
      'Peradaban besar di masa lampau mewariskan kebijaksanaan tertinggi mereka melalui alegori, geometri, dan simbolisme. Codex 02 membekali anggota dengan perangkat hermeneutika untuk menyingkap lapisan makna eksoteris (luar) maupun esoteris (dalam) dari manuskrip lintas budaya.',
    axioms: [
      'Setiap simbol adalah jembatan antara yang tampak dan yang tak kasatmata.',
      'Bahasa alegori menjaga kebenaran tetap utuh melintasi pergantian zaman.',
      'Membaca teks secara berlapis: literal, moral, filosofis, dan kontemplatif.',
    ],
    memberGuide:
      'Saat membaca Codex 02, perhatikan bagaimana satu simbol yang sama dapat muncul di berbagai kebudayaan dengan pesan inti yang selaras.',
    chapters: [
      {
        number: 'Halaman 01',
        title: 'Empat Lapisan Pembacaan Manuskrip',
        readingTime: '7 menit baca',
        paragraphs: [
          'Sejak era perpustakaan Alexandria hingga renaisans modern, para sarjana memahami bahwa sebuah teks agung memiliki lebih dari satu wajah. Lapisan pertama adalah makna literal-historis; lapisan kedua adalah pesan etis-moral; lapisan ketiga adalah struktur filosofis-alegoris; dan lapisan keempat adalah resonansi kontemplatif di dalam kesadaran pembaca.',
          'Codex 02 melatih member agar tidak berhenti pada kulit luar narasi, namun juga tidak terlepas dari disiplin bukti tekstual saat menafsirkan makna terdalam.',
        ],
      },
      {
        number: 'Halaman 02',
        title: 'Simbolisme Cahaya, Kompas, dan Kubah Pustaka',
        readingTime: '6 menit baca',
        paragraphs: [
          'Mengapa ruang perpustakaan klasik sering dirancang dengan kubah melingkar yang ditembus cahaya dari atas? Arsitektur itu sendiri adalah naskah yang dibekukan ke dalam batu dan kayu.',
          'Kubah melambangkan keluasan cakrawala semesta, sedangkan cahaya vertikal mengingatkan manusia bahwa akal budi yang jernih selalu terhubung dengan prinsip kebijaksanaan yang lebih tinggi.',
        ],
      },
      {
        number: 'Halaman 03',
        title: 'Menyusun Kamus Simbol Pribadi & Kolektif',
        readingTime: '6 menit baca',
        paragraphs: [
          'Di penutup Codex 02, setiap member dipandu untuk mencatat pola-pola metafora yang paling sering menginspirasi karya dan pemikiran mereka, menjadikannya jembatan menuju transformasi batin pada Codex 03.',
        ],
      },
    ],
  },
  {
    id: 'codex-03',
    code: 'Codex 03',
    title: 'Codex 03 — Alkimia Kognitif & Disiplin Kontemplasi Batin',
    subtitle:
      'Lingkar Ketiga: Penguasaan Diri, Keheningan Sadar, dan Integrasi Psikologis',
    orbitDomain: 'Psikologi Kontemplatif',
    accession: 'CDX.TBI.03.MMXXVI',
    image: ASSET_IMAGES.kesadaran,
    summary:
      'Codex 03 memindahkan fokus dari pengamatan eksternal menuju laboratorium batin manusia. Menggabungkan kebijaksanaan Stoikisme, psikologi kedalaman, dan praktik keheningan reflektif, volume ini memandu proses transmutasi emosi reaktif menjadi ketenangan batin yang kokoh.',
    axioms: [
      'Barangsiapa menguasai gejolak batinnya, ia memegang kemudi atas takdirnya.',
      'Keheningan bukan ketiadaan suara, melainkan hadirnya kesadaran utuh.',
      'Pengetahuan baru berubah menjadi kebijaksanaan saat telah dihidupi di dalam batin.',
    ],
    memberGuide:
      'Codex 03 paling nyaman dibaca pada suasana tenang. Gunakan jeda antar-paragraf untuk mengamati napas dan kejernihan perhatian Anda.',
    chapters: [
      {
        number: 'Halaman 01',
        title: 'Benteng Batin & Dikotomi Kendali',
        readingTime: '7 menit baca',
        paragraphs: [
          'Ketidaktenangan manusia hampir selalu berakar pada satu kekeliruan: mencemaskan hal-hal di luar kendali kita sembari mengabaikan kualitas pikiran dan tindakan yang sepenuhnya berada di dalam wewenang kita.',
          'Bab Pertama Codex 03 menguraikan metode praktis membangun "benteng batin" (inner citadel)—sebuah ruang kesadaran yang tetap jernih dan merdeka meskipun situasi eksternal sedang bergerak cepat.',
        ],
      },
      {
        number: 'Halaman 02',
        title: 'Transmutasi Reaksi Menjadi Respons Sadar',
        readingTime: '6 menit baca',
        paragraphs: [
          'Dalam istilah alkimia kognitif TBI, logam mentah berupa kemarahan, ketergesaan, dan kecemasan tidak ditekan secara buta, melainkan dikenali akarnya lalu diubah menjadi energi ketegasan, kesabaran, dan kewaspadaan.',
          'Di antara stimulus dan tindakan, selalu terdapat ruang hening; di dalam ruang itulah kemerdekaan manusia bersemayam.',
        ],
      },
      {
        number: 'Halaman 03',
        title: 'Ritme Refleksi Pagi dan Malam',
        readingTime: '5 menit baca',
        paragraphs: [
          'Bab terakhir Codex 03 memberikan panduan jurnal kontemplatif dua waktu: menata niat secara terukur di pagi hari, dan meninjau kembali setiap keputusan dengan jujur serta penuh rasa syukur di penghujung malam.',
        ],
      },
    ],
  },
  {
    id: 'codex-04',
    code: 'Codex 04',
    title: 'Codex 04 — Arsitektur Etika & Kepemimpinan Persaudaraan',
    subtitle:
      'Lingkar Keempat: Integritas Karakter, Dialektika Mulia, dan Tanggung Jawab Sosial',
    orbitDomain: 'Etika & Kepemimpinan',
    accession: 'CDX.TBI.04.MMXXVI',
    image: ASSET_IMAGES.blogReadingHall,
    summary:
      'Kesadaran batin yang matang harus tercermin dalam kemuliaan adab dan tindakan bersama sesama. Codex 04 merumuskan kode etik persaudaraan intelektual TBI: bagaimana memimpin dengan keteladanan, berdialog tanpa ego, dan membangun aliansi keilmuan yang berintegritas tinggi.',
    axioms: [
      'Otoritas sejati lahir dari keluasan ilmu dan ketulusan pengabdian.',
      'Dalam persaudaraan sejati, mengoreksi dengan santun adalah wujud penghormatan.',
      'Kekuatan pemikiran diukur dari kemampuannya mengangkat martabat sesama.',
    ],
    memberGuide:
      'Renungkan bagaimana prinsip-prinsip di dalam Codex 04 dapat diterapkan langsung dalam kolaborasi tim, keluarga, dan komunitas keilmuan Anda.',
    chapters: [
      {
        number: 'Halaman 01',
        title: 'Piagam Adab & Persaudaraan Intelektual',
        readingTime: '6 menit baca',
        paragraphs: [
          'The Brothers Influence berdiri di atas keyakinan bahwa pertumbuhan tertinggi tidak dicapai dalam keterasingan, melainkan di dalam lingkar persaudaraan yang saling menjaga kehormatan dan ketajaman pikiran.',
          'Bab Pertama ini menetapkan etika diskusi di ruang baca maupun ruang publik: menghormati argumen lawan bicara, menghindari prasangka, dan mengutamakan pencarian solusi yang adil.',
        ],
      },
      {
        number: 'Halaman 02',
        title: 'Kepemimpinan sebagai Penjaga Amanah Pengetahuan',
        readingTime: '7 menit baca',
        paragraphs: [
          'Seorang pemimpin di mata filosofi TBI bukanlah sosok yang menuntut pelayanan, melainkan penjaga obor yang memastikan setiap orang di sekitarnya menemukan potensi terbaiknya.',
          'Ketegasan keputusan harus selalu berpasangan dengan kerendahan hati untuk terus belajar.',
        ],
      },
      {
        number: 'Halaman 03',
        title: 'Membangun Jejaring Kebajikan yang Kokoh',
        readingTime: '6 menit baca',
        paragraphs: [
          'Ketika individu-individu yang berintegritas saling terhubung dalam visi yang jernih, lahirlah daya ungkit sosial yang mampu memperbaiki institusi dan kebudayaan secara berkelanjutan.',
        ],
      },
    ],
  },
  {
    id: 'codex-05',
    code: 'Codex 05',
    title: 'Codex 05 — Harmoni Sains, Geometri Sakral & Peradaban',
    subtitle:
      'Lingkar Kelima: Keteraturan Hukum Alam, Proporsi Estetika, dan Inovasi Strategis',
    orbitDomain: 'Sains & Kosmologi',
    accession: 'CDX.TBI.05.MMXXVI',
    image: ASSET_IMAGES.blogCosmos,
    summary:
      'Codex 05 menelusuri titik temu antara keteraturan matematika alam semesta, proporsi arsitektur klasik, dan kemajuan sains modern. Volume ini mengkaji bagaimana hukum-hukum harmoni kosmik dapat diterapkan dalam merancang sistem sosial, karya intelektual, dan teknologi yang beradab.',
    axioms: [
      'Geometri dan proporsi adalah jejak keteraturan inteligensi di alam semesta.',
      'Sains yang tercerahkan berjalan beriringan dengan kekaguman filosofis.',
      'Membangun karya yang selaras dengan keseimbangan ekologis dan kemanusiaan.',
    ],
    memberGuide:
      'Nikmati Codex 05 sebagai jembatan yang mempertemukan ketelitian metode ilmiah dengan keindahan filosofi proporsi.',
    chapters: [
      {
        number: 'Halaman 01',
        title: 'Hukum Proporsi & Keteraturan Kosmik',
        readingTime: '7 menit baca',
        paragraphs: [
          'Dari spiral galaksi hingga susunan kelopak bunga di bumi, alam semesta memperlihatkan bahasa keteraturan matematis yang mengagumkan. Para pemikir klasik menyebut keselarasan ini sebagai Musica Universalis—harmoni semesta.',
          'Bab Pertama Codex 05 mengajak member menelaah bagaimana pemahaman atas pola-pola alam melahirkan inovasi sains dan rekayasa yang elegan.',
        ],
      },
      {
        number: 'Halaman 02',
        title: 'Teknologi yang Melayani Martabat Kesadaran',
        readingTime: '6 menit baca',
        paragraphs: [
          'Kemajuan instrumen digital dan sains modern harus selalu diarahkan untuk memperluas ruang kontemplasi dan kesejahteraan manusia, bukan justru mempersempit perhatian kita.',
          'Di dalam Codex 05, kita merumuskan prinsip desain teknologi dan tata kelola informasi yang manusiawi, jernih, serta berdaya tahan panjang.',
        ],
      },
      {
        number: 'Halaman 03',
        title: 'Ekologi Pengetahuan & Keberlanjutan',
        readingTime: '6 menit baca',
        paragraphs: [
          'Sebagaimana ekosistem alam membutuhkan keseimbangan untuk terus lestari, ekosistem peradaban juga membutuhkan harmoni antara kemajuan material dan kebijaksanaan etis.',
        ],
      },
    ],
  },
  {
    id: 'codex-06',
    code: 'Codex 06',
    title: 'Codex 06 — Sintesis Paripurna: Warisan Cahaya Lintas Zaman',
    subtitle:
      'Lingkar Keenam: Penyatuan Ilmu, Amal, dan Warisan Peradaban Masa Depan',
    orbitDomain: 'Sintesis Peradaban',
    accession: 'CDX.TBI.06.MMXXVI',
    image: ASSET_IMAGES.visimisi,
    summary:
      'Sebagai puncak dari lingkar Orbit Codex TBI, Codex 06 menyatukan kelima lingkar sebelumnya ke dalam visi peradaban jangka panjang. Di tahap ini, anggota didorong untuk melahirkan karya tulis, riset, maupun institusi kebajikan yang menjadi mercusuar pengetahuan bagi generasi mendatang.',
    axioms: [
      'Puncak tertinggi dari pencerahan diri adalah menyalakan lentera bagi peradaban.',
      'Menyatukan ketajaman nalar, kejernihan hati, dan keberanian berkarya.',
      'Mewariskan khazanah literasi yang melampaui batas usia satu generasi.',
    ],
    memberGuide:
      'Codex 06 adalah ruang sintesis akhir. Gunakan halaman ini untuk merancang kontribusi dan karya warisan yang ingin Anda bangun.',
    chapters: [
      {
        number: 'Halaman 01',
        title: 'Menyatukan Kelima Orbit ke dalam Karya Nyata',
        readingTime: '7 menit baca',
        paragraphs: [
          'Perjalanan dari Codex 01 hingga Codex 05 telah membekali member dengan logika yang jernih, kepekaan simbolis, ketenangan batin, integritas persaudaraan, dan wawasan kosmik-ilmiah. Pada Codex 06, seluruh unsur tersebut dilebur menjadi satu kesatuan karya.',
          'Seorang anggota Sanctum TBI dipanggil untuk tidak berhenti sebagai pembaca pasif, melainkan menjadi pencipta nilai dan penjaga peradaban.',
        ],
      },
      {
        number: 'Halaman 02',
        title: 'Berdialog dengan Generasi Seratus Tahun Mendatang',
        readingTime: '6 menit baca',
        paragraphs: [
          'Ketika kita membaca naskah-naskah klasik hari ini, kita sesungguhnya sedang menikmati buah ketekunan para penulis ratusan tahun silam. Kini tibalah giliran kita untuk menanam pohon literasi yang teduhnya akan dinikmati oleh generasi masa depan.',
          'Setiap buku yang dikurasi, setiap esai yang ditulis dengan jujur, dan setiap lembaga pendidikan yang dijaga mutunya adalah surat cinta intelektual bagi masa depan.',
        ],
      },
      {
        number: 'Halaman 03',
        title: 'Maklumat Penutup Sanctum The Brothers Influence',
        readingTime: '6 menit baca',
        paragraphs: [
          'Lingkar keenam bukanlah garis akhir yang statis, melainkan awal dari siklus pengabdian yang lebih luas. Setelah menuntaskan Codex 06, seorang member kembali melihat Codex 01 dengan mata yang jauh lebih matang.',
          'Semoga ruang baca ini senantiasa menjadi mercusuar kejernihan, persaudaraan, dan kesadaran yang mencerahkan.',
        ],
      },
    ],
  },
];

export const DEFAULT_CODEX_BLOGS: CodexBlogEntry[] = [
  {
    id: 201,
    codexCode: 'Codex 01',
    title: 'Trivium Klasik & Pemurnian Logika di Tengah Kebisingan Informasi',
    author: 'Dewan Kurator Codex',
    date: '2 Juni 2026',
    image: ASSET_IMAGES.profil,
    content:
      'Dalam kajian pembuka Rak Blog Codex ini, kita menelaah kembali struktur Trivium (Tata Bahasa, Logika, dan Retorika) sebagai fondasi Codex 01.\n\nTanpa disiplin memverifikasi premis dan mengenali sesat pikir, seseorang mudah terombang-ambing oleh narasi dangkal. Codex 01 melatih kita menata arsitektur pikiran secara jernih sebelum membangun kesimpulan besar.',
  },
  {
    id: 202,
    codexCode: 'Codex 02',
    title: 'Simbolisme Astrolab & Kompas dalam Manuskrip Kosmologi Kuno',
    author: 'K. V. Alistair',
    date: '8 Juni 2026',
    image: ASSET_IMAGES.blogCosmos,
    content:
      'Mengapa para filsuf dan navigator masa silam selalu menempatkan instrumen astrolab dan jangka di meja studi mereka? Pada anotasi Codex 02 ini, kita membedah makna simbolis instrumen ukur langit sebagai pengingat bahwa manusia hidup di antara hukum terukur dan misteri tak terbatas.',
  },
  {
    id: 203,
    codexCode: 'Codex 03',
    title: 'Praktik Examen Stoik: Menjaga Keheningan Batin di Penghujung Hari',
    author: 'A. R. Brothers',
    date: '15 Juni 2026',
    image: ASSET_IMAGES.kesadaran,
    content:
      'Diambil dari kurikulum praktik Codex 03, esai ini menguraikan metode refleksi malam yang dipraktikkan oleh Seneca dan Marcus Aurelius.\n\nDengan meninjau kembali setiap keputusan, kata, dan reaksi emosional secara jujur tanpa menghakimi diri secara berlebihan, kesadaran kita ditempa menjadi semakin jernih dari hari ke hari.',
  },
  {
    id: 204,
    codexCode: 'Codex 06',
    title: 'Merancang Perpustakaan Abadi: Transmisi Ilmu Lintas Seratus Tahun',
    author: 'Dewan Pendiri TBI',
    date: '21 Juni 2026',
    image: ASSET_IMAGES.visimisi,
    content:
      'Bagaimana sebuah komunitas intelektual dapat memastikan gagasan terbaiknya tetap hidup dan relevan seratus tahun ke depan? Kajian Codex 06 ini membahas arsitektur dokumentasi, etika regenerasi kurator, serta dedikasi The Brothers Influence dalam merawat nyala literasi.',
  },
];

export const DEFAULT_SECTION_DATA: SectionDataMap = {
  profil: {
    title: 'Sanctum Literasi & Arsitektur Kebijaksanaan Klasik-Modern',
    image: ASSET_IMAGES.profil,
    desc: 'Perpustakaan The Brothers Influence (TBI) bukan sekadar tempat penyimpanan buku, melainkan ekosistem intelektual yang memadukan ketenangan ruang kontemplasi esoteris dengan tata kelola pustaka modern yang jernih. Kami menghimpun literatur lintas disiplin—mulai dari filsafat Timur dan Barat, sains kognitif, sejarah peradaban, hingga naskah kepemimpinan strategis yang dikurasi secara mendalam untuk membangun ketajaman berpikir dan kebijaksanaan sejati.',
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  online: {
    title: 'Program Online — Kurikulum Digital & Artikel Kajian Anggota',
    image: ASSET_IMAGES.blogManuscript,
    desc: 'Program Online The Brothers Influence menghadirkan kurikulum literasi daring terstruktur dalam sajian artikel editorial pilihan. Setiap kajian disusun berjenjang dan multi-halaman agar anggota dapat menyelami filsafat, sains, dan sejarah peradaban secara mendalam di ruang baca penuh.',
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  kesadaran: {
    title: 'Program Kesadaran — Alkimia Pikiran, Kontemplasi Diri & Kebangkitan Batin',
    image: ASSET_IMAGES.kesadaran,
    desc: 'Program Kesadaran memadukan kecerdasan intelektual dengan kejernihan batin melalui rangkaian artikel kontemplatif multi-halaman yang menuntun penguasaan diri, keheningan sadar, dan kebijaksanaan hidup.',
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  visimisi: {
    title: 'Kompas Peradaban: Menjadi Mercusuar Pengetahuan yang Mencerahkan',
    image: ASSET_IMAGES.visimisi,
    desc: 'Visi Utama kami adalah mewujudkan poros peradaban berbasis literasi tinggi dan kesadaran paripurna, di mana setiap individu mampu mentransformasikan pengetahuannya menjadi karya yang memuliakan kemanusiaan. Misi kami bertumpu pada pelestarian pustaka bernilai tinggi, penerbitan pemikiran daring yang mencerahkan, serta pembinaan karakter yang berintegritas.',
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
};

export const DEFAULT_ONLINE_BLOGS: OnlineBlog[] = [
  // =========================================================================
  // 4 BLOG ANGGOTA: PROGRAM ONLINE (Halaman 1–100 sebagai PDF)
  // =========================================================================
  {
    id: 101,
    program: 'online',
    pdfTotalPages: 100,
    pdfDocumentCode: 'PDF-ONL-01.TBI.MMXXVI',
    title: 'Arsitektur Keheningan: Membaca Simbol Kebijaksanaan di Era Digital',
    image: ASSET_IMAGES.blogManuscript,
    author: 'Dewan Kurator TBI',
    date: '14 Mei 2026',
    blog: 'Di tengah derasnya arus informasi modern, kemampuan untuk memilah pengetahuan yang esensial menjadi seni tersendiri. Perpustakaan The Brothers Influence memandang bahwa setiap naskah besar menyimpan lapisan makna eksoteris (luar) dan esoteris (kedalaman batin).\n\nMelalui dokumen PDF Program Online (Halaman 1–100) ini, setiap anggota diajak menerapkan metode membaca kontemplatif dan hermeneutika teks klasik secara berjenjang.',
    nextPages: [
      'Halaman 02 (Struktur Hermeneutika & Simbolisme):\nKetika literasi intelektual berpadu dengan kejernihan batin, setiap halaman bacaan berubah menjadi cermin yang menuntun pada kebijaksanaan tindakan nyata. Para anggota diajak mengamati bagaimana simbol-simbol klasik bekerja sebagai jangkar perhatian di tengah distraksi modern.',
      'Halaman 03 (Sintesis & Praktik Studi Daring):\nSebagai pedoman studi pada bab awal dokumen PDF ini, luangkan lima menit dalam keheningan untuk merangkum satu gagasan utama yang paling beresonansi dengan perjalanan intelektual Anda hari ini.',
    ],
    readByMember: false,
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  {
    id: 102,
    program: 'online',
    pdfTotalPages: 100,
    pdfDocumentCode: 'PDF-ONL-02.TBI.MMXXVI',
    title: 'Dialektika Biru Safir: Harmoni Rasionalitas Sains dan Filsafat Klasik',
    image: ASSET_IMAGES.blogCosmos,
    author: 'A. R. Brothers',
    date: '19 Mei 2026',
    blog: 'Sepanjang sejarah peradaban, warna biru safir dan nila kerap diasosiasikan dengan keluasan cakrawala, ketenangan logika, dan kedalaman spiritualitas. Dalam tradisi keilmuan TBI, kami menjembatani dikotomi antara rasionalitas empiris modern dengan kearifan filsafat klasik.\n\nNaskah PDF Program Online (Halaman 1–100) ini menguraikan bagaimana para pemikir besar memanfaatkan disiplin logika sekaligus intuisi kontemplatif untuk melahirkan terobosan lintas zaman.',
    nextPages: [
      'Halaman 02 (Metode Observasi Ilmiah & Filosofis):\nRasionalitas sains menguji ketepatan struktur eksternal, sementara filsafat kesadaran menguji kejernihan pengamat di dalam batin. Keduanya adalah dua sayap dari satu burung kebijaksanaan yang sama di dalam Sanctum TBI.',
      'Halaman 03 (Kurikulum Riset Anggota):\nSetiap anggota diharapkan menjaga keseimbangan antara ketelitian data dan keluasan empati filosofis dalam setiap karya riset maupun diskusi di lingkungan persaudaraan.',
    ],
    readByMember: false,
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  {
    id: 103,
    program: 'online',
    pdfTotalPages: 100,
    pdfDocumentCode: 'PDF-ONL-03.TBI.MMXXVI',
    title: 'Etika Persaudaraan Intelektual & Metodologi Diskusi Ilmiah Daring',
    image: ASSET_IMAGES.blogReadingHall,
    author: 'Divisi Literasi TBI',
    date: '24 Mei 2026',
    blog: 'Pengetahuan mencapai puncak kemuliaannya ketika ia dibagikan dalam semangat persaudaraan yang tulus. Di The Brothers Influence, ruang diskusi Program Online dirancang bebas dari ego debat kusir, digantikan oleh dialektika yang saling mencerahkan.\n\nDokumen PDF (Halaman 1–100) ini merangkum tiga prinsip utama diskusi di Sanctum TBI: ketulusan niat mencari kebenaran, ketelitian merujuk sumber literatur primer, serta kerendahan hati untuk bertumbuh bersama.',
    nextPages: [
      'Halaman 02 (Adab Berdialog & Menyimak):\nMenyimak dengan utuh adalah bentuk penghormatan tertinggi seorang intelektual kepada saudaranya. Sebelum menyanggah sebuah gagasan, pastikan kita telah memahami argumen tersebut sebaik penulisnya sendiri.',
      'Halaman 03 (Amanah Kolektif Anggota):\nDengan menuntaskan bacaan ini, setiap anggota memperbarui komitmennya untuk menjaga ruang baca TBI tetap jernih, santun, dan mencerahkan bagi generasi mendatang.',
    ],
    readByMember: false,
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  {
    id: 104,
    program: 'online',
    pdfTotalPages: 100,
    pdfDocumentCode: 'PDF-ONL-04.TBI.MMXXVI',
    title: 'Geometri Kubah Pustaka & Keteraturan Memori Lintas Peradaban',
    image: ASSET_IMAGES.profil,
    author: 'K. V. Alistair',
    date: '3 Juni 2026',
    blog: 'Para arsitek dan pemikir masa lampau menggunakan struktur ruang sebagai alat bantu ingatan (ars memoria). Ketika seorang anggota melangkah masuk ke dalam ruang perpustakaan yang proporsional, struktur pikirannya ikut tertata secara harmonis.\n\nKajian PDF keempat pada Program Online (Halaman 1–100) ini menelusuri bagaimana tata ruang baca, klasifikasi pustaka, dan peta konsep membantu mempertajam daya ingat jangka panjang.',
    nextPages: [
      'Halaman 02 (Istana Memori & Struktur Bab):\nMenata pengetahuan di dalam pikiran membutuhkan kerangka yang rapi. Hubungkan setiap gagasan baru yang Anda baca dengan fondasi keilmuan yang telah Anda kuasai sebelumnya.',
      'Halaman 03 (Penerapan Studi Anggota):\nSusunlah catatan ringkas setiap kali menyelesaikan bab di dalam dokumen PDF ini agar intisari pengetahuan tersebut menetap kuat di dalam ingatan.',
    ],
    readByMember: false,
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },

  // =========================================================================
  // 4 BLOG ANGGOTA: PROGRAM KESADARAN (Halaman 1–100 sebagai PDF)
  // =========================================================================
  {
    id: 105,
    program: 'kesadaran',
    pdfTotalPages: 100,
    pdfDocumentCode: 'PDF-KSD-01.TBI.MMXXVI',
    title: 'Alkimia Pikiran Sadar: Mengubah Gejolak Emosi Menjadi Ketajaman Visi',
    image: ASSET_IMAGES.kesadaran,
    author: 'Dewan Kesadaran TBI',
    date: '29 Mei 2026',
    blog: 'Sebagai modul pembuka pada Program Kesadaran, naskah PDF (Halaman 1–100) ini membahas seni transmutasi batin. Dalam kehidupan sehari-hari, energi pikiran sering kali habis terkuras oleh kecemasan akan masa depan atau penyesalan masa silam.\n\nMelalui disiplin pengamatan diri (self-observation), seorang anggota belajar mengenali gejolak reaktif sejak dini dan mengarahkannya menjadi fokus kreatif yang produktif.',
    nextPages: [
      'Halaman 02 (Laboratorium Keheningan Batin):\nKeheningan bukanlah pelarian dari dunia aktif, melainkan fondasi tempat keputusan-keputusan paling strategis dan beradab dilahirkan dengan penuh kesadaran.',
      'Halaman 03 (Latihan Harian Anggota):\nPraktikkan jeda sadar selama tiga tarikan napas penuh sebelum merespons situasi yang menekan. Di sanalah kedaulatan batin seorang anggota TBI teruji.',
    ],
    readByMember: false,
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  {
    id: 106,
    program: 'kesadaran',
    pdfTotalPages: 100,
    pdfDocumentCode: 'PDF-KSD-02.TBI.MMXXVI',
    title: 'Benteng Batin & Dikotomi Kendali dalam Tradisi Kontemplatif',
    image: ASSET_IMAGES.blogCosmos,
    author: 'A. R. Brothers',
    date: '6 Juni 2026',
    blog: 'Ketidaktenangan manusia hampir selalu berakar pada satu kekeliruan: mencemaskan hal-hal di luar kendali kita sembari mengabaikan kualitas pikiran, niat, dan tindakan yang sepenuhnya berada di dalam wewenang kita.\n\nDokumen PDF Program Kesadaran (Halaman 1–100) ini memandu setiap anggota membangun "benteng batin" (inner citadel) yang tangguh, teduh, dan merdeka.',
    nextPages: [
      'Halaman 02 (Pemurnian Niat & Perhatian):\nKetika perhatian tidak lagi terpecah oleh hiruk-pikuk penilaian luar, batin memperoleh kejernihan kristal untuk melihat hakikat setiap peristiwa secara objektif.',
      'Halaman 03 (Refleksi Senja Anggota):\nDi penghujung hari, tinjaulah kembali setiap respons batin dengan jujur dan penuh welas asih sebagai bekal pertumbuhan esok hari.',
    ],
    readByMember: false,
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  {
    id: 107,
    program: 'kesadaran',
    pdfTotalPages: 100,
    pdfDocumentCode: 'PDF-KSD-03.TBI.MMXXVI',
    title: 'Anatomi Keheningan & Kehadiran Utuh (Mindful Presence) bagi Pemimpin',
    image: ASSET_IMAGES.blogReadingHall,
    author: 'Dewan Kesadaran TBI',
    date: '11 Juni 2026',
    blog: 'Keheningan di dalam tradisi The Brothers Influence bukanlah ketiadaan gerak, melainkan hadirnya kesadaran utuh pada saat ini (here and now). Tanpa kualitas kehadiran yang utuh, ilmu pengetahuan yang luas mudah tergelincir menjadi ketergesaan.\n\nMelalui 100 halaman PDF Program Kesadaran ini, anggota mempraktikkan metodologi penjangkaran kesadaran di tengah kesibukan berkarya.',
    nextPages: [
      'Halaman 02 (Menjaga Jarak Sadar dari Reaktivitas):\nAntara rangsangan keadaan dan jawaban tindakan kita, terdapat ruang kesadaran. Semakin luas ruang tersebut, semakin bijaksana keputusan yang diambil.',
      'Halaman 03 (Integrasi Napas & Kognisi):\nKetenangan ritme napas berbanding lurus dengan ketertiban penalaran logis saat menghadapi persoalan pelik.',
    ],
    readByMember: false,
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
  {
    id: 108,
    program: 'kesadaran',
    pdfTotalPages: 100,
    pdfDocumentCode: 'PDF-KSD-04.TBI.MMXXVI',
    title: 'Kompas Kepemimpinan Berkesadaran: Melayani Melalui Keteladanan Ilmu',
    image: ASSET_IMAGES.visimisi,
    author: 'Dewan Pendiri TBI',
    date: '18 Juni 2026',
    blog: 'Kepemimpinan sejati di dalam filosofi The Brothers Influence tidak diukur dari seberapa keras suara perintah dikumandangkan, melainkan dari seberapa jernih keteladanan dan kedalaman kesadaran yang dihadirkan bagi sesama.\n\nNaskah PDF keempat Program Kesadaran (Halaman 1–100) ini merumuskan sintesis antara kemurnian hati, ketajaman visi, dan keberanian mengabdi bagi kemanusiaan.',
    nextPages: [
      'Halaman 02 (Integritas Batin dalam Keputusan):\nSeorang pemimpin yang selesai dengan egonya sendiri mampu melihat potensi terbaik pada diri setiap saudaranya dan menumbuhkannya dengan tulus.',
      'Halaman 03 (Maklumat Penutup Program Kesadaran):\nSemoga setiap halaman dari naskah PDF ini menjadi lentera yang menuntun kejernihan pikiran dan kedamaian batin seluruh anggota TBI.',
    ],
    readByMember: false,
    formatting: { ...DEFAULT_TEXT_FORMATTING },
  },
];

export const DEFAULT_LIBRARY_BOOKS: LibraryBook[] = [
  {
    id: 1,
    title: 'Corpus Hermeticum & Arsitektur Kesadaran',
    author: 'Dewan Riset Esoteris TBI',
    category: 'Filsafat & Kesadaran',
    year: '2025',
    accession: 'ACC.TBI.2025.01',
  },
  {
    id: 2,
    title: 'Strategi Kepemimpinan Berbasis Kebijaksanaan Klasik',
    author: 'The Brothers Influence Press',
    category: 'Kepemimpinan & Etika',
    year: '2026',
    accession: 'ACC.TBI.2026.02',
  },
  {
    id: 3,
    title: 'Geometri Sakral dan Harmoni Kognitif Modern',
    author: 'K. V. Alistair',
    category: 'Sains & Esoteris',
    year: '2026',
    accession: 'ACC.TBI.2026.03',
  },
];

export const SITE_LANGUAGES: SiteLanguage[] = [
  { name: 'Bahasa Arab', nativeLabel: 'العربية', code: 'AR', shortName: 'Arab' },
  { name: 'Bahasa Jerman', nativeLabel: 'Deutsch', code: 'DE', shortName: 'Jerman' },
  { name: 'Bahasa Inggris', nativeLabel: 'English', code: 'EN', shortName: 'Inggris' },
  { name: 'Bahasa Spanyol', nativeLabel: 'Español', code: 'ES', shortName: 'Spanyol' },
  { name: 'Bahasa Prancis', nativeLabel: 'Français', code: 'FR', shortName: 'Prancis' },
  { name: 'Bahasa Hindi', nativeLabel: 'हिन्दी', code: 'HI', shortName: 'Hindi' },
  { name: 'Bahasa Italia', nativeLabel: 'Italiano', code: 'IT', shortName: 'Italia' },
  { name: 'Bahasa Indonesia', nativeLabel: 'Indonesia', code: 'ID', shortName: 'Indonesia' },
];

export const LEGAL_POLICIES: Record<
  LegalPolicyKey,
  { badge: string; title: string; paragraphs: { heading: string; body: string }[] }
> = {
  privasi: {
    badge: 'Dokumen Privasi Resmi',
    title: 'Kebijakan Privasi The Brothers Influence',
    paragraphs: [
      {
        heading: '1. Perlindungan Data Anggota & Pembaca:',
        body: 'The Brothers Influence (TBI) berkomitmen menjaga kerahasiaan identitas, riwayat bacaan literatur, serta partisipasi Anda dalam Enam Blog Bacaan Anggota.',
      },
      {
        heading: '2. Penggunaan Informasi Secara Etis:',
        body: 'Informasi yang Anda berikan melalui formulir sukarelawan, kemitraan, maupun sumbangan literatur hanya digunakan untuk pengembangan Sanctum Perpustakaan TBI dan tidak pernah diperjualbelikan kepada pihak ketiga.',
      },
      {
        heading: '3. Keamanan Arsip Digital:',
        body: 'Seluruh interaksi di dalam ekosistem digital TBI dilindungi dengan standar enkripsi modern demi menjamin ketenangan ruang kontemplasi intelektual Anda.',
      },
    ],
  },
  syarat: {
    badge: 'Kepatuhan & Etika',
    title: 'Syarat & Ketentuan Penggunaan Sanctum TBI',
    paragraphs: [
      {
        heading: '1. Etika Dialektika & Persaudaraan:',
        body: 'Setiap pengunjung dan kontributor wajib menjaga martabat diskusi intelektual, menghormati hak cipta penulis, serta menghindari ujaran kebencian pada ruang diskusi Blog Bacaan.',
      },
      {
        heading: '2. Pemanfaatan Koleksi Pustaka:',
        body: 'Naskah, blog kajian esoteris, dan materi Blog Bacaan Anggota dapat dikutip untuk tujuan edukasi dan pencerahan dengan mencantumkan sumber resmi The Brothers Influence (TBI).',
      },
      {
        heading: '3. Otoritas Kurasi Pendiri:',
        body: 'Dewan Pendiri TBI berhak melakukan kurasi, penambahan, dan penghapusan terhadap artikel Blog Bacaan maupun halaman selanjutnya demi menjaga standar kualitas literasi.',
      },
    ],
  },
  pengembalian: {
    badge: 'Transparansi Finansial',
    title: 'Kebijakan Pengembalian Dana (Refund Policy)',
    paragraphs: [
      {
        heading: '1. Jaminan Kepuasan Kontribusi:',
        body: 'Apabila Anda mengikuti lokakarya khusus atau pemesanan edisi cetak eksklusif TBI dan mengalami kendala teknis, Anda berhak mengajukan pengembalian dana penuh dalam waktu 14 hari kalender.',
      },
      {
        heading: '2. Prosedur Pengajuan Mudah:',
        body: 'Pengajuan dapat dilakukan langsung melalui menu Pusat Bantuan → Hubungi kami dengan menyertakan bukti transaksi resmi.',
      },
      {
        heading: '3. Donasi & Sumbangan Sukarela:',
        body: 'Dana sumbangan amal literasi yang telah dialokasikan untuk pengadaan buku publik bersifat transparan dan laporannya dapat diakses oleh para donatur.',
      },
    ],
  },
};

export const ACTION_MODAL_CONFIGS: Record<
  Exclude<ActionModalKey, 'tambah-buku'>,
  { badge: string; title: string; desc: string }
> = {
  sukarelawan: {
    badge: 'Penglihatan · Dedikasi Literasi',
    title: 'Bergabung Sebagai Sukarelawan TBI',
    desc: 'Jadilah bagian dari penjaga lentera pengetahuan. Sukarelawan terlibat dalam kurasi naskah, transliterasi bahasa, serta moderasi diskusi Blog Bacaan.',
  },
  mitra: {
    badge: 'Penglihatan · Kolaborasi Strategis',
    title: 'Bermitra dengan The Brothers Influence',
    desc: 'Kami membuka kolaborasi dengan institusi pendidikan, komunitas literasi, penerbit independen, dan pusat riset kebudayaan.',
  },
  menyumbangkan: {
    badge: 'Penglihatan · Filantropi Pustaka',
    title: 'Menyumbangkan Naskah & Dukungan',
    desc: 'Dukung perluasan akses literatur bebas iklan dan pelestarian naskah langka melalui donasi buku fisik, arsip digital, maupun hibah riset.',
  },
  membantu: {
    badge: 'Penglihatan · Solidaritas Komunitas',
    title: 'Membantu Pengembangan Sanctum',
    desc: 'Bantu sebarkan gagasan mencerahkan TBI kepada jejaring pembaca, akademisi, dan pencari kebijaksanaan di seluruh dunia.',
  },
  'hubungi-kami': {
    badge: 'Pusat Bantuan · Komunikasi Resmi',
    title: 'Hubungi Sekretariat & Kurator TBI',
    desc: 'Sampaikan pertanyaan, permohonan kunjungan perpustakaan, atau konsultasi literasi langsung kepada tim kami.',
  },
  'sarankan-edit': {
    badge: 'Pusat Bantuan · Akurasi Pustaka',
    title: 'Menyarankan Pengeditan Konten / Bibliografi',
    desc: 'Menemukan koreksi data tahun terbit, ejaan, atau referensi pada artikel kami? Kirimkan catatan penyuntingan Anda di bawah ini.',
  },
};

export function growFontSize(currentSize: number): number {
  const next = FONT_SIZE_STEPS.find((s) => s > currentSize);
  return next ?? FONT_SIZE_STEPS[FONT_SIZE_STEPS.length - 1];
}

export function shrinkFontSize(currentSize: number): number {
  for (let i = FONT_SIZE_STEPS.length - 1; i >= 0; i--) {
    if (FONT_SIZE_STEPS[i] < currentSize) {
      return FONT_SIZE_STEPS[i];
    }
  }
  return FONT_SIZE_STEPS[0];
}

export function transformTextCase(
  text: string,
  mode: CaseTransformOption
): string {
  if (!text) return text;
  switch (mode) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'capitalize':
      return text
        .toLowerCase()
        .replace(/(?:^|\s|["'([{])+\S/g, (match) => match.toUpperCase());
    case 'sentence':
      return text
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s+\w|\n+\s*\w)/g, (match) =>
          match.toUpperCase()
        );
    case 'toggle':
      return Array.from(text)
        .map((ch) =>
          ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()
        )
        .join('');
    default:
      return text;
  }
}

export function applyQuickStylePreset(
  current: TextFormattingConfig,
  preset: QuickStyleName
): TextFormattingConfig {
  switch (preset) {
    case 'Normal':
      return {
        ...current,
        stylePreset: 'Normal',
        fontSize: 11,
        bold: false,
        italic: false,
      };
    case 'No Spacing':
      return {
        ...current,
        stylePreset: 'No Spacing',
        fontSize: 11,
        bold: false,
        italic: false,
      };
    case 'Heading 1':
      return {
        ...current,
        stylePreset: 'Heading 1',
        fontSize: 20,
        bold: true,
        italic: false,
      };
    case 'Heading 2':
      return {
        ...current,
        stylePreset: 'Heading 2',
        fontSize: 16,
        bold: true,
        italic: false,
      };
    case 'Heading 3':
      return {
        ...current,
        stylePreset: 'Heading 3',
        fontSize: 14,
        bold: true,
        italic: false,
      };
    case 'Title':
      return {
        ...current,
        stylePreset: 'Title',
        fontSize: 26,
        bold: true,
        italic: false,
      };
  }
}

export function getFormattingInlineStyle(
  fmt?: TextFormattingConfig
): {
  fontSize?: string;
  textAlign?: TextAlignOption;
  fontWeight?: string;
  fontStyle?: string;
  textDecoration?: string;
  lineHeight?: string;
  fontFamily?: string;
} {
  if (!fmt) return {};
  const computedPx = Math.round((fmt.fontSize / 11) * 16);
  const isHeadingOrTitle =
    fmt.stylePreset === 'Heading 1' ||
    fmt.stylePreset === 'Heading 2' ||
    fmt.stylePreset === 'Heading 3' ||
    fmt.stylePreset === 'Title';

  return {
    fontSize: `${computedPx}px`,
    textAlign: fmt.align,
    fontWeight: fmt.bold ? '700' : '400',
    fontStyle: fmt.italic ? 'italic' : 'normal',
    textDecoration: fmt.underline ? 'underline' : 'none',
    lineHeight: fmt.stylePreset === 'No Spacing' ? '1.25' : '1.7',
    fontFamily: isHeadingOrTitle ? 'var(--font-serif)' : 'var(--font-sans)',
  };
}

export function normalizePagesList(
  pages?: string[],
  fallbackPrimary?: string
): string[] {
  const cleaned = Array.isArray(pages)
    ? pages.map((p) => (typeof p === 'string' ? p.trim() : '')).filter(Boolean)
    : [];
  if (cleaned.length > 0) return cleaned;
  const fallback =
    typeof fallbackPrimary === 'string' ? fallbackPrimary.trim() : '';
  return fallback ? [fallback] : [];
}

export function getSectionPagesList(pillar: SectionPillar): string[] {
  return normalizePagesList(pillar.pages, pillar.desc);
}

export function getCodexVolumePagesList(vol: CodexVolume): string[] {
  const fromPages = normalizePagesList(vol.pages);
  if (fromPages.length > 0) return fromPages;
  const fromChapters = (vol.chapters || [])
    .map((ch) => (ch.paragraphs || []).join('\n\n').trim())
    .filter(Boolean);
  if (fromChapters.length > 0) return fromChapters;
  return normalizePagesList(undefined, vol.summary);
}

export function getCodexVolumeReaderPages(vol: CodexVolume): CodexChapter[] {
  const existingChapters = Array.isArray(vol.chapters) ? vol.chapters : [];
  const explicitPages = normalizePagesList(vol.pages);

  if (explicitPages.length > 0) {
    return explicitPages.map((pageText, idx) => {
      const existing = existingChapters[idx];
      const paragraphs = pageText
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);
      return {
        number:
          existing?.number?.trim() ||
          `Halaman ${String(idx + 1).padStart(2, '0')}`,
        title: existing?.title?.trim() || `Halaman Lanjutan ${idx + 1}`,
        readingTime: existing?.readingTime?.trim() || '8 menit baca',
        paragraphs: paragraphs.length > 0 ? paragraphs : [pageText],
      };
    });
  }

  const normalizedChapters = existingChapters
    .map((ch, idx) => ({
      number:
        ch.number?.trim() || `Halaman ${String(idx + 1).padStart(2, '0')}`,
      title: ch.title?.trim() || `Bagian ${idx + 1}`,
      readingTime: ch.readingTime?.trim() || '8 menit baca',
      paragraphs: (ch.paragraphs || []).map((p) => p.trim()).filter(Boolean),
    }))
    .filter((ch) => ch.paragraphs.length > 0);

  if (normalizedChapters.length > 0) {
    return normalizedChapters;
  }

  const fallbackSummary =
    typeof vol.summary === 'string' && vol.summary.trim()
      ? vol.summary.trim()
      : vol.title;

  return [
    {
      number: 'Halaman 01',
      title: vol.title,
      readingTime: '5 menit baca',
      paragraphs: [fallbackSummary],
    },
  ];
}

export function getCodexVolumeReaderState(
  vol: CodexVolume,
  requestedPage: number = 1
): {
  pages: CodexChapter[];
  currentPage: number;
  totalPages: number;
  activeChapter: CodexChapter;
  progressPercent: number;
} {
  const pages = getCodexVolumeReaderPages(vol);
  const totalPages = Math.max(1, pages.length);
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const activeChapter = pages[currentPage - 1] || pages[0];
  const progressPercent = Math.round((currentPage / totalPages) * 100);
  return {
    pages,
    currentPage,
    totalPages,
    activeChapter,
    progressPercent,
  };
}

export function getCodexBlogPagesList(entry: CodexBlogEntry): string[] {
  return normalizePagesList(entry.pages, entry.content);
}

export function getCodexBlogExcerpt(entry: CodexBlogEntry): string {
  const pages = getCodexBlogPagesList(entry);
  const firstPage = pages[0] || entry.content || '';
  const paragraphs = firstPage
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return paragraphs[0] || firstPage.trim();
}

export function getCodexBlogReaderState(
  entry: CodexBlogEntry,
  volumes: CodexVolume[],
  requestedPage: number = 1
): {
  pages: string[];
  currentPage: number;
  totalPages: number;
  activeContent: string;
  paragraphs: string[];
  orbitDomain: string;
  accession: string;
  parentVolumeId: CodexVolumeId | null;
} {
  const pages = getCodexBlogPagesList(entry);
  const safePages = pages.length > 0 ? pages : [entry.content || entry.title];
  const totalPages = safePages.length;
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const activeContent = safePages[currentPage - 1] || '';
  const paragraphs = activeContent
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const parentVolume = volumes.find((v) => v.code === entry.codexCode) || null;
  const orbitDomain = parentVolume?.orbitDomain || 'Kajian & Anotasi Codex';
  const accession = parentVolume?.accession || entry.codexCode;

  return {
    pages: safePages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: paragraphs.length > 0 ? paragraphs : [activeContent],
    orbitDomain,
    accession,
    parentVolumeId: parentVolume ? parentVolume.id : null,
  };
}

export function updateSectionPillar(
  current: SectionDataMap,
  key: PillarKey,
  update: {
    title: string;
    image?: string;
    desc: string;
    pages?: string[];
    formatting?: TextFormattingConfig;
  }
): { ok: true; data: SectionDataMap } | { ok: false; error: string } {
  const title = update.title.trim();
  const cleanPages = normalizePagesList(update.pages, update.desc);
  const desc = cleanPages[0] || '';
  const image = (update.image ?? current[key].image).trim();

  if (!title) {
    return { ok: false, error: 'Judul bagian tidak boleh kosong.' };
  }
  if (!desc) {
    return { ok: false, error: 'Deskripsi bagian tidak boleh kosong.' };
  }

  return {
    ok: true,
    data: {
      ...current,
      [key]: {
        title,
        image: image || current[key].image,
        desc,
        pages: cleanPages,
        formatting:
          update.formatting ??
          current[key].formatting ?? { ...DEFAULT_TEXT_FORMATTING },
      },
    },
  };
}

export function getBlogPagesList(blog: OnlineBlog): string[] {
  const mainPage = blog.blog.trim();
  const extra =
    blog.nextPages && blog.nextPages.length > 0
      ? blog.nextPages.map((p) => p.trim()).filter(Boolean)
      : [
          `Halaman Selanjutnya 02 — Pendalaman Kesadaran & Kajian:\nBagian lanjutan dari "${blog.title}" ini mengajak setiap anggota menelaah keterkaitan antara gagasan literatur dan kejernihan kesadaran batin secara mendalam.`,
          `Halaman Selanjutnya 03 — Sintesis & Refleksi Anggota:\nSebagai halaman penutup bacaan wajib anggota, catatlah intisari pemikiran dari karya ${blog.author} ini dan wujudkan dalam dialektika serta tindakan nyata sehari-hari.`,
        ];
  return [mainPage, ...extra];
}

export function getOnlineBlogArticlePages(blog: OnlineBlog): string[] {
  const cleanList = (arr?: string[]): string[] =>
    Array.isArray(arr)
      ? arr.map((p) => (typeof p === 'string' ? p.trim() : '')).filter(Boolean)
      : [];

  const primary = typeof blog.blog === 'string' ? blog.blog.trim() : '';
  const nextList = cleanList(blog.nextPages);
  const pagesList = cleanList(blog.pages);
  const openingList = cleanList(blog.pdfOpeningPages);

  if (primary) {
    if (nextList.length > 0) {
      return [primary, ...nextList];
    }
    if (pagesList.length > 0) {
      const rest = pagesList[0] === primary ? pagesList.slice(1) : pagesList;
      return [primary, ...rest];
    }
    if (openingList.length > 0) {
      const rest =
        openingList[0] === primary ? openingList.slice(1) : openingList;
      return [primary, ...rest];
    }
    return [primary];
  }

  if (pagesList.length > 0) {
    return nextList.length > 0 ? [pagesList[0], ...nextList] : pagesList;
  }

  if (openingList.length > 0) {
    return nextList.length > 0 ? [openingList[0], ...nextList] : openingList;
  }

  return nextList.length > 0 ? nextList : [''];
}

export function getOnlineBlogExcerpt(blog: OnlineBlog): string {
  const pages = getOnlineBlogArticlePages(blog);
  const firstPage = pages[0] || '';
  const paragraphs = firstPage
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return paragraphs[0] || firstPage;
}

export function getOnlineBlogArticleContent(
  blog: OnlineBlog,
  requestedPage: number
): {
  currentPage: number;
  totalPages: number;
  pages: string[];
  body: string;
  paragraphs: string[];
  programLabel: string;
  documentCode: string;
} {
  const pages = getOnlineBlogArticlePages(blog);
  const totalPages = Math.max(1, pages.length);
  const currentPage = Math.min(
    Math.max(1, Math.floor(requestedPage || 1)),
    totalPages
  );
  const body = pages[currentPage - 1] ?? '';
  const paragraphs = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const isKesadaran = blog.program === 'kesadaran';
  const programLabel = isKesadaran ? 'Program Kesadaran' : 'Program Online';
  const documentCode =
    blog.pdfDocumentCode ||
    `ART-${isKesadaran ? 'KSD' : 'ONL'}-${blog.id}.TBI`;

  return {
    currentPage,
    totalPages,
    pages,
    body,
    paragraphs: paragraphs.length > 0 ? paragraphs : [body],
    programLabel,
    documentCode,
  };
}

export function appendBlogNextPage(
  blogs: OnlineBlog[],
  blogId: number,
  customPageContent?: string
): OnlineBlog[] {
  return blogs.map((item) => {
    if (item.id !== blogId) return item;
    const currentNext = getBlogPagesList(item).slice(1);
    const nextPageNumber = String(currentNext.length + 2).padStart(2, '0');
    const newPage =
      customPageContent?.trim() ||
      `Halaman Selanjutnya ${nextPageNumber} — Materi Lanjutan Anggota:\nUraian pendalaman tambahan untuk artikel "${item.title}" yang ditambahkan melalui Dasbor Pendiri.`;
    return {
      ...item,
      nextPages: [...currentNext, newPage],
    };
  });
}

export function removeBlogNextPage(
  blogs: OnlineBlog[],
  blogId: number,
  nextPageIndex?: number
): OnlineBlog[] {
  return blogs.map((item) => {
    if (item.id !== blogId) return item;
    const currentNext = getBlogPagesList(item).slice(1);
    if (currentNext.length <= 1) {
      return item;
    }
    const targetIdx =
      nextPageIndex !== undefined ? nextPageIndex : currentNext.length - 1;
    return {
      ...item,
      nextPages: currentNext.filter((_, idx) => idx !== targetIdx),
    };
  });
}

export function toggleBlogReadStatus(
  blogs: OnlineBlog[],
  blogId: number,
  forceRead?: boolean
): OnlineBlog[] {
  return blogs.map((item) =>
    item.id === blogId
      ? {
          ...item,
          readByMember:
            forceRead !== undefined ? forceRead : !item.readByMember,
        }
      : item
  );
}

export function getPdfPageContent(
  blog: OnlineBlog,
  requestedPage: number
): {
  pageNumber: number;
  currentPage: number;
  totalPages: number;
  documentCode: string;
  programLabel: string;
  sectionHeading: string;
  heading: string;
  paragraphs: string[];
  body: string;
} {
  const explicitPages = getBlogPagesList(blog);
  const totalPages = Math.max(
    1,
    blog.pdfTotalPages ?? 100,
    explicitPages.length
  );
  const pageNumber = Math.min(Math.max(1, Math.floor(requestedPage || 1)), totalPages);
  const isKesadaran = blog.program === 'kesadaran';
  const programLabel = isKesadaran ? 'Program Kesadaran' : 'Program Online';
  const documentCode =
    blog.pdfDocumentCode ||
    `PDF-${isKesadaran ? 'KSD' : 'ONL'}-${blog.id}.TBI.MMXXVI`;

  if (pageNumber <= explicitPages.length) {
    const raw = explicitPages[pageNumber - 1];
    const parts = raw.split('\n\n').filter(Boolean);
    const heading =
      pageNumber === 1
        ? `Halaman PDF 1 dari ${totalPages} · Ikhtisar Pembuka Naskah PDF`
        : `Halaman PDF ${pageNumber} dari ${totalPages} · Uraian Inti Manuskrip PDF`;
    const paragraphs = parts.length > 0 ? parts : [raw];
    return {
      pageNumber,
      currentPage: pageNumber,
      totalPages,
      documentCode,
      programLabel,
      sectionHeading: heading,
      heading,
      paragraphs,
      body: paragraphs.join('\n\n'),
    };
  }

  // Generate scholarly Indonesian PDF manuscript pages for pages 4..100
  const chapterNum = Math.ceil(pageNumber / 10);
  const subSection = ((pageNumber - 1) % 10) + 1;
  const themes = isKesadaran
    ? [
        'Observasi Keheningan & Pemurnian Perhatian Batin',
        'Transmutasi Reaktivitas Emosi Menjadi Kebijaksanaan Sadar',
        'Arsitektur Benteng Batin (Inner Citadel) dalam Kehidupan Modern',
        'Keselarasan Napas, Kognisi, dan Keteguhan Etika',
        'Sintesis Kesadaran Paripurna & Pengabdian Peradaban',
      ]
    : [
        'Epistemologi Klasik & Disiplin Verifikasi Literatur Primer',
        'Hermeneutika Simbol, Kosmologi, dan Sejarah Pemikiran',
        'Dialektika Sains Modern & Filsafat Kebijaksanaan Timur-Barat',
        'Arsitektur Memori, Klasifikasi Pustaka, dan Metodologi Riset',
        'Kepemimpinan Intelektual & Transformasi Peradaban Berkelanjutan',
      ];
  const themeTitle = themes[(chapterNum - 1) % themes.length];
  const heading = `Halaman PDF ${pageNumber} dari ${totalPages} · Bab Romawi ${chapterNum}.${subSection}: ${themeTitle}`;
  const paragraphs = [
    `Pada Halaman ${pageNumber} dari ${totalPages} dalam dokumen resmi ${documentCode} ("${blog.title}"), kajian ${programLabel} The Brothers Influence membedah aspek "${themeTitle}" secara sistematis. Setiap anggota diajak menelaah keterkaitan antara prinsip fondasional pada halaman-halaman awal dengan penerapannya dalam disiplin berpikir dan kesadaran sehari-hari.`,
    `Sebagaimana ditegaskan oleh ${blog.author}, pembacaan dokumen PDF berjenjang (Halaman 1–${totalPages}) ini dirancang agar anggota tidak terjebak pada ringkasan dangkal, melainkan membangun ketahanan fokus, ketajaman analisis, serta kematangan kontemplatif dari halaman ke halaman.`,
    `Catatan Refleksi Halaman ${pageNumber}: Tandai gagasan kunci pada lembar ke-${pageNumber} ini dan hubungkan dengan bab selanjutnya pada Halaman ${Math.min(
      totalPages,
      pageNumber + 1
    )} untuk menjaga kesinambungan pemahaman utuh di Sanctum TBI.`,
  ];

  return {
    pageNumber,
    currentPage: pageNumber,
    totalPages,
    documentCode,
    programLabel,
    sectionHeading: heading,
    heading,
    paragraphs,
    body: paragraphs.join('\n\n'),
  };
}

export function upsertOnlineBlog(
  blogs: OnlineBlog[],
  input: {
    editId?: number | null;
    program?: ProgramCategory;
    pdfTotalPages?: number;
    title: string;
    image: string;
    author: string;
    blog: string;
    nextPages?: string[];
    formatting?: TextFormattingConfig;
  },
  dateStr: string,
  nowId: number = Date.now()
): { ok: true; blogs: OnlineBlog[]; isUpdate: boolean } | { ok: false; error: string } {
  const title = input.title.trim();
  const image = input.image.trim();
  const author = input.author.trim();
  const blog = input.blog.trim();
  const program: ProgramCategory = input.program ?? 'online';
  const pdfTotalPages = Math.max(
    1,
    Math.min(500, Number(input.pdfTotalPages) || 100)
  );

  if (!title || !image || !author || !blog) {
    return {
      ok: false,
      error: 'Seluruh kolom artikel blog wajib diisi dengan lengkap.',
    };
  }

  const cleanedNextPages =
    input.nextPages &&
    input.nextPages.map((p) => p.trim()).filter(Boolean).length > 0
      ? input.nextPages.map((p) => p.trim()).filter(Boolean)
      : [
          `Halaman 02 — Pendalaman Materi PDF:\nUraian lanjutan dari "${title}" untuk memperdalam pemahaman konseptual dan kontemplasi batin setiap anggota TBI.`,
          `Halaman 03 — Sintesis & Penerapan Anggota:\nKesimpulan praktis dan panduan refleksi bagi anggota setelah mempelajari naskah PDF "${title}".`,
        ];

  if (input.editId) {
    const exists = blogs.some((b) => b.id === input.editId);
    if (!exists) {
      return {
        ok: false,
        error: 'Artikel blog yang ingin diperbarui tidak ditemukan.',
      };
    }
    const updated = blogs.map((item) =>
      item.id === input.editId
        ? {
            ...item,
            program: input.program ?? item.program ?? 'online',
            pdfTotalPages,
            title,
            image,
            author,
            blog,
            nextPages: cleanedNextPages,
            formatting:
              input.formatting ??
              item.formatting ?? { ...DEFAULT_TEXT_FORMATTING },
          }
        : item
    );
    return { ok: true, blogs: updated, isUpdate: true };
  }

  const newEntry: OnlineBlog = {
    id: nowId,
    program,
    pdfTotalPages,
    pdfDocumentCode: `PDF-${program === 'kesadaran' ? 'KSD' : 'ONL'}-${nowId}.TBI`,
    title,
    image,
    author,
    date: dateStr,
    blog,
    nextPages: cleanedNextPages,
    readByMember: false,
    formatting: input.formatting ?? { ...DEFAULT_TEXT_FORMATTING },
  };

  return {
    ok: true,
    blogs: [newEntry, ...blogs],
    isUpdate: false,
  };
}

export function deleteOnlineBlogById(
  blogs: OnlineBlog[],
  blogId: number
): OnlineBlog[] {
  return blogs.filter((b) => b.id !== blogId);
}

export function addLibraryBook(
  books: LibraryBook[],
  input: { title: string; author: string; category: string },
  yearStr: string,
  nowId: number = Date.now()
):
  | { ok: true; books: LibraryBook[]; added: LibraryBook }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const author = input.author.trim();
  const category = input.category.trim();

  if (!title || !author || !category) {
    return {
      ok: false,
      error: 'Judul buku, penulis, dan kategori wajib diisi.',
    };
  }

  const nextIndex = String(books.length + 1).padStart(2, '0');
  const added: LibraryBook = {
    id: nowId,
    title,
    author,
    category,
    year: yearStr,
    accession: `ACC.TBI.${yearStr}.${nextIndex}`,
  };

  return {
    ok: true,
    books: [added, ...books],
    added,
  };
}

export function filterOnlineBlogs(
  blogs: OnlineBlog[],
  query: string
): OnlineBlog[] {
  const q = query.trim().toLowerCase();
  if (!q) return blogs;
  return blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.blog.toLowerCase().includes(q)
  );
}

export function filterBlogsByProgram(
  blogs: OnlineBlog[],
  program: ProgramCategory,
  query: string = ''
): OnlineBlog[] {
  const byProgram = blogs.filter(
    (b) => (b.program ?? 'online') === program
  );
  return filterOnlineBlogs(byProgram, query);
}

export function paginateProgramBlogs(
  blogs: OnlineBlog[],
  pageIndex: number,
  perPage: number = 4
): {
  items: OnlineBlog[];
  safePageIndex: number;
  currentPage: number;
  totalPages: number;
  totalItems: number;
} {
  const safePerPage = Math.max(1, perPage);
  const totalPages = Math.max(1, Math.ceil(blogs.length / safePerPage));
  const safePageIndex = Math.min(Math.max(0, pageIndex), totalPages - 1);
  const items = blogs.slice(
    safePageIndex * safePerPage,
    (safePageIndex + 1) * safePerPage
  );
  return {
    items,
    safePageIndex,
    currentPage: safePageIndex,
    totalPages,
    totalItems: blogs.length,
  };
}

export function filterLibraryBooks(
  books: LibraryBook[],
  category: string,
  query: string
): LibraryBook[] {
  const q = query.trim().toLowerCase();
  return books.filter((b) => {
    const matchesCategory = category === 'Semua' || b.category === category;
    const matchesQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export function filterCodexBlogs(
  entries: CodexBlogEntry[],
  codexFilter: string,
  query: string
): CodexBlogEntry[] {
  const q = query.trim().toLowerCase();
  return entries.filter((item) => {
    const matchesCodex =
      codexFilter === 'Semua' || item.codexCode === codexFilter;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.content.toLowerCase().includes(q) ||
      item.codexCode.toLowerCase().includes(q);
    return matchesCodex && matchesQuery;
  });
}

export function addCodexBlogEntry(
  entries: CodexBlogEntry[],
  input: {
    codexCode: string;
    title: string;
    author: string;
    image: string;
    content: string;
    pages?: string[];
  },
  dateStr: string,
  nowId: number = Date.now()
): { ok: true; entries: CodexBlogEntry[]; added: CodexBlogEntry } | { ok: false; error: string } {
  const codexCode = input.codexCode.trim();
  const title = input.title.trim();
  const author = input.author.trim();
  const image = input.image.trim();
  const cleanPages = normalizePagesList(input.pages, input.content);
  const content = cleanPages[0] || '';

  if (!codexCode || !title || !author || !image || !content) {
    return {
      ok: false,
      error: 'Seluruh kolom anotasi Rak Blog Codex wajib diisi.',
    };
  }

  const added: CodexBlogEntry = {
    id: nowId,
    codexCode,
    title,
    author,
    date: dateStr,
    image,
    content,
    pages: cleanPages,
  };

  return {
    ok: true,
    entries: [added, ...entries],
    added,
  };
}

export interface CodexPaginationState {
  safeIndex: number;
  currentPageNumber: number;
  totalPages: number;
  currentPageCode: string;
  totalPagesCode: string;
  progressPercent: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  isFinalPage: boolean;
  prevButtonLabel: string;
  nextButtonLabel: string;
}

export function getCodexPaginationState(
  volume: CodexVolume,
  pageIndex: number
): CodexPaginationState {
  const totalPages = Math.max(1, volume.chapters.length);
  const safeIndex = Math.min(Math.max(0, pageIndex), totalPages - 1);
  const currentPageNumber = safeIndex + 1;
  const currentPageCode = String(currentPageNumber).padStart(2, '0');
  const totalPagesCode = String(totalPages).padStart(2, '0');
  const hasPrevPage = safeIndex > 0;
  const hasNextPage = safeIndex < totalPages - 1;
  const isFinalPage = !hasNextPage;
  const progressPercent = Math.round((currentPageNumber / totalPages) * 100);

  const prevPageCode = String(safeIndex).padStart(2, '0');
  const nextPageNumber = safeIndex + 2;
  const nextPageCode = String(nextPageNumber).padStart(2, '0');
  const isNextFinal = nextPageNumber === totalPages;

  const prevButtonLabel = hasPrevPage
    ? `Kembali ke Halaman ${prevPageCode}`
    : 'Kembali ke Halaman Depan Orbit Codex';

  const nextButtonLabel = hasNextPage
    ? isNextFinal
      ? `Lanjutkan Halaman ${nextPageCode} (Akhir Materi)`
      : `Lanjutkan Halaman ${nextPageCode}`
    : `Akhir Materi ${volume.code} Selesai`;

  return {
    safeIndex,
    currentPageNumber,
    totalPages,
    currentPageCode,
    totalPagesCode,
    progressPercent,
    hasPrevPage,
    hasNextPage,
    isFinalPage,
    prevButtonLabel,
    nextButtonLabel,
  };
}

export type KapsulWaktuSubmenuId =
  | 'apa-itu-kapsul-waktu'
  | 'kw-codex-1'
  | 'kw-codex-2'
  | 'kw-codex-3'
  | 'kw-codex-4'
  | 'kw-codex-5'
  | 'kw-codex-6'
  | 'galeri-seni'
  | 'peta-sephirot'
  | 'web-refleksi';

export interface KapsulWaktuSubmenuItem {
  id: KapsulWaktuSubmenuId;
  label: string;
  subtitle: string;
  standardKey: string;
  isSeparatePage: boolean;
}

export const KAPSUL_WAKTU_SUBMENU: KapsulWaktuSubmenuItem[] = [
  {
    id: 'apa-itu-kapsul-waktu',
    label: 'Apa Itu Kapsul Waktu',
    subtitle: 'Arsip Lintas Zaman & Naskah Inti',
    standardKey: 'STD-KW-00',
    isSeparatePage: false,
  },
  {
    id: 'kw-codex-1',
    label: 'Codex 1',
    subtitle: 'Konseptual Blog · Arsip & Kajian Multi-Halaman',
    standardKey: 'STD-KW-C1',
    isSeparatePage: false,
  },
  {
    id: 'kw-codex-2',
    label: 'Codex 2',
    subtitle: 'Konseptual Blog · Arsip & Kajian Multi-Halaman',
    standardKey: 'STD-KW-C2',
    isSeparatePage: false,
  },
  {
    id: 'kw-codex-3',
    label: 'Codex 3',
    subtitle: 'Konseptual Blog · Arsip & Kajian Multi-Halaman',
    standardKey: 'STD-KW-C3',
    isSeparatePage: false,
  },
  {
    id: 'kw-codex-4',
    label: 'Codex 4',
    subtitle: 'Konseptual Blog · Arsip & Kajian Multi-Halaman',
    standardKey: 'STD-KW-C4',
    isSeparatePage: false,
  },
  {
    id: 'kw-codex-5',
    label: 'Codex 5',
    subtitle: 'Konseptual Blog · Arsip & Kajian Multi-Halaman',
    standardKey: 'STD-KW-C5',
    isSeparatePage: false,
  },
  {
    id: 'kw-codex-6',
    label: 'Codex 6',
    subtitle: 'Konseptual Blog · Arsip & Kajian Multi-Halaman',
    standardKey: 'STD-KW-C6',
    isSeparatePage: false,
  },
  {
    id: 'galeri-seni',
    label: 'Galeri Seni',
    subtitle: 'Galeri Kuratorial: Karya Visual & Uraian Multi-Halaman',
    standardKey: 'STD-KW-GS',
    isSeparatePage: true,
  },
  {
    id: 'peta-sephirot',
    label: 'Peta Sephirot',
    subtitle: 'Matriks, 10 Simpul Sephirot & Kebenaran Esoteris',
    standardKey: 'STD-KW-PS',
    isSeparatePage: true,
  },
  {
    id: 'web-refleksi',
    label: 'Web Refleksi TBI',
    subtitle: 'Kuratorial Reflektif & Ruang Pemulihan Batin (Healing Sanctuary)',
    standardKey: 'STD-KW-WR',
    isSeparatePage: true,
  },
];

export interface KapsulWaktuFeatureDoc {
  id: string;
  label: string;
  standardKey: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  keyPoints: string[];
  pdfDocumentCode: string;
  pdfTotalPages: number;
  pdfOpeningPages: string[];
  pages?: string[];
  isConceptualBlog?: boolean;
  blogCategoryLabel?: string;
  blogAuthor?: string;
  blogDate?: string;
}

export function getKapsulFeaturePagesList(doc: KapsulWaktuFeatureDoc): string[] {
  const combined =
    Array.isArray(doc.pages) && doc.pages.some((p) => p.trim())
      ? doc.pages
      : doc.pdfOpeningPages;
  return normalizePagesList(combined, doc.description);
}

export const KAPSUL_WAKTU_FEATURES: KapsulWaktuFeatureDoc[] = [
  {
    id: 'apa-itu-kapsul-waktu',
    label: 'Apa Itu Kapsul Waktu',
    standardKey: 'KUNCI STANDARDISASI · STD-KW-00',
    title: 'Apa Itu Kapsul Waktu — Kunci Standardisasi Peradaban TBI',
    subtitle:
      'Brankas Arsip Intelektual, Konseptual Blog Codex 1–6, Galeri Seni 10 Gulir & Peta Sephirot',
    image: ASSET_IMAGES.visimisi,
    description:
      'Kapsul Waktu The Brothers Influence (TBI) adalah sistem pengarsipan abadi yang dilengkapi Kunci Standardisasi untuk menjaga keutuhan naskah lintas generasi. Di dalam fitur Kapsul Waktu ini, setiap bagian—mulai dari Apa Itu Kapsul Waktu, Bagian Codex 1 hingga Codex 6 (Konseptual Blog dengan fitur Baca Blog, halaman PDF Halaman 1 dari 100), halaman web terpisah Galeri Seni (10 gambar konsep gulir), hingga Peta Sephirot (Apa Itu Matriks, 10 Gambar Sephirot, dan Kebenaran Esoteris)—memiliki halaman PDF terstandarisasi untuk dibaca dengan nyaman oleh setiap anggota.',
    keyPoints: [
      'Kunci Standardisasi TBI: Memastikan setiap dokumen dan artefak visual memiliki kode arsip dan struktur halaman PDF yang seragam.',
      'Bagian Codex 1 – Codex 6 Konseptual Blog: Dilengkapi tombol Baca Blog untuk membuka halaman PDF Halaman 1 dari 100.',
      'Dua Halaman Fitur Khusus: Halaman web terpisah Galeri Seni (10 Gambar Konsep Gulir) dan Peta Sephirot (Matriks & Kebenaran Esoteris) lengkap dengan pembaca PDF.',
    ],
    pdfDocumentCode: 'PDF-KW-00.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Dokumen PDF Kunci Standardisasi Kapsul Waktu (Halaman 1 dari 100): Kapsul Waktu dirancang sebagai instrumen transmisi pengetahuan lintas abad agar nilai-nilai kejernihan berpikir, estetika sakral, dan kesadaran batin tetap utuh.',
      'Halaman PDF 2 dari 100: Protokol Kunci Standardisasi menetapkan bahwa setiap Konseptual Blog Codex 1–6, koleksi 10 karya Galeri Seni, dan pemetaan 10 emanasi Peta Sephirot wajib disertai lembar baca PDF yang terverifikasi.',
      'Halaman PDF 3 dari 100: Melalui pembaca PDF di setiap halaman fitur Kapsul Waktu, anggota dapat menelusuri isi arsip secara berurutan maupun melompat langsung ke halaman rujukan utama.',
    ],
  },
  {
    id: 'kw-codex-1',
    label: 'Codex 1',
    standardKey: 'KONSEPTUAL BLOG · STD-KW-C1',
    title: 'Konseptual Blog Codex 1 — Fondasi Ontologi & Hukum Pikiran Murni',
    subtitle: 'Konseptual Blog Lingkar Pertama · Baca Blog · Halaman PDF: Halaman 1 dari 100',
    image: ASSET_IMAGES.blogManuscript,
    isConceptualBlog: true,
    blogCategoryLabel: 'Konseptual Blog · Codex 1',
    blogAuthor: 'Dewan Kurator Kapsul Waktu TBI',
    blogDate: '10 Juni 2026',
    description:
      'Dalam Konseptual Blog Codex 1 pada Kapsul Waktu TBI, naskah ini menguraikan cetak biru ontologi dan kejernihan logika klasik. Melalui fitur Baca Blog (Halaman PDF: Halaman 1 dari 100), setiap anggota dapat menelaah kaidah penalaran murni untuk membedakan kebenaran esensial dari kebisingan informasi.',
    keyPoints: [
      'Konseptual Blog Codex 1: Preservasi Hukum Identitas, Non-Kontradiksi, dan Kausalitas Rasional.',
      'Metodologi pemurnian persepsi sebelum memasuki kajian simbolik.',
      'Buka blog melalui tombol Baca Blog · Halaman PDF: Halaman 1 dari 100.',
    ],
    pdfDocumentCode: 'PDF-KW-C1.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Halaman 1 dari 100 (Baca Blog · Konseptual Blog Codex 1): Naskah pembuka Konseptual Blog Codex 1 menetapkan bahwa seluruh bangunan kebijaksanaan berawal dari ketertiban akal budi, kejernihan definisi, dan kejujuran pengamatan.',
      'Halaman 2 dari 100 (Baca Blog · Konseptual Blog Codex 1): Struktur Trivium dalam Kunci Standardisasi memandu pembaca menguji setiap premis secara jernih dan sistematis.',
      'Halaman 3 dari 100 (Baca Blog · Konseptual Blog Codex 1): Sintesis ontologis Konseptual Blog Codex 1 menjadi fondasi wajib sebelum membuka Konseptual Blog Codex 2.',
    ],
  },
  {
    id: 'kw-codex-2',
    label: 'Codex 2',
    standardKey: 'KONSEPTUAL BLOG · STD-KW-C2',
    title: 'Konseptual Blog Codex 2 — Hermeneutika Simbol & Bahasa Kosmik',
    subtitle: 'Konseptual Blog Lingkar Kedua · Baca Blog · Halaman PDF: Halaman 1 dari 100',
    image: ASSET_IMAGES.blogCosmos,
    isConceptualBlog: true,
    blogCategoryLabel: 'Konseptual Blog · Codex 2',
    blogAuthor: 'K. V. Alistair',
    blogDate: '12 Juni 2026',
    description:
      'Konseptual Blog Codex 2 di dalam Kapsul Waktu merangkum kamus simbolisme lintas peradaban, proporsi geometri, dan metode penafsiran teks berlapis (eksoteris dan esoteris) yang dapat dibuka melalui fitur Baca Blog (Halaman PDF: Halaman 1 dari 100).',
    keyPoints: [
      'Konseptual Blog Codex 2: Kunci pembacaan alegori, metafora arsitektural, dan diagram kosmologi.',
      'Jembatan antara bahasa matematika presisi dan ekspresi artistik.',
      'Buka blog melalui tombol Baca Blog · Halaman PDF: Halaman 1 dari 100.',
    ],
    pdfDocumentCode: 'PDF-KW-C2.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Halaman 1 dari 100 (Baca Blog · Konseptual Blog Codex 2): Bahasa simbol adalah kapsul waktu paling tahan lama yang mampu melintasi perubahan bahasa lisan manusia.',
      'Halaman 2 dari 100 (Baca Blog · Konseptual Blog Codex 2): Empat strata pembacaan hermeneutika diterapkan pada setiap artefak naskah di Sanctum TBI.',
      'Halaman 3 dari 100 (Baca Blog · Konseptual Blog Codex 2): Integrasi simbolisme Konseptual Blog Codex 2 dengan Galeri Seni dan Peta Sephirot.',
    ],
  },
  {
    id: 'kw-codex-3',
    label: 'Codex 3',
    standardKey: 'KONSEPTUAL BLOG · STD-KW-C3',
    title: 'Konseptual Blog Codex 3 — Alkimia Kognitif & Keheningan Batin',
    subtitle: 'Konseptual Blog Lingkar Ketiga · Baca Blog · Halaman PDF: Halaman 1 dari 100',
    image: ASSET_IMAGES.kesadaran,
    isConceptualBlog: true,
    blogCategoryLabel: 'Konseptual Blog · Codex 3',
    blogAuthor: 'A. R. Brothers',
    blogDate: '15 Juni 2026',
    description:
      'Konseptual Blog Codex 3 mengabadikan disiplin psikologi kontemplatif dan tata kelola kesadaran diri. Buka blog melalui Baca Blog (Halaman PDF: Halaman 1 dari 100) untuk mempelajari panduan mengubah gejolak reaktif menjadi ketenangan batin yang berdaya cipta.',
    keyPoints: [
      'Konseptual Blog Codex 3: Protokol keheningan sadar (mindful presence) dan refleksi harian.',
      'Arsitektur benteng batin (inner citadel) di tengah dinamika zaman.',
      'Buka blog melalui tombol Baca Blog · Halaman PDF: Halaman 1 dari 100.',
    ],
    pdfDocumentCode: 'PDF-KW-C3.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Halaman 1 dari 100 (Baca Blog · Konseptual Blog Codex 3): Tanpa penguasaan atas lanskap batin sendiri, pengetahuan eksternal yang luas tidak akan melahirkan kebijaksanaan.',
      'Halaman 2 dari 100 (Baca Blog · Konseptual Blog Codex 3): Latihan pengamatan diri terstandarisasi untuk menjaga kejernihan niat dan ketenangan pikiran.',
      'Halaman 3 dari 100 (Baca Blog · Konseptual Blog Codex 3): Transmutasi energi emosional menuju fokus intelektual tingkat tinggi.',
    ],
  },
  {
    id: 'kw-codex-4',
    label: 'Codex 4',
    standardKey: 'KONSEPTUAL BLOG · STD-KW-C4',
    title: 'Konseptual Blog Codex 4 — Arsitektur Etika & Persaudaraan Mulia',
    subtitle: 'Konseptual Blog Lingkar Keempat · Baca Blog · Halaman PDF: Halaman 1 dari 100',
    image: ASSET_IMAGES.blogReadingHall,
    isConceptualBlog: true,
    blogCategoryLabel: 'Konseptual Blog · Codex 4',
    blogAuthor: 'Dewan Etika Persaudaraan TBI',
    blogDate: '18 Juni 2026',
    description:
      'Konseptual Blog Codex 4 menyimpan piagam etika persaudaraan intelektual The Brothers Influence. Naskah ini menetapkan standar adab berdialog dan kepemimpinan yang melayani dalam format Baca Blog (Halaman PDF: Halaman 1 dari 100).',
    keyPoints: [
      'Konseptual Blog Codex 4: Piagam dialektika mulia yang bebas dari debat kusir.',
      'Prinsip kepemimpinan berkesadaran melalui keteladanan nyata.',
      'Buka blog melalui tombol Baca Blog · Halaman PDF: Halaman 1 dari 100.',
    ],
    pdfDocumentCode: 'PDF-KW-C4.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Halaman 1 dari 100 (Baca Blog · Konseptual Blog Codex 4): Kemuliaan sebuah komunitas ilmu diukur dari integritas etika dan rasa hormat antar-anggotanya.',
      'Halaman 2 dari 100 (Baca Blog · Konseptual Blog Codex 4): Kaidah kolaborasi lintas disiplin dalam merawat perpustakaan dan pengetahuan bersama.',
      'Halaman 3 dari 100 (Baca Blog · Konseptual Blog Codex 4): Pedoman kepemimpinan etis sebagai penjaga keseimbangan sosial.',
    ],
  },
  {
    id: 'kw-codex-5',
    label: 'Codex 5',
    standardKey: 'KONSEPTUAL BLOG · STD-KW-C5',
    title: 'Konseptual Blog Codex 5 — Harmoni Sains, Geometri & Kosmologi',
    subtitle: 'Konseptual Blog Lingkar Kelima · Baca Blog · Halaman PDF: Halaman 1 dari 100',
    image: ASSET_IMAGES.profil,
    isConceptualBlog: true,
    blogCategoryLabel: 'Konseptual Blog · Codex 5',
    blogAuthor: 'K. V. Alistair',
    blogDate: '21 Juni 2026',
    description:
      'Konseptual Blog Codex 5 mendokumentasikan keteraturan hukum alam, proporsi geometri sakral, dan sintesis antara metode ilmiah modern dengan filosofi kosmologi klasik dalam ruang Baca Blog (Halaman PDF: Halaman 1 dari 100).',
    keyPoints: [
      'Konseptual Blog Codex 5: Kajian rasio harmonik dalam arsitektur perpustakaan dan struktur alam.',
      'Integrasi riset sains kognitif dengan estetika ruang kontemplasi.',
      'Buka blog melalui tombol Baca Blog · Halaman PDF: Halaman 1 dari 100.',
    ],
    pdfDocumentCode: 'PDF-KW-C5.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Halaman 1 dari 100 (Baca Blog · Konseptual Blog Codex 5): Alam semesta tersusun atas proporsi matematis yang dapat dibaca melalui observasi ilmiah dan kepekaan geometri.',
      'Halaman 2 dari 100 (Baca Blog · Konseptual Blog Codex 5): Penerapan struktur simetri dalam perancangan ruang baca dan instrumen pemetaan pengetahuan.',
      'Halaman 3 dari 100 (Baca Blog · Konseptual Blog Codex 5): Keterkaitan langsung antara geometri Konseptual Blog Codex 5 dan struktur matriks pada Peta Sephirot.',
    ],
  },
  {
    id: 'kw-codex-6',
    label: 'Codex 6',
    standardKey: 'KONSEPTUAL BLOG · STD-KW-C6',
    title: 'Konseptual Blog Codex 6 — Sintesis Paripurna & Warisan Peradaban',
    subtitle: 'Konseptual Blog Lingkar Keenam · Baca Blog · Halaman PDF: Halaman 1 dari 100',
    image: ASSET_IMAGES.visimisi,
    isConceptualBlog: true,
    blogCategoryLabel: 'Konseptual Blog · Codex 6',
    blogAuthor: 'Dewan Pendiri TBI',
    blogDate: '24 Juni 2026',
    description:
      'Sebagai mahkota dari rangkaian Konseptual Blog di Kapsul Waktu, Codex 6 menyatukan seluruh disiplin logika, simbol, kesadaran, etika, dan sains menjadi peta jalan warisan peradaban jangka panjang dalam ruang Baca Blog (Halaman PDF: Halaman 1 dari 100).',
    keyPoints: [
      'Konseptual Blog Codex 6: Cetak biru regenerasi institusi literasi lintas seratus tahun.',
      'Penyatuan kecerdasan intelektual dan kebijaksanaan esoteris.',
      'Buka blog melalui tombol Baca Blog · Halaman PDF: Halaman 1 dari 100.',
    ],
    pdfDocumentCode: 'PDF-KW-C6.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Halaman 1 dari 100 (Baca Blog · Konseptual Blog Codex 6): Puncak dari seluruh pembelajaran adalah pengabdian nyata yang mewariskan cahaya pengetahuan bagi generasi penerus.',
      'Halaman 2 dari 100 (Baca Blog · Konseptual Blog Codex 6): Protokol penyegelan dan pembukaan kembali Kapsul Waktu TBI pada setiap siklus dekade.',
      'Halaman 3 dari 100 (Baca Blog · Konseptual Blog Codex 6): Kesatuan utuh antara keenam Konseptual Blog Codex 1–6, Galeri Seni, dan Peta Sephirot.',
    ],
  },
  {
    id: 'galeri-seni',
    label: 'Galeri Seni',
    standardKey: 'KUNCI STANDARDISASI · STD-KW-GS',
    title: 'Galeri Seni Kapsul Waktu — 10 Karya Visual Konsep Gulir',
    subtitle:
      'Halaman Web Terpisah Berisi Gambar, Judul, Deskripsi (10 Gambar Konsep Gulir) & Halaman PDF',
    image: ASSET_IMAGES.profil,
    description:
      'Halaman web terpisah Galeri Seni menampilkan 10 karya visual terkurasi yang mengisi ruang web dengan konsep gulir (scroll). Setiap karya dilengkapi Gambar beresolusi tinggi, Judul kuratorial, dan Deskripsi mendalam, serta terhubung dengan Halaman PDF katalog Galeri Seni untuk dibaca secara utuh.',
    keyPoints: [
      'Halaman web terpisah khusus Galeri Seni dengan navigasi gulir yang halus.',
      '10 Gambar terkurasi lengkap dengan Judul dan Deskripsi filosofis.',
      'Dilengkapi Halaman PDF Katalog Galeri Seni (Halaman 1–100) untuk dibaca.',
    ],
    pdfDocumentCode: 'PDF-KW-GS.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Halaman PDF 1 dari 100 (Katalog Resmi Galeri Seni Kapsul Waktu): Dokumen PDF ini memuat kurasi lengkap 10 gambar dalam Galeri Seni The Brothers Influence yang disusun mengikuti konsep gulir.',
      'Halaman PDF 2 dari 100 (Katalog Resmi Galeri Seni Kapsul Waktu): Setiap karya seni merepresentasikan tahapan perjalanan intelektual dari keheningan pustaka menuju pencerahan kosmik.',
      'Halaman PDF 3 dari 100 (Katalog Resmi Galeri Seni Kapsul Waktu): Panduan apresiasi visual dan analisis komposisi cahaya-bayangan pada kesepuluh lukisan arsip.',
    ],
  },
  {
    id: 'peta-sephirot',
    label: 'Peta Sephirot',
    standardKey: 'KUNCI STANDARDISASI · STD-KW-PS',
    title: 'Peta Sephirot — Matriks Kesadaran, 10 Emanasi & Kebenaran Esoteris',
    subtitle:
      'Apa Itu Matriks? Gambar 1 & Gambar 1 · Penjelasan 10 Gambar Sephirot · Kebenaran Esoteris & Halaman PDF',
    image: ASSET_IMAGES.blogCosmos,
    description:
      'Halaman khusus Peta Sephirot menguraikan struktur mendalam "Apa Itu Matriks?" melalui dua pelat diagram utama (Gambar 1 dan Gambar 1), dilanjutkan dengan penjelasan isi dari 10 gambar Sephirot secara berurutan, rumusan Kebenaran Esoteris, serta Halaman PDF khusus Peta Sephirot untuk dibaca oleh anggota.',
    keyPoints: [
      'Apa Itu Matriks? Dilengkapi dua pelat visual Gambar 1 dan Gambar 1 (Makrokosmos & Mikrokosmos).',
      'Penjelasan isi dari 10 gambar Sephirot (Kether hingga Malkuth) secara terperinci.',
      'Kebenaran Esoteris & Halaman PDF Peta Sephirot lengkap untuk dibaca.',
    ],
    pdfDocumentCode: 'PDF-KW-PS.TBI.MMXXVI',
    pdfTotalPages: 100,
    pdfOpeningPages: [
      'Halaman PDF 1 dari 100 (Manuskrip Peta Sephirot & Matriks Esoteris): Dokumen PDF ini menyajikan telaah komprehensif mengenai Apa Itu Matriks, korespondensi Gambar 1 dan Gambar 1, serta anatomi kesepuluh Sephirot.',
      'Halaman PDF 2 dari 100 (Manuskrip Peta Sephirot & Matriks Esoteris): Penjelasan terperinci mengenai tiga pilar keseimbangan (Kemurahan, Ketegasan, dan Harmoni Tengah) dalam kesepuluh gambar Sephirot.',
      'Halaman PDF 3 dari 100 (Manuskrip Peta Sephirot & Matriks Esoteris): Rumusan Kebenaran Esoteris sebagai kunci penyatuan ilmu pengetahuan rasional dan kesadaran batin.',
    ],
  },
];

export interface GaleriSeniArtwork {
  id: number;
  scrollOrder: string;
  blogNumberLabel: string;
  title: string;
  image: string;
  description: string;
  medium: string;
  archiveCode: string;
  author: string;
  date: string;
  pdfTotalPages: number;
  pages: string[];
}

export const GALERI_SENI_ARTWORKS: GaleriSeniArtwork[] = [
  {
    id: 1,
    scrollOrder: 'Gambar 01 / 10',
    blogNumberLabel: 'Blog 01 / 10',
    title: 'Kubah Keheningan Safir: Gerbang Pertama Sanctum Pustaka',
    image: ASSET_IMAGES.profil,
    description:
      'Lukisan arsitektural yang menggambarkan ruang utama perpustakaan The Brothers Influence. Cahaya alami yang menembus jendela tinggi melambangkan turunnya inspirasi rasional ke dalam ruang baca yang hening dan tertib.',
    medium: 'Fotografi Arsitektural & Tinta Emas Digital',
    archiveCode: 'ART-GS-01.TBI',
    author: 'Dewan Kurator Galeri TBI',
    date: '12 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 01 / 10 — Kubah Keheningan Safir): Lukisan arsitektural yang menggambarkan ruang utama perpustakaan The Brothers Influence. Cahaya alami yang menembus jendela tinggi melambangkan turunnya inspirasi rasional ke dalam ruang baca yang hening dan tertib.',
      'Halaman 2 dari 100 (Baca Blog · Blog 01 / 10 — Kubah Keheningan Safir): Dalam Konsep Blog Galeri Seni ini, proporsi kubah safir dirancang untuk menenangkan pikiran pembaca sebelum menyelami naskah-naskah filsafat dan sains.',
      'Halaman 3 dari 100 (Baca Blog · Blog 01 / 10 — Kubah Keheningan Safir): Sintesis estetika Gambar 01 menegaskan bahwa arsitektur ruang baca adalah cerminan langsung dari ketertiban struktur kesadaran batin.',
    ],
  },
  {
    id: 2,
    scrollOrder: 'Gambar 02 / 10',
    blogNumberLabel: 'Blog 02 / 10',
    title: 'Manuskrip Perkamen Kuno & Segel Kebijaksanaan Klasik',
    image: ASSET_IMAGES.blogManuscript,
    description:
      'Potret dekat lembaran naskah klasik dengan kaligrafi presisi dan anotasi margin. Karya ini mengingatkan bahwa setiap gagasan besar hari ini berdiri di atas ketekunan para juru tulis dan pemikir masa silam.',
    medium: 'Iluminasi Perkamen & Pigmen Mineral',
    archiveCode: 'ART-GS-02.TBI',
    author: 'K. V. Alistair',
    date: '13 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 02 / 10 — Manuskrip Perkamen Kuno): Potret dekat lembaran naskah klasik dengan kaligrafi presisi dan anotasi margin. Karya ini mengingatkan bahwa setiap gagasan besar hari ini berdiri di atas ketekunan para juru tulis dan pemikir masa silam.',
      'Halaman 2 dari 100 (Baca Blog · Blog 02 / 10 — Manuskrip Perkamen Kuno): Setiap catatan pinggir pada manuskrip ini merekam dialog lintas abad antara penulis asli dan para peneliti generasi berikutnya.',
      'Halaman 3 dari 100 (Baca Blog · Blog 02 / 10 — Manuskrip Perkamen Kuno): Melalui Konsep Blog 02 ini, anggota diajak menghargai ketelitian dokumentasi dan kemurnian sumber primer.',
    ],
  },
  {
    id: 3,
    scrollOrder: 'Gambar 03 / 10',
    blogNumberLabel: 'Blog 03 / 10',
    title: 'Astrolab Langit Malam & Harmoni Orbit Kosmik',
    image: ASSET_IMAGES.blogCosmos,
    description:
      'Komposisi biru nila dan emas yang memadukan peta rasi bintang dengan cincin astrolab. Melambangkan keteraturan hukum alam semesta yang menjadi cermin bagi keteraturan logika manusia.',
    medium: 'Kosmografi Lapis Lazuli & Emas 24K',
    archiveCode: 'ART-GS-03.TBI',
    author: 'A. R. Brothers',
    date: '14 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 03 / 10 — Astrolab Langit Malam): Komposisi biru nila dan emas yang memadukan peta rasi bintang dengan cincin astrolab. Melambangkan keteraturan hukum alam semesta yang menjadi cermin bagi keteraturan logika manusia.',
      'Halaman 2 dari 100 (Baca Blog · Blog 03 / 10 — Astrolab Langit Malam): Cincin astrolab dalam karya ketiga ini merepresentasikan kemampuan akal budi untuk membaca siklus waktu dan presisi kosmik.',
      'Halaman 3 dari 100 (Baca Blog · Blog 03 / 10 — Astrolab Langit Malam): Harmoni antara pengamatan langit dan refleksi batin menjadi fondasi penting dalam kurikulum Kapsul Waktu TBI.',
    ],
  },
  {
    id: 4,
    scrollOrder: 'Gambar 04 / 10',
    blogNumberLabel: 'Blog 04 / 10',
    title: 'Sanctum Kontemplasi Batin: Lentera di Tengah Keheningan',
    image: ASSET_IMAGES.kesadaran,
    description:
      'Visualisasi ruang meditasi intelektual di mana ketenangan air dan cahaya hangat menyatu. Menggambarkan proses transmutasi gejolak pikiran menjadi kejernihan kesadaran.',
    medium: 'Lukisan Minyak Chiaroscuro Modern',
    archiveCode: 'ART-GS-04.TBI',
    author: 'Dewan Kesadaran TBI',
    date: '15 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 04 / 10 — Sanctum Kontemplasi Batin): Visualisasi ruang meditasi intelektual di mana ketenangan air dan cahaya hangat menyatu. Menggambarkan proses transmutasi gejolak pikiran menjadi kejernihan kesadaran.',
      'Halaman 2 dari 100 (Baca Blog · Blog 04 / 10 — Sanctum Kontemplasi Batin): Teknik chiaroscuro pada lukisan ini menyoroti kontras antara gelapnya keraguan dan terangnya kesadaran yang terjaga.',
      'Halaman 3 dari 100 (Baca Blog · Blog 04 / 10 — Sanctum Kontemplasi Batin): Lentera di tengah permukaan air yang tenang menjadi simbol kejernihan batin yang tidak mudah goyah oleh keadaan luar.',
    ],
  },
  {
    id: 5,
    scrollOrder: 'Gambar 05 / 10',
    blogNumberLabel: 'Blog 05 / 10',
    title: 'Kompas Peradaban & Peta Navigasi Lintas Samudra Waktu',
    image: ASSET_IMAGES.visimisi,
    description:
      'Instrumen kompas kuningan di atas peta dunia klasik yang merepresentasikan visi dan misi The Brothers Influence dalam menjaga arah moral dan intelektual peradaban.',
    medium: 'Etsa Tembaga & Kartografi Klasik',
    archiveCode: 'ART-GS-05.TBI',
    author: 'Dewan Pendiri TBI',
    date: '16 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 05 / 10 — Kompas Peradaban): Instrumen kompas kuningan di atas peta dunia klasik yang merepresentasikan visi dan misi The Brothers Influence dalam menjaga arah moral dan intelektual peradaban.',
      'Halaman 2 dari 100 (Baca Blog · Blog 05 / 10 — Kompas Peradaban): Kartografi klasik dalam Konsep Blog 05 ini menegaskan pentingnya peta nilai agar kemajuan ilmu tidak kehilangan arah kemanusiaannya.',
      'Halaman 3 dari 100 (Baca Blog · Blog 05 / 10 — Kompas Peradaban): Jarum kompas melambangkan integritas hati nurani yang selalu menunjuk pada kebenaran.',
    ],
  },
  {
    id: 6,
    scrollOrder: 'Gambar 06 / 10',
    blogNumberLabel: 'Blog 06 / 10',
    title: 'Balai Dialektika Persaudaraan: Meja Bundar Para Peneliti',
    image: ASSET_IMAGES.blogReadingHall,
    description:
      'Ruang baca panjang dengan deretan lampu hijau-emas tempat para anggota berdiskusi secara setara. Menegaskan bahwa kebenaran tumbuh subur dalam dialog yang jujur dan penuh rasa hormat.',
    medium: 'Studi Perspektif Interior Klasik',
    archiveCode: 'ART-GS-06.TBI',
    author: 'Divisi Literasi TBI',
    date: '17 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 06 / 10 — Balai Dialektika Persaudaraan): Ruang baca panjang dengan deretan lampu hijau-emas tempat para anggota berdiskusi secara setara. Menegaskan bahwa kebenaran tumbuh subur dalam dialog yang jujur dan penuh rasa hormat.',
      'Halaman 2 dari 100 (Baca Blog · Blog 06 / 10 — Balai Dialektika Persaudaraan): Perspektif simetris balai baca ini mencerminkan kesetaraan martabat setiap pembelajar di dalam Sanctum TBI.',
      'Halaman 3 dari 100 (Baca Blog · Blog 06 / 10 — Balai Dialektika Persaudaraan): Dialektika yang sehat memadukan ketajaman argumen dengan ketulusan persaudaraan.',
    ],
  },
  {
    id: 7,
    scrollOrder: 'Gambar 07 / 10',
    blogNumberLabel: 'Blog 07 / 10',
    title: 'Geometri Proporsi Emas dalam Arsitektur Memori',
    image: ASSET_IMAGES.profil,
    description:
      'Eksplorasi garis-garis simetri dan rasio Fibonacci pada struktur tiang dan lengkungan pustaka. Menunjukkan bagaimana keindahan visual membantu menata daya ingat jangka panjang (ars memoria).',
    medium: 'Diagram Arsitektural & Monokrom Safir',
    archiveCode: 'ART-GS-07.TBI',
    author: 'K. V. Alistair',
    date: '18 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 07 / 10 — Geometri Proporsi Emas): Eksplorasi garis-garis simetri dan rasio Fibonacci pada struktur tiang dan lengkungan pustaka. Menunjukkan bagaimana keindahan visual membantu menata daya ingat jangka panjang (ars memoria).',
      'Halaman 2 dari 100 (Baca Blog · Blog 07 / 10 — Geometri Proporsi Emas): Dalam tradisi ars memoria, ruang yang dirancang dengan rasio harmonis memudahkan pikiran menyimpan dan memanggil kembali pengetahuan kompleks.',
      'Halaman 3 dari 100 (Baca Blog · Blog 07 / 10 — Geometri Proporsi Emas): Proporsi emas menjadi jembatan antara matematika, seni arsitektur, dan kejernihan kognitif.',
    ],
  },
  {
    id: 8,
    scrollOrder: 'Gambar 08 / 10',
    blogNumberLabel: 'Blog 08 / 10',
    title: 'Alkimia Aksara: Dari Tinta Menjadi Cahaya Pengertian',
    image: ASSET_IMAGES.blogManuscript,
    description:
      'Karya kedelapan dalam konsep gulir Galeri Seni ini menyoroti kontras antara goresan tinta hitam dan lembaran kertas terang sebagai simbol lahirnya makna dari keheningan.',
    medium: 'Tipografi Eksperimental & Makro Kertas',
    archiveCode: 'ART-GS-08.TBI',
    author: 'A. R. Brothers',
    date: '19 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 08 / 10 — Alkimia Aksara): Karya kedelapan dalam konsep gulir Galeri Seni ini menyoroti kontras antara goresan tinta hitam dan lembaran kertas terang sebagai simbol lahirnya makna dari keheningan.',
      'Halaman 2 dari 100 (Baca Blog · Blog 08 / 10 — Alkimia Aksara): Setiap huruf yang dituliskan dengan penuh kesadaran adalah wadah fisik bagi gagasan yang melampaui ruang dan waktu.',
      'Halaman 3 dari 100 (Baca Blog · Blog 08 / 10 — Alkimia Aksara): Alkimia aksara mengubah pengalaman batin yang abstrak menjadi warisan literasi yang dapat dipelajari lintas generasi.',
    ],
  },
  {
    id: 9,
    scrollOrder: 'Gambar 09 / 10',
    blogNumberLabel: 'Blog 09 / 10',
    title: 'Jaringan Konstelasi Pengetahuan Lintas Disiplin',
    image: ASSET_IMAGES.blogCosmos,
    description:
      'Menggambarkan hubungan saling terhubung antara filsafat, sains, seni, dan etika bagaikan gugus bintang yang membentuk satu kesatuan ekosistem kesadaran.',
    medium: 'Seni Digital Spektrum Royal Blue',
    archiveCode: 'ART-GS-09.TBI',
    author: 'Dewan Kurator Galeri TBI',
    date: '20 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 09 / 10 — Jaringan Konstelasi Pengetahuan): Menggambarkan hubungan saling terhubung antara filsafat, sains, seni, dan etika bagaikan gugus bintang yang membentuk satu kesatuan ekosistem kesadaran.',
      'Halaman 2 dari 100 (Baca Blog · Blog 09 / 10 — Jaringan Konstelasi Pengetahuan): Tidak ada cabang ilmu yang berdiri terpisah; sains memberi ketepatan fakta, sementara filsafat dan etika memberi makna serta arah.',
      'Halaman 3 dari 100 (Baca Blog · Blog 09 / 10 — Jaringan Konstelasi Pengetahuan): Melalui pendekatan transdisipliner ini, anggota TBI membangun wawasan yang utuh dan menyeluruh.',
    ],
  },
  {
    id: 10,
    scrollOrder: 'Gambar 10 / 10',
    blogNumberLabel: 'Blog 10 / 10',
    title: 'Segel Abadi Kapsul Waktu: Warisan Cahaya untuk Masa Depan',
    image: ASSET_IMAGES.visimisi,
    description:
      'Karya penutup dari 10 rangkaian gulir Galeri Seni. Melambangkan penyerahan obor literasi dan kunci standardisasi kepada generasi pembelajar di abad-abad mendatang.',
    medium: 'Relief Emas & Komposisi Simbolik',
    archiveCode: 'ART-GS-10.TBI',
    author: 'Dewan Pendiri TBI',
    date: '21 Juni 2026',
    pdfTotalPages: 100,
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 10 / 10 — Segel Abadi Kapsul Waktu): Karya penutup dari 10 rangkaian gulir Galeri Seni. Melambangkan penyerahan obor literasi dan kunci standardisasi kepada generasi pembelajar di abad-abad mendatang.',
      'Halaman 2 dari 100 (Baca Blog · Blog 10 / 10 — Segel Abadi Kapsul Waktu): Segel simbolik ini menyatukan kesepuluh karya Galeri Seni ke dalam satu amanah pelestarian peradaban.',
      'Halaman 3 dari 100 (Baca Blog · Blog 10 / 10 — Segel Abadi Kapsul Waktu): Dengan menuntaskan Konsep Blog 01 hingga 10 pada Galeri Seni, anggota siap melangkah menuju kajian Peta Sephirot.',
    ],
  },
];

export function getGaleriPagesList(art: GaleriSeniArtwork): string[] {
  return normalizePagesList(art.pages, art.description);
}

export function getGaleriSeniBlogPdfPageContent(
  art: GaleriSeniArtwork,
  pageNumber: number
): {
  currentPage: number;
  totalPages: number;
  heading: string;
  body: string;
  footnote: string;
} {
  const pagesList = getGaleriPagesList(art);
  const totalPages = Math.max(1, art.pdfTotalPages || 100, pagesList.length);
  const currentPage = Math.min(Math.max(1, pageNumber), totalPages);

  if (currentPage <= pagesList.length) {
    return {
      currentPage,
      totalPages,
      heading: `Halaman PDF ${currentPage} dari ${totalPages} · ${art.blogNumberLabel} · Konsep Blog (${art.scrollOrder})`,
      body: pagesList[currentPage - 1],
      footnote: `Baca Blog Galeri Seni · Kode: ${art.archiveCode} · Penulis: ${art.author} · Halaman ${currentPage} dari ${totalPages}`,
    };
  }

  return {
    currentPage,
    totalPages,
    heading: `Halaman PDF ${currentPage} dari ${totalPages} · Kajian Lanjutan ${art.blogNumberLabel} (${art.title})`,
    body: `Pada Halaman PDF ${currentPage} dari ${totalPages} dalam Konsep Blog "${art.title}" (${art.blogNumberLabel} · ${art.scrollOrder}), kurator Galeri Seni The Brothers Influence menguraikan analisis estetika, simbolisme medium (${art.medium}), serta relevansi karya ini bagi keheningan dan ketajaman berpikir anggota.`,
    footnote: `Baca Blog Galeri Seni · Kode: ${art.archiveCode} · Penulis: ${art.author} · Halaman ${currentPage} dari ${totalPages}`,
  };
}

export interface SephirotImageExplanation {
  id: number;
  code: string;
  name: string;
  title: string;
  pillar: string;
  image: string;
  explanation: string;
  esotericMeaning: string;
}

export const SEPHIROT_TEN_IMAGES: SephirotImageExplanation[] = [
  {
    id: 1,
    code: 'Gambar Sephirot 01',
    name: '01 · Kether (Mahkota)',
    title: 'Titik Awal Kesadaran Murni & Kehendak Pertama',
    pillar: 'Pilar Tengah (Keseimbangan)',
    image: ASSET_IMAGES.blogCosmos,
    explanation:
      'Gambar Sephirot pertama memvisualisasikan Kether sebagai mahkota cahaya putih-emas di puncak matriks. Ia melambangkan sumber inspirasi terdalam dan niat murni sebelum pikiran terbagi menjadi konsep-konsep dualistik.',
    esotericMeaning: 'Kemurnian niat dan kesatuan sumber segala pengetahuan.',
  },
  {
    id: 2,
    code: 'Gambar Sephirot 02',
    name: '02 · Chokmah (Kebijaksanaan)',
    title: 'Kilatan Intuisi Kreatif & Pancaran Ide Pertama',
    pillar: 'Pilar Kanan (Daya Aktif)',
    image: ASSET_IMAGES.visimisi,
    explanation:
      'Gambar Sephirot kedua menampilkan Chokmah sebagai kompas dan kilatan cahaya biru safir yang memancarkan benih gagasan utuh. Ia adalah wawasan intuitif yang menangkap kebenaran secara langsung.',
    esotericMeaning: 'Kebijaksanaan visioner yang melampaui batas hafalan semata.',
  },
  {
    id: 3,
    code: 'Gambar Sephirot 03',
    name: '03 · Binah (Pengertian)',
    title: 'Arsitektur Nalar, Struktur Bahasa & Analisis Mendalam',
    pillar: 'Pilar Kiri (Bentuk & Struktur)',
    image: ASSET_IMAGES.profil,
    explanation:
      'Gambar Sephirot ketiga menggambarkan Binah sebagai kubah perpustakaan yang memberi wadah dan struktur bagi benih intuisi Chokmah. Di sinilah ide abstrak diolah menjadi sistem logika yang terukur.',
    esotericMeaning: 'Kedalaman pemahaman melalui struktur, kesabaran, dan analisis.',
  },
  {
    id: 4,
    code: 'Gambar Sephirot 04',
    name: '04 · Chesed (Kemurahan / Kasih)',
    title: 'Keluasan Wawasan, Kedermawanan Ilmu & Pembangunan',
    pillar: 'Pilar Kanan (Daya Aktif)',
    image: ASSET_IMAGES.blogReadingHall,
    explanation:
      'Gambar Sephirot keempat menampilkan ruang berbagi ilmu yang terbuka luas. Chesed merepresentasikan daya ekspansi kebaikan, kemurahan hati dalam membimbing sesama, dan visi yang merangkul.',
    esotericMeaning: 'Ilmu pengetahuan yang dibagikan dengan kasih akan melipatgandakan peradaban.',
  },
  {
    id: 5,
    code: 'Gambar Sephirot 05',
    name: '05 · Geburah (Ketegasan / Disiplin)',
    title: 'Ketajaman Kritisisme, Disiplin Diri & Keberanian Moral',
    pillar: 'Pilar Kiri (Bentuk & Struktur)',
    image: ASSET_IMAGES.blogManuscript,
    explanation:
      'Gambar Sephirot kelima memperlihatkan presisi pena dan timbangan hukum. Geburah adalah daya pemurnian yang memangkas hal-hal berlebihan, menegakkan batas etika, dan menjaga standar kebenaran.',
    esotericMeaning: 'Tanpa disiplin dan ketegasan batas, kemurahan mudah kehilangan arah.',
  },
  {
    id: 6,
    code: 'Gambar Sephirot 06',
    name: '06 · Tiphereth (Keindahan / Harmoni)',
    title: 'Jantung Matriks: Harmoni antara Akal, Etika, dan Keindahan',
    pillar: 'Pilar Tengah (Keseimbangan)',
    image: ASSET_IMAGES.kesadaran,
    explanation:
      'Gambar Sephirot keenam menempati titik pusat matriks. Ia memadukan keluasan Chesed dan ketegasan Geburah menjadi keindahan proporsional, keseimbangan batin, serta kejernihan hati nurani.',
    esotericMeaning: 'Keindahan sejati lahir dari keseimbangan sempurna antara kasih dan keteraturan.',
  },
  {
    id: 7,
    code: 'Gambar Sephirot 07',
    name: '07 · Netzach (Ketekunan / Daya Juang)',
    title: 'Semangat Abadi, Estetika Seni & Ketahanan Aspirasi',
    pillar: 'Pilar Kanan (Daya Aktif)',
    image: ASSET_IMAGES.visimisi,
    explanation:
      'Gambar Sephirot ketujuh menggambarkan nyala inspirasi artistik dan daya tahan jangka panjang. Netzach menggerakkan motivasi luhur manusia untuk terus berkarya melampaui rintangan waktu.',
    esotericMeaning: 'Ketekunan batin dan kepekaan estetika yang menghidupkan semangat belajar.',
  },
  {
    id: 8,
    code: 'Gambar Sephirot 08',
    name: '08 · Hod (Kemuliaan / Keteraturan Metodis)',
    title: 'Presisi Sains, Komunikasi Jernih & Kejujuran Intelektual',
    pillar: 'Pilar Kiri (Bentuk & Struktur)',
    image: ASSET_IMAGES.blogManuscript,
    explanation:
      'Gambar Sephirot kedelapan menampilkan tata naskah ilmiah dan sistematika komunikasi. Hod menyeimbangkan gelora seni Netzach dengan metode riset yang teliti, terstruktur, dan jujur.',
    esotericMeaning: 'Kemuliaan pikiran tampak pada ketelitian metode dan kejernihan tutur kata.',
  },
  {
    id: 9,
    code: 'Gambar Sephirot 09',
    name: '09 · Yesod (Fondasi / Integrasi)',
    title: 'Lensa Penyatu Ingatan, Imajinasi Terarah & Kesiapan Amal',
    pillar: 'Pilar Tengah (Keseimbangan)',
    image: ASSET_IMAGES.blogCosmos,
    explanation:
      'Gambar Sephirot kesembilan menggambarkan fondasi penghubung antara dunia gagasan dan tindakan nyata. Yesod mengumpulkan seluruh aliran kesadaran di atasnya agar siap diwujudkan secara utuh.',
    esotericMeaning: 'Kejernihan bawah sadar dan kesiapan mental sebelum melahirkan karya nyata.',
  },
  {
    id: 10,
    code: 'Gambar Sephirot 10',
    name: '10 · Malkuth (Kerajaan / Manifestasi Nyata)',
    title: 'Perwujudan Kebijaksanaan di Dunia Fisik & Masyarakat',
    pillar: 'Pilar Tengah (Keseimbangan)',
    image: ASSET_IMAGES.profil,
    explanation:
      'Gambar Sephirot kesepuluh menutup rangkaian matriks dengan menampilkan perpustakaan nyata di bumi. Malkuth membuktikan bahwa puncak kesadaran esoteris harus berbuah menjadi karya nyata yang bermanfaat bagi sesama.',
    esotericMeaning: 'Pohon pengetahuan dikenal dari buah kemaslahatan nyata yang dihadirkannya di dunia.',
  },
];

export const SEPHIROT_MATRIX_CONTENT = {
  matrixTitle: 'Apa Itu Matriks?',
  matrixSubtitle:
    'Arsitektur Jaringan Sepuluh Emanasi Kesadaran & Korespondensi Dua Gambar Utama',
  matrixDescription:
    'Di dalam kajian Peta Sephirot The Brothers Influence, Matriks bukanlah sekadar bagan geometris statis, melainkan pola cetak biru (blueprint) yang menghubungkan hukum keteraturan alam semesta (Makrokosmos) dengan struktur psikologi dan kesadaran batin manusia (Mikrokosmos). Matriks ini bekerja melalui tiga pilar keseimbangan dan sepuluh simpul cahaya (Sephirot) yang memandu transformasi dari gagasan murni menuju tindakan nyata yang beradab.',
  gambar1First: {
    badge: 'Gambar 1',
    title: 'Gambar 1 — Matriks Kosmologi & Arsitektur Sepuluh Simpul (Makrokosmos)',
    image: ASSET_IMAGES.blogCosmos,
    caption:
      'Gambar 1 memperlihatkan struktur jaringan Matriks secara menyeluruh: bagaimana sepuluh simpul emanasi dihubungkan oleh 22 jalur dialektika dalam proporsi geometri yang presisi.',
  },
  gambar1Second: {
    badge: 'Gambar 1',
    title: 'Gambar 1 — Matriks Refleksi Ruang Batin & Sanctum Literasi (Mikrokosmos)',
    image: ASSET_IMAGES.kesadaran,
    caption:
      'Gambar 1 kedua memperlihatkan pantulan Matriks di dalam diri manusia: penyelarasan antara nalar kepala (Kether–Chokmah–Binah), nurani dada (Chesed–Geburah–Tiphereth), dan ketekunan langkah nyata (Netzach–Hod–Yesod–Malkuth).',
  },
  esotericTruthTitle: 'Kebenaran Esoteris',
  esotericTruthSubtitle:
    'Intisari Terdalam dari Peta Sephirot & Kunci Standardisasi Kapsul Waktu TBI',
  esotericTruthParagraphs: [
    'Kebenaran Esoteris yang tersimpan di balik Peta Sephirot menegaskan bahwa tidak ada pertentangan antara ketajaman sains-logika dan kedalaman spiritualitas batin. Keduanya adalah dua tiang dalam satu matriks yang sama: tiang keteraturan bentuk (Pilar Kiri) dan tiang daya hidup kreatif (Pilar Kanan), yang hanya dapat mencapai kesempurnaan apabila disatukan di jalur tengah keseimbangan (Pilar Harmoni).',
    'Melalui pemahaman atas 10 gambar Sephirot ini, setiap anggota The Brothers Influence diajak menyadari bahwa setiap buku yang dibaca, setiap seni yang direnungkan, dan setiap keputusan etis yang diambil merupakan bagian dari perjalanan menyempurnakan matriks kesadaran—dari niat murni di puncak Kether hingga karya nyata yang memuliakan kemanusiaan di Malkuth.',
  ],
  esotericTruthAxioms: [
    'Hukum Korespondensi: Keteraturan di luar diri tercermin dari keteraturan di dalam ruang batin.',
    'Hukum Keseimbangan Tiga Pilar: Ketegasan disiplin (Geburah) harus selalu berpasangan dengan keluasan kasih (Chesed).',
    'Hukum Manifestasi Utuh: Kebijaksanaan tertinggi (Kether) belum sempurna hingga ia mewujud menjadi kebajikan nyata (Malkuth).',
    'Hukum Transmisi Kapsul Waktu: Setiap halaman fitur dilengkapi dokumen PDF terstandarisasi agar kebenaran ini dapat dipelajari lintas generasi.',
  ],
};

export function getKapsulPdfPageContent(
  doc: KapsulWaktuFeatureDoc,
  pageNumber: number
): {
  currentPage: number;
  totalPages: number;
  heading: string;
  body: string;
  footnote: string;
} {
  const pagesList = getKapsulFeaturePagesList(doc);
  const totalPages = Math.max(1, doc.pdfTotalPages || 100, pagesList.length);
  const currentPage = Math.min(Math.max(1, pageNumber), totalPages);

  if (currentPage <= pagesList.length) {
    return {
      currentPage,
      totalPages,
      heading: `Halaman PDF ${currentPage} dari ${totalPages} · ${doc.label} (${doc.standardKey})`,
      body: pagesList[currentPage - 1],
      footnote: `Dokumen PDF Terstandarisasi Kapsul Waktu · Kode: ${doc.pdfDocumentCode} · Hal. ${currentPage}/${totalPages}`,
    };
  }

  return {
    currentPage,
    totalPages,
    heading: `Halaman PDF ${currentPage} dari ${totalPages} · Kajian Lanjutan ${doc.label}`,
    body: `Pada Halaman PDF ${currentPage} dari ${totalPages} untuk fitur "${doc.title}", Kunci Standardisasi Kapsul Waktu TBI menguraikan penerapan praktis dan telaah arsip lanjutan. Setiap anggota dapat mencatat sintesis pemikiran, memeriksa rujukan lintas Codex 1–6, Galeri Seni, maupun Peta Sephirot, serta memastikan kesinambungan pemahaman hingga halaman PDF ke-${totalPages}.`,
    footnote: `Dokumen PDF Terstandarisasi Kapsul Waktu · Kode: ${doc.pdfDocumentCode} · Hal. ${currentPage}/${totalPages}`,
  };
}

export interface SephirotBlogEntry {
  id: number;
  code: string;
  blogNumberLabel: string;
  sephirotScope: string;
  pillar?: string;
  esotericMeaning?: string;
  title: string;
  author: string;
  date: string;
  image: string;
  summary: string;
  pages: string[];
  pdfTotalPages: number;
}

export const DEFAULT_SEPHIROT_BLOGS: SephirotBlogEntry[] = [
  {
    id: 301,
    code: 'BLOG-SEP-01.TBI.MMXXVI',
    blogNumberLabel: 'Blog 01 / 13',
    sephirotScope: 'Gambar Sephirot 01 · 01 · Kether (Mahkota)',
    pillar: 'Pilar Tengah (Keseimbangan)',
    esotericMeaning: 'Kemurnian niat dan kesatuan sumber segala pengetahuan.',
    title: 'Konsep Blog 01 — Kether (Mahkota): Titik Awal Kesadaran Murni & Kehendak Pertama',
    author: 'Dewan Esoteris TBI',
    date: '1 Juni 2026',
    image: ASSET_IMAGES.blogCosmos,
    summary:
      'Gambar Sephirot pertama memvisualisasikan Kether sebagai mahkota cahaya putih-emas di puncak matriks. Ia melambangkan sumber inspirasi terdalam dan niat murni sebelum pikiran terbagi menjadi konsep-konsep dualistik.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 01 / 13 — Kether): Gambar Sephirot pertama memvisualisasikan Kether sebagai mahkota cahaya putih-emas di puncak matriks. Kether adalah titik hening niat murni sebelum pikiran terpecah ke dalam berbagai cabang analisis.',
      'Halaman 2 dari 100 (Baca Blog · Blog 01 / 13 — Kether): Di dalam Sanctum TBI, Kether mengajarkan bahwa setiap karya agung berawal dari kemurnian motivasi dan keheningan batin tertinggi.',
      'Halaman 3 dari 100 (Baca Blog · Blog 01 / 13 — Kether): Intisari Esoteris Kether: Kemurnian niat dan kesatuan sumber segala pengetahuan.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 302,
    code: 'BLOG-SEP-02.TBI.MMXXVI',
    blogNumberLabel: 'Blog 02 / 13',
    sephirotScope: 'Gambar Sephirot 02 · 02 · Chokmah (Kebijaksanaan)',
    pillar: 'Pilar Kanan (Daya Aktif)',
    esotericMeaning: 'Kebijaksanaan visioner yang melampaui batas hafalan semata.',
    title: 'Konsep Blog 02 — Chokmah (Kebijaksanaan): Kilatan Intuisi Kreatif & Pancaran Ide Pertama',
    author: 'A. R. Brothers',
    date: '3 Juni 2026',
    image: ASSET_IMAGES.visimisi,
    summary:
      'Gambar Sephirot kedua menampilkan Chokmah sebagai kompas dan kilatan cahaya biru safir yang memancarkan benih gagasan utuh. Ia adalah wawasan intuitif yang menangkap kebenaran secara langsung.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 02 / 13 — Chokmah): Gambar Sephirot kedua menampilkan Chokmah sebagai kompas dan kilatan cahaya biru safir yang memancarkan benih gagasan utuh secara langsung.',
      'Halaman 2 dari 100 (Baca Blog · Blog 02 / 13 — Chokmah): Chokmah bekerja pada Pilar Kanan sebagai daya aktif yang menyalakan visi dan terobosan kreatif.',
      'Halaman 3 dari 100 (Baca Blog · Blog 02 / 13 — Chokmah): Intisari Esoteris Chokmah: Kebijaksanaan visioner yang melampaui batas hafalan semata.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 303,
    code: 'BLOG-SEP-03.TBI.MMXXVI',
    blogNumberLabel: 'Blog 03 / 13',
    sephirotScope: 'Gambar Sephirot 03 · 03 · Binah (Pengertian)',
    pillar: 'Pilar Kiri (Bentuk & Struktur)',
    esotericMeaning: 'Kedalaman pemahaman melalui struktur, kesabaran, dan analisis.',
    title: 'Konsep Blog 03 — Binah (Pengertian): Arsitektur Nalar, Struktur Bahasa & Analisis Mendalam',
    author: 'K. V. Alistair',
    date: '5 Juni 2026',
    image: ASSET_IMAGES.profil,
    summary:
      'Gambar Sephirot ketiga menggambarkan Binah sebagai kubah perpustakaan yang memberi wadah dan struktur bagi benih intuisi Chokmah. Di sinilah ide abstrak diolah menjadi sistem logika yang terukur.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 03 / 13 — Binah): Gambar Sephirot ketiga menggambarkan Binah sebagai kubah perpustakaan yang memberi wadah dan struktur bagi benih intuisi Chokmah.',
      'Halaman 2 dari 100 (Baca Blog · Blog 03 / 13 — Binah): Melalui disiplin analisis pada Pilar Kiri, gagasan abstrak diolah menjadi kurikulum dan argumen yang kokoh.',
      'Halaman 3 dari 100 (Baca Blog · Blog 03 / 13 — Binah): Intisari Esoteris Binah: Kedalaman pemahaman melalui struktur, kesabaran, dan analisis.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 304,
    code: 'BLOG-SEP-04.TBI.MMXXVI',
    blogNumberLabel: 'Blog 04 / 13',
    sephirotScope: 'Gambar Sephirot 04 · 04 · Chesed (Kemurahan / Kasih)',
    pillar: 'Pilar Kanan (Daya Aktif)',
    esotericMeaning: 'Ilmu pengetahuan yang dibagikan dengan kasih akan melipatgandakan peradaban.',
    title: 'Konsep Blog 04 — Chesed (Kemurahan / Kasih): Keluasan Wawasan, Kedermawanan Ilmu & Pembangunan',
    author: 'Dewan Etika TBI',
    date: '7 Juni 2026',
    image: ASSET_IMAGES.blogReadingHall,
    summary:
      'Gambar Sephirot keempat menampilkan ruang berbagi ilmu yang terbuka luas. Chesed merepresentasikan daya ekspansi kebaikan, kemurahan hati dalam membimbing sesama, dan visi yang merangkul.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 04 / 13 — Chesed): Gambar Sephirot keempat menampilkan ruang berbagi ilmu yang terbuka luas sebagai wujud kedermawanan intelektual.',
      'Halaman 2 dari 100 (Baca Blog · Blog 04 / 13 — Chesed): Chesed mengingatkan setiap cendekiawan bahwa ilmu tumbuh subur ketika dibagikan dengan welas asih.',
      'Halaman 3 dari 100 (Baca Blog · Blog 04 / 13 — Chesed): Intisari Esoteris Chesed: Ilmu pengetahuan yang dibagikan dengan kasih akan melipatgandakan peradaban.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 305,
    code: 'BLOG-SEP-05.TBI.MMXXVI',
    blogNumberLabel: 'Blog 05 / 13',
    sephirotScope: 'Gambar Sephirot 05 · 05 · Geburah (Ketegasan / Disiplin)',
    pillar: 'Pilar Kiri (Bentuk & Struktur)',
    esotericMeaning: 'Tanpa disiplin dan ketegasan batas, kemurahan mudah kehilangan arah.',
    title: 'Konsep Blog 05 — Geburah (Ketegasan / Disiplin): Ketajaman Kritisisme, Disiplin Diri & Keberanian Moral',
    author: 'A. R. Brothers',
    date: '9 Juni 2026',
    image: ASSET_IMAGES.blogManuscript,
    summary:
      'Gambar Sephirot kelima memperlihatkan presisi pena dan timbangan hukum. Geburah adalah daya pemurnian yang memangkas hal-hal berlebihan, menegakkan batas etika, dan menjaga standar kebenaran.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 05 / 13 — Geburah): Gambar Sephirot kelima memperlihatkan presisi pena dan timbangan hukum sebagai lambang disiplin diri dan ketajaman kritis.',
      'Halaman 2 dari 100 (Baca Blog · Blog 05 / 13 — Geburah): Geburah menjaga kemurnian mutu literasi dan integritas moral di dalam persaudaraan TBI.',
      'Halaman 3 dari 100 (Baca Blog · Blog 05 / 13 — Geburah): Intisari Esoteris Geburah: Tanpa disiplin dan ketegasan batas, kemurahan mudah kehilangan arah.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 306,
    code: 'BLOG-SEP-06.TBI.MMXXVI',
    blogNumberLabel: 'Blog 06 / 13',
    sephirotScope: 'Gambar Sephirot 06 · 06 · Tiphereth (Keindahan / Harmoni)',
    pillar: 'Pilar Tengah (Keseimbangan)',
    esotericMeaning: 'Keindahan sejati lahir dari keseimbangan sempurna antara kasih dan keteraturan.',
    title: 'Konsep Blog 06 — Tiphereth (Keindahan / Harmoni): Jantung Matriks antara Akal, Etika, dan Keindahan',
    author: 'Dewan Kesadaran TBI',
    date: '11 Juni 2026',
    image: ASSET_IMAGES.kesadaran,
    summary:
      'Gambar Sephirot keenam menempati titik pusat matriks. Ia memadukan keluasan Chesed dan ketegasan Geburah menjadi keindahan proporsional, keseimbangan batin, serta kejernihan hati nurani.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 06 / 13 — Tiphereth): Gambar Sephirot keenam menempati titik pusat matriks yang memadukan keluasan Chesed dan ketegasan Geburah.',
      'Halaman 2 dari 100 (Baca Blog · Blog 06 / 13 — Tiphereth): Di titik pusat Tiphereth, ketajaman logika berpadu harmonis dengan ketulusan hati nurani.',
      'Halaman 3 dari 100 (Baca Blog · Blog 06 / 13 — Tiphereth): Intisari Esoteris Tiphereth: Keindahan sejati lahir dari keseimbangan sempurna antara kasih dan keteraturan.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 307,
    code: 'BLOG-SEP-07.TBI.MMXXVI',
    blogNumberLabel: 'Blog 07 / 13',
    sephirotScope: 'Gambar Sephirot 07 · 07 · Netzach (Ketekunan / Daya Juang)',
    pillar: 'Pilar Kanan (Daya Aktif)',
    esotericMeaning: 'Ketekunan batin dan kepekaan estetika yang menghidupkan semangat belajar.',
    title: 'Konsep Blog 07 — Netzach (Ketekunan / Daya Juang): Semangat Abadi, Estetika Seni & Ketahanan Aspirasi',
    author: 'K. V. Alistair',
    date: '13 Juni 2026',
    image: ASSET_IMAGES.visimisi,
    summary:
      'Gambar Sephirot ketujuh menggambarkan nyala inspirasi artistik dan daya tahan jangka panjang. Netzach menggerakkan motivasi luhur manusia untuk terus berkarya melampaui rintangan waktu.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 07 / 13 — Netzach): Gambar Sephirot ketujuh menggambarkan nyala inspirasi artistik dan daya tahan aspirasi jangka panjang.',
      'Halaman 2 dari 100 (Baca Blog · Blog 07 / 13 — Netzach): Netzach memberi energi ketekunan agar seorang pembelajar tidak berhenti di tengah jalan.',
      'Halaman 3 dari 100 (Baca Blog · Blog 07 / 13 — Netzach): Intisari Esoteris Netzach: Ketekunan batin dan kepekaan estetika yang menghidupkan semangat belajar.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 308,
    code: 'BLOG-SEP-08.TBI.MMXXVI',
    blogNumberLabel: 'Blog 08 / 13',
    sephirotScope: 'Gambar Sephirot 08 · 08 · Hod (Kemuliaan / Keteraturan Metodis)',
    pillar: 'Pilar Kiri (Bentuk & Struktur)',
    esotericMeaning: 'Kemuliaan pikiran tampak pada ketelitian metode dan kejernihan tutur kata.',
    title: 'Konsep Blog 08 — Hod (Kemuliaan / Keteraturan Metodis): Presisi Sains, Komunikasi Jernih & Kejujuran Intelektual',
    author: 'Dewan Riset TBI',
    date: '15 Juni 2026',
    image: ASSET_IMAGES.blogManuscript,
    summary:
      'Gambar Sephirot kedelapan menampilkan tata naskah ilmiah dan sistematika komunikasi. Hod menyeimbangkan gelora seni Netzach dengan metode riset yang teliti, terstruktur, dan jujur.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 08 / 13 — Hod): Gambar Sephirot kedelapan menampilkan tata naskah ilmiah dan sistematika komunikasi yang presisi.',
      'Halaman 2 dari 100 (Baca Blog · Blog 08 / 13 — Hod): Hod menyeimbangkan inspirasi estetika Netzach dengan ketelitian metodologi dan kejujuran ilmiah.',
      'Halaman 3 dari 100 (Baca Blog · Blog 08 / 13 — Hod): Intisari Esoteris Hod: Kemuliaan pikiran tampak pada ketelitian metode dan kejernihan tutur kata.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 309,
    code: 'BLOG-SEP-09.TBI.MMXXVI',
    blogNumberLabel: 'Blog 09 / 13',
    sephirotScope: 'Gambar Sephirot 09 · 09 · Yesod (Fondasi / Integrasi)',
    pillar: 'Pilar Tengah (Keseimbangan)',
    esotericMeaning: 'Kejernihan bawah sadar dan kesiapan mental sebelum melahirkan karya nyata.',
    title: 'Konsep Blog 09 — Yesod (Fondasi / Integrasi): Lensa Penyatu Ingatan, Imajinasi Terarah & Kesiapan Amal',
    author: 'A. R. Brothers',
    date: '17 Juni 2026',
    image: ASSET_IMAGES.blogCosmos,
    summary:
      'Gambar Sephirot kesembilan menggambarkan fondasi penghubung antara dunia gagasan dan tindakan nyata. Yesod mengumpulkan seluruh aliran kesadaran di atasnya agar siap diwujudkan secara utuh.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 09 / 13 — Yesod): Gambar Sephirot kesembilan menggambarkan fondasi penghubung antara dunia gagasan dan tindakan nyata.',
      'Halaman 2 dari 100 (Baca Blog · Blog 09 / 13 — Yesod): Yesod menyatukan memori, imajinasi terarah, dan kesiapan batin sebelum diwujudkan di dunia fisik.',
      'Halaman 3 dari 100 (Baca Blog · Blog 09 / 13 — Yesod): Intisari Esoteris Yesod: Kejernihan bawah sadar dan kesiapan mental sebelum melahirkan karya nyata.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 310,
    code: 'BLOG-SEP-10.TBI.MMXXVI',
    blogNumberLabel: 'Blog 10 / 13',
    sephirotScope: 'Gambar Sephirot 10 · 10 · Malkuth (Kerajaan / Manifestasi Nyata)',
    pillar: 'Pilar Tengah (Keseimbangan)',
    esotericMeaning: 'Pohon pengetahuan dikenal dari buah kemaslahatan nyata yang dihadirkannya di dunia.',
    title: 'Konsep Blog 10 — Malkuth (Kerajaan / Manifestasi Nyata): Perwujudan Kebijaksanaan di Dunia Fisik & Masyarakat',
    author: 'Dewan Pendiri TBI',
    date: '19 Juni 2026',
    image: ASSET_IMAGES.profil,
    summary:
      'Gambar Sephirot kesepuluh menutup rangkaian sepuluh emanasi dengan menampilkan perpustakaan nyata di bumi. Malkuth membuktikan bahwa puncak kesadaran esoteris harus berbuah menjadi karya nyata yang bermanfaat bagi sesama.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 10 / 13 — Malkuth): Gambar Sephirot kesepuluh menampilkan perwujudan kebijaksanaan di dunia fisik dan masyarakat.',
      'Halaman 2 dari 100 (Baca Blog · Blog 10 / 13 — Malkuth): Malkuth menegaskan bahwa kesadaran tertinggi di Kether harus bermuara pada amal dan karya nyata.',
      'Halaman 3 dari 100 (Baca Blog · Blog 10 / 13 — Malkuth): Intisari Esoteris Malkuth: Pohon pengetahuan dikenal dari buah kemaslahatan nyata yang dihadirkannya di dunia.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 311,
    code: 'BLOG-SEP-11.TBI.MMXXVI',
    blogNumberLabel: 'Blog 11 / 13',
    sephirotScope: 'Sintesis Sephirot 01–03 · Kether, Chokmah & Binah',
    pillar: 'Triad Atas (Supernal)',
    esotericMeaning: 'Kesatuan niat murni, intuisi kreatif, dan arsitektur nalar yang jernih.',
    title:
      'Konsep Blog 11 — Arsitektur Triad Atas: Transmisi Cahaya dari Kether Menuju Pengertian Binah',
    author: 'Dewan Esoteris TBI',
    date: '22 Juni 2026',
    image: ASSET_IMAGES.blogCosmos,
    summary:
      'Blog kesebelas pada Bagian 02 Peta Sephirot ini membedah bagaimana kesadaran murni pada Kether memancarkan intuisi kreatif di Chokmah dan membentuk struktur nalar yang kokoh di Binah.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 11 / 13 — Triad Atas): Dalam telaah mendalam atas Peta Sephirot, tiga simpul pertama—Kether, Chokmah, dan Binah—membentuk segitiga kesadaran tertinggi (Triad Supernal). Kether adalah titik hening niat murni sebelum pikiran terpecah ke dalam berbagai cabang analisis.',
      'Halaman 2 dari 100 (Baca Blog · Blog 11 / 13 — Triad Atas): Ketika niat murni di Kether bergerak, ia memancarkan kilatan wawasan pertama pada Chokmah, lalu ditampung oleh Binah sebagai arsitektur nalar dan bahasa.',
      'Halaman 3 dari 100 (Baca Blog · Blog 11 / 13 — Triad Atas): Sintesis antara intuisi Chokmah dan struktur pengertian Binah melahirkan fondasi berpikir yang jernih bagi setiap anggota The Brothers Influence.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 312,
    code: 'BLOG-SEP-12.TBI.MMXXVI',
    blogNumberLabel: 'Blog 12 / 13',
    sephirotScope: 'Sintesis Sephirot 04–06 · Chesed, Geburah & Tiphereth',
    pillar: 'Triad Harmoni Etis',
    esotericMeaning: 'Perpaduan kasih yang merangkul dan disiplin yang memurnikan di jantung kesadaran.',
    title:
      'Konsep Blog 12 — Harmoni Jantung Matriks: Menyeimbangkan Kemurahan Chesed dan Ketegasan Geburah di Tiphereth',
    author: 'A. R. Brothers',
    date: '25 Juni 2026',
    image: ASSET_IMAGES.kesadaran,
    summary:
      'Blog kedua belas pada Bagian 02 Peta Sephirot mengulas hukum keseimbangan etis antara daya merangkul (Chesed) dan ketajaman disiplin (Geburah) yang berpadu sempurna pada keindahan Tiphereth.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 12 / 13 — Triad Harmoni): Memasuki gugus tengah Peta Sephirot, Chesed mengajarkan keluasan kasih dan kedermawanan berbagi ilmu, sedangkan Geburah menegakkan disiplin, ketelitian kritis, dan keberanian moral.',
      'Halaman 2 dari 100 (Baca Blog · Blog 12 / 13 — Triad Harmoni): Apabila seseorang hanya bertumpu pada Chesed tanpa Geburah, kebaikan kehilangan ketertiban; sebaliknya Geburah tanpa Chesed melahirkan kekakuan. Keduanya berpadu di Tiphereth.',
      'Halaman 3 dari 100 (Baca Blog · Blog 12 / 13 — Triad Harmoni): Tiphereth adalah titik pusat keindahan dan harmoni batin di dalam Peta Sephirot.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 313,
    code: 'BLOG-SEP-13.TBI.MMXXVI',
    blogNumberLabel: 'Blog 13 / 13',
    sephirotScope: 'Sintesis Sephirot 07–10 · Netzach, Hod, Yesod & Malkuth',
    pillar: 'Triad Manifestasi & Malkuth',
    esotericMeaning: 'Penyatuan daya juang, metodologi ilmiah, dan kesiapan batin menjadi karya peradaban.',
    title:
      'Konsep Blog 13 — Manifestasi Paripurna di Malkuth: Mewujudkan Peta Sephirot Menjadi Karya Peradaban',
    author: 'K. V. Alistair',
    date: '28 Juni 2026',
    image: ASSET_IMAGES.profil,
    summary:
      'Blog ketiga belas pada Bagian 02 Peta Sephirot menelusuri penyatuan ketekunan estetika (Netzach), presisi metodis (Hod), dan fondasi integrasi (Yesod) hingga mewujud nyata pada Malkuth.',
    pages: [
      'Halaman 1 dari 100 (Baca Blog · Blog 13 / 13 — Manifestasi Malkuth): Empat simpul terakhir menjelaskan bagaimana gagasan luhur diturunkan ke dunia nyata melalui ketekunan Netzach dan kejujuran metodis Hod.',
      'Halaman 2 dari 100 (Baca Blog · Blog 13 / 13 — Manifestasi Malkuth): Seluruh arus dari Netzach dan Hod dihimpun pada Yesod sebagai lensa integrasi yang menyelaraskan ingatan dan kesiapan batin sebelum bertindak.',
      'Halaman 3 dari 100 (Baca Blog · Blog 13 / 13 — Manifestasi Malkuth): Puncaknya berlabuh pada Malkuth—Kerajaan Manifestasi Nyata, tempat lahirnya karya literasi dan pengabdian nyata yang mencerahkan masyarakat.',
    ],
    pdfTotalPages: 100,
  },
];

export interface WebRefleksiArticle {
  id: number;
  code: string;
  blogNumberLabel: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  image: string;
  summary: string;
  pages: string[];
  pdfTotalPages: number;
}

export const DEFAULT_WEB_REFLEKSI_ARTICLES: WebRefleksiArticle[] = [
  {
    id: 401,
    code: 'REF-TBI-01.MMXXVI',
    blogNumberLabel: 'Refleksi 01 / 03',
    title: 'Refleksi Keheningan: Menemukan Titik Tenang di Tengah Kebisingan Zaman',
    subtitle: 'Menjaga Kejernihan Persepsi Melalui Disiplin Kontemplasi Klasik',
    author: 'A. R. Brothers',
    date: '2 Juli 2026',
    image: ASSET_IMAGES.blogCosmos,
    summary:
      'Di tengah percepatan informasi digital yang tanpa henti, keheningan bukanlah ketiadaan suara, melainkan kehadiran ketenangan batin yang memurnikan nalar dan mengembalikan proporsi hal-hal yang hakiki.',
    pages: [
      'Halaman 1 dari 100 (Web Refleksi TBI · Refleksi 01): Di tengah percepatan informasi digital yang tanpa henti, keheningan bukanlah ketiadaan suara, melainkan kehadiran ketenangan batin yang memurnikan nalar dan mengembalikan proporsi hal-hal yang hakiki. Anggota Sanctum TBI diajak untuk menyisihkan waktu harian guna merawat keheningan ini.',
      'Halaman 2 dari 100 (Web Refleksi TBI · Refleksi 01): Disiplin refleksi harian melindungi pikiran dari reaktivitas sesaat dan membimbing batin pada kebijaksanaan yang tenang serta berwibawa.',
      'Halaman 3 dari 100 (Web Refleksi TBI · Refleksi 01): Intisari Refleksi: Ketenangan batin adalah benteng pertama pertahanan intelektual.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 402,
    code: 'REF-TBI-02.MMXXVI',
    blogNumberLabel: 'Refleksi 02 / 03',
    title: 'Alkimia Waktu: Merajut Kembali Memori & Masa Depan Peradaban',
    subtitle: 'Transmisi Pengetahuan Lintas Generasi di Dalam Sanctum',
    author: 'K. V. Alistair',
    date: '5 Juli 2026',
    image: ASSET_IMAGES.blogManuscript,
    summary:
      'Waktu bukanlah linimasa yang menghapus ingatan, melainkan medium alchemical di mana setiap gagasan luhur diuji, disarikan, dan diteruskan kepada generasi masa depan.',
    pages: [
      'Halaman 1 dari 100 (Web Refleksi TBI · Refleksi 02): Waktu bukanlah linimasa yang menghapus ingatan, melainkan medium alchemical di mana setiap gagasan luhur diuji, disarikan, dan diteruskan kepada generasi masa depan.',
      'Halaman 2 dari 100 (Web Refleksi TBI · Refleksi 02): Melalui tradisi naskah dan perpustakaan abadi, kita merajut benang merah peradaban yang menghubungkan kearifan masa lalu dengan tantangan masa kini.',
      'Halaman 3 dari 100 (Web Refleksi TBI · Refleksi 02): Intisari Refleksi: Menjaga arsip adalah merawat masa depan.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 403,
    code: 'REF-TBI-03.MMXXVI',
    blogNumberLabel: 'Refleksi 03 / 03',
    title: 'Symphony Kosmik: Harmoni Batin dan Keteraturan Semesta',
    subtitle: 'Menyelaraskan Irama Jiwa dengan Hukum Geometri Abadi',
    author: 'Dewan Kesadaran TBI',
    date: '8 Juli 2026',
    image: ASSET_IMAGES.kesadaran,
    summary:
      'Ketika batin manusia tertib oleh disiplin etika dan kecintaan pada kebenaran, ia beresonansi dengan keteraturan kosmik yang agung, memancarkan kedamaian bagi sesama.',
    pages: [
      'Halaman 1 dari 100 (Web Refleksi TBI · Refleksi 03): Ketika batin manusia tertib oleh disiplin etika dan kecintaan pada kebenaran, ia beresonansi dengan keteraturan kosmik yang agung, memancarkan kedamaian bagi sesama.',
      'Halaman 2 dari 100 (Web Refleksi TBI · Refleksi 03): Geometri sakral bukan sekadar bentuk visual, melainkan hukum proporsi yang tercermin dalam harmoni berpikir dan bertindak.',
      'Halaman 3 dari 100 (Web Refleksi TBI · Refleksi 03): Intisari Refleksi: Harmoni semesta berawal dari ketertiban jiwa.',
    ],
    pdfTotalPages: 100,
  },
];

export interface HealingSanctumItem {
  id: number;
  code: string;
  healingLabel: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  image: string;
  affirmation: string;
  summary: string;
  pages: string[];
  pdfTotalPages: number;
}

export const DEFAULT_HEALING_SANCTUM_ITEMS: HealingSanctumItem[] = [
  {
    id: 501,
    code: 'HEAL-TBI-01.MMXXVI',
    healingLabel: 'Sanctuary I',
    title: 'Pemulihan Atensi Melalui Pernapasan Kosmik & Keheningan',
    subtitle: 'Panduan Praktis Pemulihan Fokus di Ruang Kontemplasi',
    author: 'Dewan Pemulihan Batin TBI',
    date: '3 Juli 2026',
    image: ASSET_IMAGES.blogReadingHall,
    affirmation: 'Dalam keheningan napas yang tenang, atensi saya kembali jernih dan terpusat pada hal yang esensial.',
    summary:
      'Ruang Penyembuhan pertama menyediakan latihan terstruktur untuk melepaskan ketegangan kognitif, mengembalikan ritme pernapasan yang dalam, dan memulihkan kejernihan atensi.',
    pages: [
      'Halaman 1 dari 100 (Healing Sanctuary · Sanctuary I): Ruang Penyembuhan pertama menyediakan latihan terstruktur untuk melepaskan ketegangan kognitif, mengembalikan ritme pernapasan yang dalam, dan memulihkan kejernihan atensi. Luangkan waktu 5 menit dalam keheningan total.',
      'Halaman 2 dari 100 (Healing Sanctuary · Sanctuary I): Afirmasi Kontemplatif: Dalam keheningan napas yang tenang, atensi saya kembali jernih dan terpusat pada hal yang esensial.',
      'Halaman 3 dari 100 (Healing Sanctuary · Sanctuary I): Catatan Pembimbing: Pemulihan atensi adalah langkah awal menuju kedalaman intelektual.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 502,
    code: 'HEAL-TBI-02.MMXXVI',
    healingLabel: 'Sanctuary II',
    title: 'Melepaskan Beban Kognitif & Pemurnian Niat Harian',
    subtitle: 'Eksamen Stoik & Pelepasan Urusan yang Tak Perlu',
    author: 'A. R. Brothers',
    date: '6 Juli 2026',
    image: ASSET_IMAGES.profil,
    affirmation: 'Saya melepaskan kekhawatiran atas hal di luar kendali saya, dan mendedikasikan energi untuk kebajikan hari ini.',
    summary:
      'Latihan pemulihan kedua mengajarkan cara menyaring beban pikiran berlebih, memisahkan opini dari fakta, serta menyelaraskan kembali niat dengan nilai-nilai luhur persaudaraan.',
    pages: [
      'Halaman 1 dari 100 (Healing Sanctuary · Sanctuary II): Latihan pemulihan kedua mengajarkan cara menyaring beban pikiran berlebih, memisahkan opini dari fakta, serta menyelaraskan kembali niat dengan nilai-nilai luhur.',
      'Halaman 2 dari 100 (Healing Sanctuary · Sanctuary II): Afirmasi Kontemplatif: Saya melepaskan kekhawatiran atas hal di luar kendali saya, dan mendedikasikan energi untuk kebajikan hari ini.',
      'Halaman 3 dari 100 (Healing Sanctuary · Sanctuary II): Catatan Pembimbing: Keringanan batin melahirkan ketajaman keputusan.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 503,
    code: 'HEAL-TBI-03.MMXXVI',
    healingLabel: 'Sanctuary III',
    title: 'Ruang Meditasi Batin & Transmisi Ketenangan Abadi',
    subtitle: 'Menyatu dengan Ritme Keabadian Pustaka Sanctum',
    author: 'K. V. Alistair',
    date: '9 Juli 2026',
    image: ASSET_IMAGES.visimisi,
    affirmation: 'Jiwa saya adalah bagian dari aliran kebijaksanaan abadi yang mengalir melintasi zaman.',
    summary:
      'Sanctuary ketiga adalah ruang kontemplasi mendalam yang menghubungkan pembelajar dengan warisan intelektual para leluhur, menghadirkan rasa damai yang mendalam.',
    pages: [
      'Halaman 1 dari 100 (Healing Sanctuary · Sanctuary III): Sanctuary ketiga adalah ruang kontemplasi mendalam yang menghubungkan pembelajar dengan warisan intelektual para leluhur, menghadirkan rasa damai yang mendalam.',
      'Halaman 2 dari 100 (Healing Sanctuary · Sanctuary III): Afirmasi Kontemplatif: Jiwa saya adalah bagian dari aliran kebijaksanaan abadi yang mengalir melintasi zaman.',
      'Halaman 3 dari 100 (Healing Sanctuary · Sanctuary III): Catatan Pembimbing: Damai batin adalah buah dari kebijaksanaan yang dihayati.',
    ],
    pdfTotalPages: 100,
  },
];

export function getWebRefleksiPagesList(article: WebRefleksiArticle): string[] {
  return normalizePagesList(article.pages, article.summary);
}

export function getHealingSanctumPagesList(item: HealingSanctumItem): string[] {
  return normalizePagesList(item.pages, item.summary);
}

export function getWebRefleksiReaderState(
  article: WebRefleksiArticle,
  requestedPage: number = 1
): KapsulEditorialReaderState {
  const pages = getWebRefleksiPagesList(article);
  const safePages = pages.length > 0 ? pages : [article.summary.trim() || article.title];
  const totalPages = safePages.length;
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const activeContent = safePages[currentPage - 1] || '';
  const lead = article.summary.trim();
  const hasDistinctLead =
    Boolean(lead) &&
    safePages[0].trim() !== lead &&
    !safePages[0].includes(lead);

  return {
    pages: safePages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: splitEditorialParagraphs(activeContent),
    excerpt: splitEditorialParagraphs(lead || safePages[0])[0] || article.subtitle,
    hasDistinctLead,
  };
}

export function getHealingSanctumReaderState(
  item: HealingSanctumItem,
  requestedPage: number = 1
): KapsulEditorialReaderState {
  const pages = getHealingSanctumPagesList(item);
  const safePages = pages.length > 0 ? pages : [item.summary.trim() || item.title];
  const totalPages = safePages.length;
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const activeContent = safePages[currentPage - 1] || '';
  const lead = item.summary.trim();
  const hasDistinctLead =
    Boolean(lead) &&
    safePages[0].trim() !== lead &&
    !safePages[0].includes(lead);

  return {
    pages: safePages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: splitEditorialParagraphs(activeContent),
    excerpt: splitEditorialParagraphs(lead || safePages[0])[0] || item.subtitle,
    hasDistinctLead,
  };
}

export function getSephirotPagesList(blog: SephirotBlogEntry): string[] {
  return normalizePagesList(blog.pages, blog.summary);
}

export function getSephirotBlogPdfPageContent(
  blog: SephirotBlogEntry,
  pageNumber: number
): {
  currentPage: number;
  totalPages: number;
  heading: string;
  body: string;
  footnote: string;
} {
  const pagesList = getSephirotPagesList(blog);
  const totalPages = Math.max(1, blog.pdfTotalPages || 100, pagesList.length);
  const currentPage = Math.min(Math.max(1, pageNumber), totalPages);

  if (currentPage <= pagesList.length) {
    return {
      currentPage,
      totalPages,
      heading: `Halaman PDF ${currentPage} dari ${totalPages} · ${blog.blogNumberLabel} (${blog.sephirotScope})`,
      body: pagesList[currentPage - 1],
      footnote: `Baca Blog Peta Sephirot · Kode: ${blog.code} · Penulis: ${blog.author} · Halaman ${currentPage} dari ${totalPages}`,
    };
  }

  return {
    currentPage,
    totalPages,
    heading: `Halaman PDF ${currentPage} dari ${totalPages} · Kajian Lanjutan ${blog.title}`,
    body: `Pada Halaman PDF ${currentPage} dari ${totalPages} dalam "${blog.title}" (${blog.sephirotScope}), anggota menelaah hubungan korespondensi antara simpul-simpul pada Peta Sephirot dengan praktik keilmuan dan kesadaran sehari-hari di Sanctum The Brothers Influence.`,
    footnote: `Baca Blog Peta Sephirot · Kode: ${blog.code} · Penulis: ${blog.author} · Halaman ${currentPage} dari ${totalPages}`,
  };
}

function splitEditorialParagraphs(text: string): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];
  const parts = cleaned
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [cleaned];
}

export interface KapsulEditorialReaderState {
  pages: string[];
  currentPage: number;
  totalPages: number;
  activeContent: string;
  paragraphs: string[];
  excerpt: string;
  hasDistinctLead: boolean;
}

export function getKapsulFeatureArticlePages(
  doc: KapsulWaktuFeatureDoc
): string[] {
  return getKapsulFeaturePagesList(doc);
}

export function getKapsulFeatureReaderState(
  doc: KapsulWaktuFeatureDoc,
  requestedPage: number = 1
): KapsulEditorialReaderState {
  const pages = getKapsulFeatureArticlePages(doc);
  const safePages = pages.length > 0 ? pages : [doc.description.trim() || doc.title];
  const totalPages = safePages.length;
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const activeContent = safePages[currentPage - 1] || '';
  const lead = doc.description.trim();
  const hasDistinctLead =
    Boolean(lead) &&
    safePages[0].trim() !== lead &&
    !safePages[0].includes(lead);

  return {
    pages: safePages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: splitEditorialParagraphs(activeContent),
    excerpt: splitEditorialParagraphs(lead || safePages[0])[0] || doc.subtitle,
    hasDistinctLead,
  };
}

export function getGaleriArtworkReaderState(
  art: GaleriSeniArtwork,
  requestedPage: number = 1
): KapsulEditorialReaderState {
  const pages = getGaleriPagesList(art);
  const safePages = pages.length > 0 ? pages : [art.description.trim() || art.title];
  const totalPages = safePages.length;
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const activeContent = safePages[currentPage - 1] || '';
  const lead = art.description.trim();
  const hasDistinctLead =
    Boolean(lead) &&
    safePages[0].trim() !== lead &&
    !safePages[0].includes(lead);

  return {
    pages: safePages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: splitEditorialParagraphs(activeContent),
    excerpt: splitEditorialParagraphs(lead || safePages[0])[0] || art.medium,
    hasDistinctLead,
  };
}

export function getSephirotBlogReaderState(
  blog: SephirotBlogEntry,
  requestedPage: number = 1
): KapsulEditorialReaderState {
  const pages = getSephirotPagesList(blog);
  const safePages = pages.length > 0 ? pages : [blog.summary.trim() || blog.title];
  const totalPages = safePages.length;
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const activeContent = safePages[currentPage - 1] || '';
  const lead = blog.summary.trim();
  const hasDistinctLead =
    Boolean(lead) &&
    safePages[0].trim() !== lead &&
    !safePages[0].includes(lead);

  return {
    pages: safePages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: splitEditorialParagraphs(activeContent),
    excerpt:
      splitEditorialParagraphs(lead || safePages[0])[0] || blog.sephirotScope,
    hasDistinctLead,
  };
}

// ============================================================================
// GOLDEN DAWN · SUBMENU & HALAMAN WEB TERPISAH
// ============================================================================

export type GoldenDawnSubmenuId =
  | 'apa-itu-golden-dawn'
  | 'golden-dawn'
  | 'media-video'
  | 'energi-emas';

export interface GoldenDawnSubmenuItem {
  id: GoldenDawnSubmenuId;
  code: string;
  label: string;
  subtitle: string;
  badge: string;
  isSeparatePage: boolean;
}

export const GOLDEN_DAWN_SUBMENU: GoldenDawnSubmenuItem[] = [
  {
    id: 'apa-itu-golden-dawn',
    code: 'GD-00',
    label: 'Apa Itu Golden Dawn?',
    subtitle: 'Isi Halaman: Apa Itu Golden Dawn? & Materi Konsep Blog',
    badge: 'Halaman Utama',
    isSeparatePage: true,
  },
  {
    id: 'golden-dawn',
    code: 'GD-01',
    label: 'Golden Dawn',
    subtitle: 'Golden Dawn: Gambar, Judul, Deskripsi',
    badge: 'Halaman Terpisah',
    isSeparatePage: true,
  },
  {
    id: 'media-video',
    code: 'GD-02',
    label: 'Media Video (1–100)',
    subtitle: 'Media Video: Video, Judul, Deskripsi · 1–100',
    badge: 'Halaman Terpisah',
    isSeparatePage: true,
  },
  {
    id: 'energi-emas',
    code: 'GD-03',
    label: 'Energi Emas',
    subtitle: '2 Persimpangan, Kemuliaan Independen, Matriks Pertempuran',
    badge: 'Halaman Terpisah',
    isSeparatePage: true,
  },
];

export interface GoldenDawnConceptBlogItem {
  id: number;
  code: string;
  category: string;
  image: string;
  title: string;
  description: string;
  author: string;
  date: string;
  pages: string[];
  pdfTotalPages: number;
}

export const GOLDEN_DAWN_ITEMS: GoldenDawnConceptBlogItem[] = [
  {
    id: 401,
    code: 'GD-BLOG-01.TBI.MMXXVI',
    category: 'Golden Dawn · Fajar Kesadaran Emas',
    image: ASSET_IMAGES.profil,
    title: 'Golden Dawn I — Fajar Kesadaran Emas & Kebangkitan Intelektual Murni',
    description:
      'Menguraikan makna filosofis Golden Dawn sebagai titik terbitnya kesadaran jernih yang menyatukan disiplin logika, keheningan batin, dan kemandirian berpikir di dalam Sanctum The Brothers Influence.',
    author: 'Dewan Pendiri TBI',
    date: '01 Juli 2026',
    pages: [
      'Halaman 1 dari 100 (Materi Konsep Blog · Golden Dawn I): Golden Dawn melambangkan fajar keemasan ketika kabut keraguan dan kebisingan informasi tersibak oleh cahaya nalar yang terukur serta keheningan batin yang matang.',
      'Halaman 2 dari 100 (Materi Konsep Blog · Golden Dawn I): Setiap gambar, judul, dan deskripsi pada arsip Golden Dawn disusun agar pembelajar menangkap korespondensi antara simbol visual dan prinsip keilmuan.',
      'Halaman 3 dari 100 (Materi Konsep Blog · Golden Dawn I): Melalui pemahaman bertahap dari halaman 1 hingga 100, kesadaran anggota ditempa menuju kedaulatan intelektual dan kemuliaan independen.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 402,
    code: 'GD-BLOG-02.TBI.MMXXVI',
    category: 'Golden Dawn · Arsitektur Cahaya & Simbol',
    image: ASSET_IMAGES.kesadaran,
    title: 'Golden Dawn II — Harmoni Simbolisme Geometris & Ordo Keilmuan Klasik',
    description:
      'Menelaah tata proporsi ruang suci, simbol matahari terbit keemasan, serta struktur kurikulum berjenjang yang memandu transformasi karakter dari pencari pengetahuan menjadi penjaga kebijaksanaan.',
    author: 'K. V. Alistair',
    date: '03 Juli 2026',
    pages: [
      'Halaman 1 dari 100 (Materi Konsep Blog · Golden Dawn II): Arsitektur visual Golden Dawn memadukan presisi geometris dengan estetika cahaya emas sebagai pengingat bahwa keindahan sejati lahir dari keteraturan hukum alam.',
      'Halaman 2 dari 100 (Materi Konsep Blog · Golden Dawn II): Deskripsi setiap artefak visual merangkum tahapan kontemplasi: mengamati bentuk, memahami makna konseptual, dan menguji penerapannya dalam tindakan nyata.',
      'Halaman 3 dari 100 (Materi Konsep Blog · Golden Dawn II): Keterpaduan antara gambar, judul, dan deskripsi menjaga keutuhan transmisi materi konsep blog lintas generasi.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 403,
    code: 'GD-BLOG-03.TBI.MMXXVI',
    category: 'Golden Dawn · Sintesis Kosmologi & Etika',
    image: ASSET_IMAGES.blogCosmos,
    title: 'Golden Dawn III — Horizon Kosmik & Penyelarasan Kehendak Sadar',
    description:
      'Membahas hubungan antara hukum keteraturan kosmik dengan penataan kehendak pribadi, sehingga setiap keputusan hidup berlandaskan kejernihan visi dan keteguhan prinsip.',
    author: 'A. R. Brothers',
    date: '05 Juli 2026',
    pages: [
      'Halaman 1 dari 100 (Materi Konsep Blog · Golden Dawn III): Sebagaimana matahari terbit tepat pada orbit dan waktunya, kehendak manusia yang terlatih bergerak selaras dengan prinsip kebenaran dan tanggung jawab.',
      'Halaman 2 dari 100 (Materi Konsep Blog · Golden Dawn III): Materi konsep blog ini menjembatani kajian visual Golden Dawn menuju pemahaman Media Video 1–100 serta tiga pilar Energi Emas.',
      'Halaman 3 dari 100 (Materi Konsep Blog · Golden Dawn III): Pada akhirnya, fajar keemasan bukan sekadar wacana estetika, melainkan etos kerja dan kejernihan budi yang terwujud setiap hari.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 404,
    code: 'GD-BLOG-04.TBI.MMXXVI',
    category: 'Golden Dawn · Manuskrip & Transmisi Ilmiah',
    image: ASSET_IMAGES.blogManuscript,
    title: 'Golden Dawn IV — Kodifikasi Naskah Emas & Disiplin Hermeneutika',
    description:
      'Menyajikan pedoman pembacaan manuskrip, metode pencatatan reflektif, serta cara menafsirkan simbol-simbol klasik secara rasional, sistematis, dan relevan bagi tantangan zaman modern.',
    author: 'Dr. H. L. Vance',
    date: '07 Juli 2026',
    pages: [
      'Halaman 1 dari 100 (Materi Konsep Blog · Golden Dawn IV): Hermeneutika Golden Dawn menuntut ketelitian membaca teks dan gambar secara berdampingan agar pesan terdalam tidak tereduksi menjadi slogan dangkal.',
      'Halaman 2 dari 100 (Materi Konsep Blog · Golden Dawn IV): Setiap judul dan deskripsi dirumuskan sebagai kompas penuntun sebelum pembaca menelusuri 100 halaman PDF secara menyeluruh.',
      'Halaman 3 dari 100 (Materi Konsep Blog · Golden Dawn IV): Disiplin literasi ini memperkuat fondasi berpikir sebelum melangkah ke arena Matriks Pertempuran dalam Energi Emas.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 405,
    code: 'GD-BLOG-05.TBI.MMXXVI',
    category: 'Golden Dawn · Kedaulatan Karakter',
    image: ASSET_IMAGES.visimisi,
    title: 'Golden Dawn V — Etika Kepemimpinan Diri & Kemurnian Orientasi Batin',
    description:
      'Mengupas bagaimana pencerahan intelektual dalam tradisi Golden Dawn melahirkan pribadi yang tenang di tengah tekanan, mandiri dalam penilaian, dan luhur dalam pengabdian.',
    author: 'S. M. Sterling',
    date: '09 Juli 2026',
    pages: [
      'Halaman 1 dari 100 (Materi Konsep Blog · Golden Dawn V): Kepemimpinan sejati dimulai dari kedaulatan atas pikiran, emosi, dan arah perhatian sendiri.',
      'Halaman 2 dari 100 (Materi Konsep Blog · Golden Dawn V): Gambar dan deskripsi pada bagian kelima ini menegaskan pentingnya ketenangan batin saat menghadapi persimpangan keputusan besar.',
      'Halaman 3 dari 100 (Materi Konsep Blog · Golden Dawn V): Dengan orientasi batin yang murni, pengetahuan berubah menjadi kebijaksanaan yang menerangi lingkungan sekitar.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 406,
    code: 'GD-BLOG-06.TBI.MMXXVI',
    category: 'Golden Dawn · Integrasi Paripurna',
    image: ASSET_IMAGES.profil,
    title: 'Golden Dawn VI — Manifestasi Cahaya Pengetahuan dalam Peradaban Nyata',
    description:
      'Merangkum seluruh rangkaian kajian visual dan konseptual Golden Dawn menjadi cetak biru karya nyata yang memajukan literasi, etika keilmuan, dan martabat kemanusiaan.',
    author: 'Dewan Kurator TBI',
    date: '11 Juli 2026',
    pages: [
      'Halaman 1 dari 100 (Materi Konsep Blog · Golden Dawn VI): Puncak dari fajar kesadaran adalah hadirnya karya nyata yang tertib, indah, dan bermanfaat bagi masyarakat luas.',
      'Halaman 2 dari 100 (Materi Konsep Blog · Golden Dawn VI): Sinergi antara Gambar, Judul, Deskripsi, Media Video 1–100, serta Energi Emas membentuk kurikulum utuh di Sanctum The Brothers Influence.',
      'Halaman 3 dari 100 (Materi Konsep Blog · Golden Dawn VI): Setiap anggota diundang menuntaskan pembacaan halaman 1 hingga 100 sebagai wujud komitmen terhadap keunggulan batin dan intelektual.',
    ],
    pdfTotalPages: 100,
  },
];

export interface GoldenDawnVideoItem {
  episodeNumber: number; // 1 to 100
  totalEpisodes: number; // 100
  code: string;
  title: string;
  description: string;
  pages?: string[];
  duration: string;
  category: string;
  thumbnail: string;
  videoPoster: string;
  keyTakeaways: string[];
}

export function getGoldenDawnItemPagesList(
  item: GoldenDawnConceptBlogItem
): string[] {
  return normalizePagesList(item.pages, item.description);
}

export function getGoldenDawnVideoPagesList(
  item: GoldenDawnVideoItem
): string[] {
  return normalizePagesList(item.pages, item.description);
}

const GOLDEN_DAWN_VIDEO_THEMES: {
  category: string;
  titlePrefix: string;
  descriptionTemplate: string;
  thumbnail: string;
  duration: string;
}[] = [
  {
    category: 'Seri I · Fondasi Apa Itu Golden Dawn',
    titlePrefix: 'Pengantar Fajar Kesadaran & Arsitektur Pikiran Murni',
    descriptionTemplate:
      'Media Video ini memaparkan fondasi konseptual Golden Dawn, menjelaskan bagaimana kejernihan persepsi, ketertiban logika, dan keheningan reflektif bekerja secara serempak untuk membangun kesadaran tingkat tinggi.',
    thumbnail: ASSET_IMAGES.profil,
    duration: '14:20',
  },
  {
    category: 'Seri II · Kajian Visual & Simbolisme Emas',
    titlePrefix: 'Telaah Simbol, Proporsi Geometris & Hermeneutika Cahaya',
    descriptionTemplate:
      'Media Video ini mengupas makna di balik tata ruang, proporsi emas, dan simbolisme fajar kesadaran, membantu anggota membaca pesan filosofis secara jernih dan sistematis.',
    thumbnail: ASSET_IMAGES.kesadaran,
    duration: '18:45',
  },
  {
    category: 'Seri III · Energi Emas: 2 Persimpangan',
    titlePrefix: 'Dinamika 2 Persimpangan & Ketegasan Memilih Jalan Kesadaran',
    descriptionTemplate:
      'Media Video ini membahas momen krusial ketika seorang pemikir berdiri di antara dua persimpangan—antara arus reaktif yang impulsif dan jalan kesadaran sadar yang terukur.',
    thumbnail: ASSET_IMAGES.blogCosmos,
    duration: '16:10',
  },
  {
    category: 'Seri IV · Energi Emas: Kemuliaan Independen',
    titlePrefix: 'Kemuliaan Independen & Kedaulatan Intelektual Mandiri',
    descriptionTemplate:
      'Media Video ini menguraikan prinsip Kemuliaan Independen: kemampuan berdiri tegak di atas integritas batin, otonomi nalar, dan kebebasan dari ketergantungan validasi semu.',
    thumbnail: ASSET_IMAGES.visimisi,
    duration: '21:05',
  },
  {
    category: 'Seri V · Energi Emas: Matriks Pertempuran',
    titlePrefix: 'Matriks Pertempuran, Strategi Mental & Penguasaan Diri',
    descriptionTemplate:
      'Media Video ini membedah Matriks Pertempuran sebagai peta strategi penguasaan diri menghadapi distraksi, bias kognitif, dan tekanan zaman melalui disiplin taktis yang presisi.',
    thumbnail: ASSET_IMAGES.blogManuscript,
    duration: '19:30',
  },
];

export function getGoldenDawnVideoItem(episodeNumber: number): GoldenDawnVideoItem {
  const totalEpisodes = 100;
  const clamped = Math.min(Math.max(1, Math.floor(episodeNumber || 1)), totalEpisodes);
  const themeIndex = (clamped - 1) % GOLDEN_DAWN_VIDEO_THEMES.length;
  const theme = GOLDEN_DAWN_VIDEO_THEMES[themeIndex];
  const padded = String(clamped).padStart(3, '0');

  return {
    episodeNumber: clamped,
    totalEpisodes,
    code: `GD-VID-${padded}.TBI.MMXXVI`,
    title: `Media Video ${clamped} dari 100 — ${theme.titlePrefix} (Bagian ${clamped})`,
    description: `Episode ${clamped} dari 100 (${theme.category}): ${theme.descriptionTemplate} Dilengkapi catatan konsep blog dan rujukan terstruktur untuk pendalaman mandiri.`,
    duration: theme.duration,
    category: theme.category,
    thumbnail: theme.thumbnail,
    videoPoster: theme.thumbnail,
    keyTakeaways: [
      `Fokus Kajian Episode ${clamped}: Pemurnian persepsi dan penataan kerangka berpikir Golden Dawn.`,
      `Integrasi Materi Konsep Blog pada rekaman visual bagian ke-${clamped} dari 100.`,
      `Penerapan praktis prinsip Energi Emas dalam pengambilan keputusan harian.`,
    ],
  };
}

export interface GoldenDawnEnergiEmasPillar {
  id: string;
  orderLabel: string;
  code: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  pages?: string[];
  corePrinciples: string[];
  blogItem: GoldenDawnConceptBlogItem;
}

export function getEnergiEmasPagesList(
  pillar: GoldenDawnEnergiEmasPillar
): string[] {
  return normalizePagesList(pillar.pages, pillar.description);
}

export const GOLDEN_DAWN_ENERGI_EMAS: GoldenDawnEnergiEmasPillar[] = [
  {
    id: 'dua-persimpangan',
    orderLabel: 'Pilar 01 · Energi Emas',
    code: 'GD-EE-01.TBI.MMXXVI',
    title: '2 Persimpangan',
    subtitle: 'Persimpangan Kesadaran: Jalan Reaktif vs Jalan Kedaulatan Sadar',
    image: ASSET_IMAGES.blogCosmos,
    description:
      '2 Persimpangan memetakan titik penentu dalam evolusi batin dan intelektual. Di setiap situasi kritis, manusia dihadapkan pada dua jalur: jalur pertama adalah respons otomatis yang digerakkan oleh kebisingan luar, ketakutan, dan kebiasaan lama; jalur kedua adalah jalan Energi Emas yang bertumpu pada jeda reflektif, kejernihan analisis, serta keberanian memilih kebenaran jangka panjang.',
    corePrinciples: [
      'Mengenali titik percabangan antara impuls sesaat dan kehendak sadar yang terukur.',
      'Menimbang konsekuensi jangka panjang dengan tolok ukur etika dan kejernihan logika.',
      'Menjadikan setiap persimpangan hidup sebagai momentum peningkatan kualitas kesadaran.',
    ],
    blogItem: {
      id: 411,
      code: 'GD-EE-BLOG-01.TBI.MMXXVI',
      category: 'Energi Emas · 2 Persimpangan',
      image: ASSET_IMAGES.blogCosmos,
      title: 'Konsep Blog Energi Emas I — 2 Persimpangan: Seni Memilih Jalan Kesadaran Tinggi',
      description:
        'Telaah komprehensif mengenai anatomi keputusan di titik 2 Persimpangan, dilengkapi panduan mengenali ilusi pilihan semu dan menegakkan kompas batin yang tak tergoyahkan.',
      author: 'Dewan Pendiri TBI',
      date: '14 Juli 2026',
      pages: [
        'Halaman 1 dari 100 (Energi Emas · 2 Persimpangan): Setiap perubahan besar dalam sejarah hidup seseorang selalu berawal dari keberanian mengambil arah yang benar di titik 2 Persimpangan.',
        'Halaman 2 dari 100 (Energi Emas · 2 Persimpangan): Jalan pertama tampak mudah karena mengikuti arus kerumunan, sedangkan jalan kedua menuntut ketajaman pengamatan dan disiplin diri.',
        'Halaman 3 dari 100 (Energi Emas · 2 Persimpangan): Ketika seseorang melatih kesadarannya di setiap persimpangan kecil, ia memiliki kesiapan penuh saat menghadapi persimpangan besar dalam hidupnya.',
      ],
      pdfTotalPages: 100,
    },
  },
  {
    id: 'kemuliaan-independen',
    orderLabel: 'Pilar 02 · Energi Emas',
    code: 'GD-EE-02.TBI.MMXXVI',
    title: 'Kemuliaan Independen',
    subtitle: 'Kedaulatan Batin, Kemandirian Nalar & Martabat yang Bersumber dari Dalam',
    image: ASSET_IMAGES.visimisi,
    description:
      'Kemuliaan Independen adalah keadaan batin yang utuh dan berdaulat, di mana nilai diri, ketenangan, serta arah perjuangan seseorang tidak lagi bergantung pada tepuk tangan maupun tekanan pihak luar. Kemuliaan ini tumbuh dari keselarasan antara pikiran yang jujur, prinsip yang kokoh, dan karya nyata yang berkesinambungan.',
    corePrinciples: [
      'Membangun pusat gravitasi batin yang mandiri dan bebas dari ketergantungan validasi eksternal.',
      'Menjaga keanggunan sikap, kejujuran intelektual, dan ketenangan di tengah dinamika keadaan.',
      'Memancarkan pengaruh positif melalui keteladanan karya dan kematangan karakter.',
    ],
    blogItem: {
      id: 412,
      code: 'GD-EE-BLOG-02.TBI.MMXXVI',
      category: 'Energi Emas · Kemuliaan Independen',
      image: ASSET_IMAGES.visimisi,
      title: 'Konsep Blog Energi Emas II — Kemuliaan Independen: Arsitektur Kedaulatan Batin',
      description:
        'Membahas fondasi psikologis dan filosofis dari Kemuliaan Independen, serta cara memelihara kemurnian niat dan kemandirian berpikir di era distraksi massal.',
      author: 'K. V. Alistair',
      date: '16 Juli 2026',
      pages: [
        'Halaman 1 dari 100 (Energi Emas · Kemuliaan Independen): Kemuliaan sejati bersifat independen karena ia memancar dari integritas batin yang telah teruji, bukan dari atribut pinjaman.',
        'Halaman 2 dari 100 (Energi Emas · Kemuliaan Independen): Pribadi yang memiliki Kemuliaan Independen mampu bekerja sama secara harmonis tanpa kehilangan jati diri dan kompas moralnya.',
        'Halaman 3 dari 100 (Energi Emas · Kemuliaan Independen): Kedaulatan batin ini menjadi perisai sekaligus sumber daya utama sebelum memasuki Matriks Pertempuran.',
      ],
      pdfTotalPages: 100,
    },
  },
  {
    id: 'matriks-pertempuran',
    orderLabel: 'Pilar 03 · Energi Emas',
    code: 'GD-EE-03.TBI.MMXXVI',
    title: 'Matriks Pertempuran',
    subtitle: 'Strategi Kognitif, Ketahanan Mental & Penguasaan Medan Kehidupan',
    image: ASSET_IMAGES.kesadaran,
    description:
      'Matriks Pertempuran merupakan kerangka strategis dalam Energi Emas untuk menaklukkan kelemahan diri, keraguan, prokrastinasi, dan kekacauan informasi. Medan pertempuran utama seorang pencari kebijaksanaan bukanlah permusuhan destruktif di luar, melainkan penataan fokus, penguasaan energi waktu, dan ketepatan eksekusi di setiap lapis tantangan kehidupan.',
    corePrinciples: [
      'Memetakan medan tantangan secara objektif: mengenali kekuatan, celah perhatian, dan prioritas utama.',
      'Menjalankan disiplin eksekusi harian yang terukur, tangguh, dan adaptif terhadap perubahan.',
      'Menyatukan ketajaman strategi (Matriks Pertempuran) dengan keheningan batin (Kemuliaan Independen).',
    ],
    blogItem: {
      id: 413,
      code: 'GD-EE-BLOG-03.TBI.MMXXVI',
      category: 'Energi Emas · Matriks Pertempuran',
      image: ASSET_IMAGES.kesadaran,
      title: 'Konsep Blog Energi Emas III — Matriks Pertempuran: Strategi Penguasaan Diri & Fokus Eksekusi',
      description:
        'Uraian mendalam tentang taktik penguasaan fokus, manajemen energi mental, dan arsitektur ketahanan batin di dalam Matriks Pertempuran Golden Dawn.',
      author: 'A. R. Brothers',
      date: '18 Juli 2026',
      pages: [
        'Halaman 1 dari 100 (Energi Emas · Matriks Pertempuran): Matriks Pertempuran mengajarkan bahwa kemenangan tertinggi adalah penguasaan penuh atas fokus, waktu, dan reaksi diri sendiri.',
        'Halaman 2 dari 100 (Energi Emas · Matriks Pertempuran): Setiap kisi di dalam matriks merepresentasikan koordinasi antara visi jangka panjang dan ketepatan langkah hari ini.',
        'Halaman 3 dari 100 (Energi Emas · Matriks Pertempuran): Dengan memadukan 2 Persimpangan, Kemuliaan Independen, dan Matriks Pertempuran, Energi Emas mewujud sebagai ketangguhan hidup yang utuh.',
      ],
      pdfTotalPages: 100,
    },
  },
];

export function getGoldenDawnBlogPdfPageContent(
  blog: GoldenDawnConceptBlogItem,
  pageNumber: number
): {
  currentPage: number;
  totalPages: number;
  heading: string;
  body: string;
  footnote: string;
} {
  const pagesList = getGoldenDawnItemPagesList(blog);
  const totalPages = Math.max(1, blog.pdfTotalPages || 100, pagesList.length);
  const currentPage = Math.min(Math.max(1, pageNumber), totalPages);

  if (currentPage <= pagesList.length) {
    return {
      currentPage,
      totalPages,
      heading: `Halaman PDF ${currentPage} dari ${totalPages} · ${blog.category}`,
      body: pagesList[currentPage - 1],
      footnote: `Materi Konsep Blog Golden Dawn · Kode: ${blog.code} · Penulis: ${blog.author} · Halaman ${currentPage} dari ${totalPages}`,
    };
  }

  return {
    currentPage,
    totalPages,
    heading: `Halaman PDF ${currentPage} dari ${totalPages} · Kajian Lanjutan ${blog.title}`,
    body: `Pada Halaman PDF ${currentPage} dari ${totalPages} dalam "${blog.title}" (${blog.category}), materi konsep blog Golden Dawn menguraikan sintesis antara gambar simbolis, ketajaman judul, kedalaman deskripsi, serta penerapan Energi Emas (2 Persimpangan, Kemuliaan Independen, dan Matriks Pertempuran) di Sanctum The Brothers Influence.`,
    footnote: `Materi Konsep Blog Golden Dawn · Kode: ${blog.code} · Penulis: ${blog.author} · Halaman ${currentPage} dari ${totalPages}`,
  };
}

export interface GoldenDawnEditorialReaderState {
  pages: string[];
  currentPage: number;
  totalPages: number;
  activeContent: string;
  paragraphs: string[];
  excerpt: string;
  hasDistinctLead: boolean;
}

export function getGoldenDawnItemReaderState(
  item: GoldenDawnConceptBlogItem,
  requestedPage: number = 1
): GoldenDawnEditorialReaderState {
  const pages = getGoldenDawnItemPagesList(item);
  const safePages =
    pages.length > 0 ? pages : [item.description.trim() || item.title];
  const totalPages = safePages.length;
  const currentPage = Math.min(
    Math.max(1, Math.floor(requestedPage || 1)),
    totalPages
  );
  const activeContent = safePages[currentPage - 1] || '';
  const lead = item.description.trim();
  const hasDistinctLead =
    Boolean(lead) &&
    safePages[0].trim() !== lead &&
    !safePages[0].includes(lead);

  return {
    pages: safePages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: splitEditorialParagraphs(activeContent),
    excerpt: splitEditorialParagraphs(lead || safePages[0])[0] || item.category,
    hasDistinctLead,
  };
}

export interface EnergiEmasEditorialReaderState {
  pillarPages: string[];
  pillarParagraphs: string[];
  hasDistinctPillarLead: boolean;
  essayPages: string[];
  currentPage: number;
  totalPages: number;
  activeEssayContent: string;
  essayParagraphs: string[];
  hasDistinctEssayLead: boolean;
  excerpt: string;
}

export function getEnergiEmasPillarReaderState(
  pillar: GoldenDawnEnergiEmasPillar,
  requestedPage: number = 1
): EnergiEmasEditorialReaderState {
  const rawPillarPages = getEnergiEmasPagesList(pillar);
  const pillarPages =
    rawPillarPages.length > 0
      ? rawPillarPages
      : [pillar.description.trim() || pillar.title];
  const pillarLead = pillar.description.trim();
  const hasDistinctPillarLead =
    Boolean(pillarLead) &&
    pillarPages[0].trim() !== pillarLead &&
    !pillarPages[0].includes(pillarLead);
  const pillarParagraphs = pillarPages.flatMap(splitEditorialParagraphs);

  const rawEssayPages = getGoldenDawnItemPagesList(pillar.blogItem);
  const essayPages =
    rawEssayPages.length > 0
      ? rawEssayPages
      : [pillar.blogItem.description.trim() || pillar.blogItem.title];
  const totalPages = essayPages.length;
  const currentPage = Math.min(
    Math.max(1, Math.floor(requestedPage || 1)),
    totalPages
  );
  const activeEssayContent = essayPages[currentPage - 1] || '';
  const essayLead = pillar.blogItem.description.trim();
  const hasDistinctEssayLead =
    Boolean(essayLead) &&
    essayPages[0].trim() !== essayLead &&
    !essayPages[0].includes(essayLead);

  return {
    pillarPages,
    pillarParagraphs,
    hasDistinctPillarLead,
    essayPages,
    currentPage,
    totalPages,
    activeEssayContent,
    essayParagraphs: splitEditorialParagraphs(activeEssayContent),
    hasDistinctEssayLead,
    excerpt:
      splitEditorialParagraphs(pillarLead || pillarPages[0])[0] || pillar.subtitle,
  };
}

// ============================================================================
// DONATUR ABADI (ETERNAL DONORS) · SUBMENU & HALAMAN WEB TERPISAH
// ============================================================================

export type DonaturAbadiSubmenuId =
  | 'profil-donatur'
  | 'donatur-naskah'
  | 'penutup';

export interface DonaturAbadiSubmenuItem {
  id: DonaturAbadiSubmenuId;
  code: string;
  label: string;
  englishLabel: string;
  pageTitle: string;
  subtitle: string;
  isSeparatePage: boolean;
}

export const DONATUR_ABADI_SUBMENU: DonaturAbadiSubmenuItem[] = [
  {
    id: 'profil-donatur',
    code: 'DA-01',
    label: 'Riwayat Dana Abadi',
    englishLabel: 'Endowment History',
    pageTitle: 'Profil Donatur',
    subtitle: 'Riwayat Dana Abadi (Endowment History) · Halaman "Profil Donatur"',
    isSeparatePage: true,
  },
  {
    id: 'donatur-naskah',
    code: 'DA-02',
    label: 'Riwayat Naskah',
    englishLabel: 'Manuscript History',
    pageTitle: 'Donatur Naskah',
    subtitle: 'Riwayat Naskah (Manuscript History) · Halaman "Donatur Naskah"',
    isSeparatePage: true,
  },
  {
    id: 'penutup',
    code: 'DA-03',
    label: 'Penutup',
    englishLabel: 'Closing Tribute',
    pageTitle: 'Penutup · Penjaga Gerbang Lentera Esoteris',
    subtitle: 'Ucapan terima kasih kepada para penjaga gerbang lentera esoteris',
    isSeparatePage: true,
  },
];

export type DonorEndowmentTier =
  | 'Pelindung Utama Lentera'
  | 'Wali Dana Abadi'
  | 'Penyokong Gerbang';

export interface EternalEndowmentDonor {
  id: number;
  code: string;
  name: string;
  titleRole: string;
  tier: DonorEndowmentTier;
  endowmentFund: string;
  endowmentYear: string;
  legacyContribution: string;
  biography: string;
  pages?: string[];
  motto: string;
  milestones: string[];
  portrait: string;
}

export function getEndowmentDonorPagesList(
  donor: EternalEndowmentDonor
): string[] {
  return normalizePagesList(donor.pages, donor.biography);
}

export const ETERNAL_ENDOWMENT_DONORS: EternalEndowmentDonor[] = [
  {
    id: 501,
    code: 'DA-END-01.TBI.MMXXVI',
    name: 'K. V. Alistair & Keluarga',
    titleRole: 'Pelindung Pendiri · Pembina Ruang Baca Utama',
    tier: 'Pelindung Utama Lentera',
    endowmentFund: 'Dana Abadi Konservasi Pustaka & Manuskrip Klasik',
    endowmentYear: '2024 – Abadi',
    legacyContribution: 'Wakaf Abadi Infrastruktur Literasi & Beasiswa Riset 100 Tahun',
    biography:
      'Memprakarsai pembentukan dana abadi inti Sanctum The Brothers Influence guna menjamin perawatan manuskrip kuno, digitalisasi arsip Codex, serta akses terbuka bagi peneliti lintas generasi.',
    motto:
      'Cahaya ilmu tidak pernah berkurang ketika dibagikan; ia berlipat ganda setiap kali menemukan akal yang jernih.',
    milestones: [
      '2024: Pembentukan Piagam Dana Abadi Lentera Pertama untuk ruang baca Sanctum.',
      '2025: Perluasan dukungan digitalisasi arsip Peta Sephirot dan Kapsul Waktu.',
      '2026: Pendirian Kursi Riset Abadi Hermeneutika & Filsafat Kesadaran.',
    ],
    portrait: ASSET_IMAGES.profil,
  },
  {
    id: 502,
    code: 'DA-END-02.TBI.MMXXVI',
    name: 'Dr. H. L. Vance',
    titleRole: 'Wali Keilmuan · Kurator Dana Riset Esoteris',
    tier: 'Pelindung Utama Lentera',
    endowmentFund: 'Dana Abadi Penerbitan Codex & Golden Dawn',
    endowmentYear: '2025 – Abadi',
    legacyContribution: 'Endowment Seri Kajian 100 Halaman PDF & Media Edukasi',
    biography:
      'Akademisi dan kolektor literatur filsafat komparatif yang mendedikasikan dana abadi untuk penerbitan berkala materi konsep blog, riset etika kepemimpinan, serta seri media pembelajaran.',
    motto:
      'Disiplin intelektual adalah persembahan paling tulus bagi kelangsungan peradaban.',
    milestones: [
      '2025: Penetapan Dana Abadi Penerbitan Codex I hingga Codex VI.',
      '2026: Pembiayaan penuh arsip Media Video Golden Dawn Seri 1–100.',
    ],
    portrait: ASSET_IMAGES.blogManuscript,
  },
  {
    id: 503,
    code: 'DA-END-03.TBI.MMXXVI',
    name: 'S. M. Sterling & Yayasan Cahaya Timur',
    titleRole: 'Wali Dana Abadi · Pembina Beasiswa Anggota',
    tier: 'Wali Dana Abadi',
    endowmentFund: 'Dana Abadi Beasiswa Pembelajar & Dialog Kebudayaan',
    endowmentYear: '2025 – Abadi',
    legacyContribution: 'Dana Abadi Simposium Tahunan & Akses Literatur Terbuka',
    biography:
      'Menyokong keberlanjutan beasiswa bagi penulis muda, penerjemah naskah klasik, dan peserta Program Kesadaran agar karya keilmuan bermutu tetap merdeka dari hambatan ekonomi.',
    motto:
      'Menjaga gerbang lentera berarti memastikan setiap pencari kebenaran memiliki pelita di tangannya.',
    milestones: [
      '2025: Peluncuran Dana Beasiswa Riset Nusantara & Klasik.',
      '2026: Dukungan berkelanjutan untuk Galeri Seni dan Konservasi Kertas Arsip.',
    ],
    portrait: ASSET_IMAGES.visimisi,
  },
  {
    id: 504,
    code: 'DA-END-04.TBI.MMXXVI',
    name: 'A. R. Brothers',
    titleRole: 'Penyokong Gerbang · Arsitek Katalog Literatur',
    tier: 'Penyokong Gerbang',
    endowmentFund: 'Dana Abadi Pemeliharaan Kapsul Waktu & Arsip Digital',
    endowmentYear: '2026 – Abadi',
    legacyContribution: 'Wakaf Abadi Sistem Katalog & Transmisi Pengetahuan Lintas Zaman',
    biography:
      'Berfokus pada ketahanan infrastruktur pengarsipan jangka panjang sehingga seluruh naskah, standar penyusunan ilmu, dan catatan refleksi Sanctum tetap lestari dan mudah ditelusuri.',
    motto:
      'Keteraturan arsip hari ini adalah jembatan kebijaksanaan bagi pembaca seratus tahun mendatang.',
    milestones: [
      '2026: Inisiasi Dana Pemeliharaan Sistem Kapsul Waktu & Katalog Terpadu.',
    ],
    portrait: ASSET_IMAGES.kesadaran,
  },
];

export type ManuscriptArchiveCategory =
  | 'Naskah Filsafat & Kosmologi'
  | 'Manuskrip Hermeneutika'
  | 'Arsip Geometri Sakral'
  | 'Catatan Golden Dawn';

export interface ManuscriptDonorEntry {
  id: number;
  accessionCode: string;
  manuscriptTitle: string;
  donorName: string;
  originEra: string;
  donatedDate: string;
  category: ManuscriptArchiveCategory;
  conditionStatus: string;
  provenanceSummary: string;
  restorationHistory: string[];
  coverImage: string;
  pages: string[];
  pdfTotalPages: number;
}

export const MANUSCRIPT_DONORS: ManuscriptDonorEntry[] = [
  {
    id: 601,
    accessionCode: 'MS-DA-01.TBI.MMXXVI',
    manuscriptTitle: 'Risalah Cahaya & Struktur Kosmos (Folio Klasik Berilustrasi)',
    donorName: 'K. V. Alistair',
    originEra: 'Abad ke-18 · Edisi Koleksi Pribadi',
    donatedDate: '12 Januari 2025',
    category: 'Naskah Filsafat & Kosmologi',
    conditionStatus: 'Terkonservasi & Didigitalisasi Penuh',
    provenanceSummary:
      'Diwariskan lintas tiga generasi pengumpul naskah filsafat sebelum diserahkan secara abadi ke Sanctum The Brothers Influence untuk dikaji terbuka oleh para peneliti dan anggota.',
    restorationHistory: [
      'Februari 2025: Pembersihan serat kertas dan stabilisasi tinta mineral di ruang konservasi TBI.',
      'Mei 2025: Pemindaian resolusi arsip dan penyusunan indeks transliterasi 100 halaman.',
    ],
    coverImage: ASSET_IMAGES.blogCosmos,
    pages: [
      'Halaman 1 dari 100 (Donatur Naskah · MS-DA-01): Naskah "Risalah Cahaya & Struktur Kosmos" dihibahkan oleh K. V. Alistair sebagai bagian dari ikrar pelestarian literatur kosmologi klasik di Sanctum TBI.',
      'Halaman 2 dari 100 (Donatur Naskah · MS-DA-01): Catatan pinggir pada folio awal memaparkan korelasi antara ketertiban hukum alam dengan kejernihan akal budi manusia.',
      'Halaman 3 dari 100 (Donatur Naskah · MS-DA-01): Salinan terjemahan dan komentar kuratorial memastikan manuskrip ini dapat dipelajari lintas generasi tanpa merusak lembaran asli.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 602,
    accessionCode: 'MS-DA-02.TBI.MMXXVI',
    manuscriptTitle: 'Kodeks Hermeneutika Aksara & Simbol (Jilid Anotasi Tangan)',
    donorName: 'Dr. H. L. Vance',
    originEra: 'Awal Abad ke-19 · Koleksi Universitas Eropa Tengah',
    donatedDate: '28 April 2025',
    category: 'Manuskrip Hermeneutika',
    conditionStatus: 'Terjilid Ulang dengan Standar Arsip',
    provenanceSummary:
      'Manuskrip langka berisi metode penafsiran teks filosofis dan catatan perbandingan simbol-simbol tradisi kebijaksanaan Timur serta Barat.',
    restorationHistory: [
      'Juni 2025: Penguatan punggung jilid kulit bebas asam dan pengindeksan bab tematik.',
      'September 2025: Penerbitan edisi baca digital 100 halaman untuk anggota Sanctum.',
    ],
    coverImage: ASSET_IMAGES.blogManuscript,
    pages: [
      'Halaman 1 dari 100 (Donatur Naskah · MS-DA-02): Dihibahkan oleh Dr. H. L. Vance, naskah ini menjabarkan disiplin membaca teks simbolis secara objektif, historis, dan reflektif.',
      'Halaman 2 dari 100 (Donatur Naskah · MS-DA-02): Setiap glosarium istilah disusun sistematis agar pembaca terhindar dari spekulasi tanpa dasar.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 603,
    accessionCode: 'MS-DA-03.TBI.MMXXVI',
    manuscriptTitle: 'Traktat Geometri Sakral & Proporsi Harmoni',
    donorName: 'S. M. Sterling',
    originEra: 'Tahun 1894 · Edisi Litografi Terbatas',
    donatedDate: '19 Agustus 2025',
    category: 'Arsip Geometri Sakral',
    conditionStatus: 'Pelat Diagram Lengkap & Terjaga',
    provenanceSummary:
      'Memuat 36 diagram proporsi geometris, rasio emas arsitektural, dan skema keterhubungan simpul pengetahuan yang menjadi rujukan awal penyusunan Galeri Seni & Peta Sephirot.',
    restorationHistory: [
      'Oktober 2025: Kalibrasi ulang pelat diagram dan penyimpanan dalam kapsul pengatur kelembapan.',
    ],
    coverImage: ASSET_IMAGES.kesadaran,
    pages: [
      'Halaman 1 dari 100 (Donatur Naskah · MS-DA-03): Donasi naskah oleh S. M. Sterling ini menjadi fondasi visual bagi kajian geometri sakral di The Brothers Influence.',
      'Halaman 2 dari 100 (Donatur Naskah · MS-DA-03): Proporsi emas dipaparkan sebagai bahasa universal keteraturan bentuk dan kejernihan pikiran.',
    ],
    pdfTotalPages: 100,
  },
  {
    id: 604,
    accessionCode: 'MS-DA-04.TBI.MMXXVI',
    manuscriptTitle: 'Buku Catatan Fajar Emas: 2 Persimpangan & Matriks Kebijaksanaan',
    donorName: 'A. R. Brothers',
    originEra: 'Koleksi Arsip Awal TBI · 2024',
    donatedDate: '04 Februari 2026',
    category: 'Catatan Golden Dawn',
    conditionStatus: 'Arsip Primer Sanctum · Tersedia Penuh',
    provenanceSummary:
      'Kumpulan manuskrip tulisan tangan dan sketsa konseptual mengenai sintesis Energi Emas—2 Persimpangan, Kemuliaan Independen, dan Matriks Pertempuran.',
    restorationHistory: [
      'Maret 2026: Kodifikasi penuh ke dalam arsip Donatur Abadi dan integrasi dengan modul Golden Dawn.',
    ],
    coverImage: ASSET_IMAGES.profil,
    pages: [
      'Halaman 1 dari 100 (Donatur Naskah · MS-DA-04): Naskah primer yang diserahkan oleh A. R. Brothers ini merekam perumusan awal prinsip Energi Emas di Sanctum TBI.',
      'Halaman 2 dari 100 (Donatur Naskah · MS-DA-04): Menjelaskan bagaimana keteguhan batin di titik 2 Persimpangan melahirkan Kemuliaan Independen dan strategi Matriks Pertempuran.',
    ],
    pdfTotalPages: 100,
  },
];

export const PENJAGA_GERBANG_CLOSING = {
  code: 'DA-PENUTUP.TBI.MMXXVI',
  eyebrow: 'Penutup · Penghormatan Abadi Sanctum',
  title: 'Ucapan Terima Kasih kepada Para Penjaga Gerbang Lentera Esoteris',
  subtitle:
    'Penghormatan terdalam bagi para Donatur Abadi, Wali Dana Abadi, dan Donatur Naskah yang menjaga nyala pelita kebijaksanaan tetap menyala lintas zaman.',
  dedicationQuote:
    '“Lentera pengetahuan tidak menyala dengan sendirinya; ia hidup karena ketulusan para penjaga gerbang yang merawat sumbunya dalam sunyi, memelihara naskah-naskah agung, dan mewariskannya kepada generasi pencari kebenaran.”',
  tributeParagraphs: [
    'Dengan penuh rasa hormat dan syukur yang mendalam, Dewan Pendiri serta seluruh komunitas pembaca The Brothers Influence menyampaikan ucapan terima kasih setinggi-tingginya kepada para Penjaga Gerbang Lentera Esoteris—mereka yang telah mengikhlaskan dana abadi, naskah langka, serta dedikasi intelektual demi tegaknya Sanctum ini.',
    'Melalui Riwayat Dana Abadi yang tercatat dalam Profil Donatur dan Riwayat Naskah yang terhimpun dalam Donatur Naskah, setiap kontribusi bukan sekadar catatan administratif, melainkan ikrar peradaban agar cahaya literasi, kejernihan berpikir, dan kedalaman kesadaran esoteris tetap terbuka bagi siapa pun yang datang mengetuk gerbang pengetahuan dengan niat murni.',
    'Semoga pelita yang telah Tuan dan Puan nyalakan senantiasa menjadi warisan kemuliaan independen yang tak lekang oleh waktu, menerangi jalan para penuntut ilmu dari satu abad ke abad berikutnya.',
  ],
  honoredGatekeepers: [
    {
      role: 'Penjaga Gerbang Utama · Dana Abadi & Pustaka',
      names: 'K. V. Alistair & Keluarga · Dr. H. L. Vance',
      tribute: 'Merawat fondasi dana abadi penelitian dan kodifikasi manuskrip primer.',
    },
    {
      role: 'Penjaga Lentera Beasiswa & Konservasi Naskah',
      names: 'S. M. Sterling & Yayasan Cahaya Timur',
      tribute: 'Menjamin keberlanjutan beasiswa pembelajar serta pelestarian arsip geometri sakral.',
    },
    {
      role: 'Penjaga Gerbang Transmisi & Katalog Abadi',
      names: 'A. R. Brothers & Seluruh Kontributor Naskah Sanctum',
      tribute: 'Menyatukan riwayat naskah lintas masa agar tetap utuh dan mudah diakses.',
    },
  ],
};

export function filterEndowmentDonors(
  donors: EternalEndowmentDonor[],
  query: string,
  tier: 'Semua' | DonorEndowmentTier
): EternalEndowmentDonor[] {
  const q = query.trim().toLowerCase();
  return donors.filter((donor) => {
    const matchesTier = tier === 'Semua' || donor.tier === tier;
    const matchesQuery =
      !q ||
      donor.name.toLowerCase().includes(q) ||
      donor.endowmentFund.toLowerCase().includes(q) ||
      donor.legacyContribution.toLowerCase().includes(q) ||
      donor.titleRole.toLowerCase().includes(q);
    return matchesTier && matchesQuery;
  });
}

export function filterManuscriptDonors(
  manuscripts: ManuscriptDonorEntry[],
  query: string,
  category: 'Semua' | ManuscriptArchiveCategory
): ManuscriptDonorEntry[] {
  const q = query.trim().toLowerCase();
  return manuscripts.filter((item) => {
    const matchesCat = category === 'Semua' || item.category === category;
    const matchesQuery =
      !q ||
      item.manuscriptTitle.toLowerCase().includes(q) ||
      item.donorName.toLowerCase().includes(q) ||
      item.accessionCode.toLowerCase().includes(q) ||
      item.provenanceSummary.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });
}

export function getManuscriptDonorPagesList(
  entry: ManuscriptDonorEntry
): string[] {
  return normalizePagesList(entry.pages, entry.provenanceSummary);
}

export function getDonaturManuscriptPdfPageContent(
  entry: ManuscriptDonorEntry,
  pageNumber: number
): {
  currentPage: number;
  totalPages: number;
  heading: string;
  body: string;
  footnote: string;
} {
  const pagesList = getManuscriptDonorPagesList(entry);
  const totalPages = Math.max(1, entry.pdfTotalPages || 100, pagesList.length);
  const currentPage = Math.min(Math.max(1, pageNumber), totalPages);

  if (currentPage <= pagesList.length) {
    return {
      currentPage,
      totalPages,
      heading: `Halaman PDF ${currentPage} dari ${totalPages} · ${entry.manuscriptTitle}`,
      body: pagesList[currentPage - 1],
      footnote: `Riwayat Naskah Donatur Abadi · Kode: ${entry.accessionCode} · Donatur: ${entry.donorName} · Halaman ${currentPage} dari ${totalPages}`,
    };
  }

  return {
    currentPage,
    totalPages,
    heading: `Halaman PDF ${currentPage} dari ${totalPages} · Transkrip Arsip ${entry.accessionCode}`,
    body: `Pada Halaman PDF ${currentPage} dari ${totalPages} dalam naskah "${entry.manuscriptTitle}" yang dihibahkan oleh ${entry.donorName}, dewan kurator menyajikan salinan folio, catatan perbandingan filologis, dan pengawasan konservasi abadi di Sanctum The Brothers Influence.`,
    footnote: `Riwayat Naskah Donatur Abadi · Kode: ${entry.accessionCode} · Donatur: ${entry.donorName} · Halaman ${currentPage} dari ${totalPages}`,
  };
}

export interface EndowmentDonorEditorialReaderState {
  pages: string[];
  currentPage: number;
  totalPages: number;
  activeContent: string;
  paragraphs: string[];
  hasDistinctLead: boolean;
  excerpt: string;
}

export function getEndowmentDonorReaderState(
  donor: EternalEndowmentDonor,
  requestedPage: number = 1
): EndowmentDonorEditorialReaderState {
  const rawPages = getEndowmentDonorPagesList(donor);
  const pages =
    rawPages.length > 0
      ? rawPages
      : [donor.biography.trim() || donor.legacyContribution || donor.name];
  const totalPages = pages.length;
  const currentPage = Math.min(
    Math.max(1, Math.floor(requestedPage || 1)),
    totalPages
  );
  const activeContent = pages[currentPage - 1] || '';
  const lead = donor.biography.trim();
  const hasDistinctLead =
    Boolean(lead) &&
    pages[0].trim() !== lead &&
    !pages[0].includes(lead);

  return {
    pages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: splitEditorialParagraphs(activeContent),
    hasDistinctLead,
    excerpt:
      splitEditorialParagraphs(lead || pages[0])[0] ||
      donor.legacyContribution ||
      donor.motto,
  };
}

export interface ManuscriptEditorialReaderState {
  pages: string[];
  currentPage: number;
  totalPages: number;
  activeContent: string;
  paragraphs: string[];
  hasDistinctLead: boolean;
  excerpt: string;
}

export function getManuscriptDonorReaderState(
  entry: ManuscriptDonorEntry,
  requestedPage: number = 1
): ManuscriptEditorialReaderState {
  const rawPages = getManuscriptDonorPagesList(entry);
  const pages =
    rawPages.length > 0
      ? rawPages
      : [entry.provenanceSummary.trim() || entry.manuscriptTitle];
  const totalPages = pages.length;
  const currentPage = Math.min(
    Math.max(1, Math.floor(requestedPage || 1)),
    totalPages
  );
  const activeContent = pages[currentPage - 1] || '';
  const lead = entry.provenanceSummary.trim();
  const hasDistinctLead =
    Boolean(lead) &&
    pages[0].trim() !== lead &&
    !pages[0].includes(lead);

  return {
    pages,
    currentPage,
    totalPages,
    activeContent,
    paragraphs: splitEditorialParagraphs(activeContent),
    hasDistinctLead,
    excerpt:
      splitEditorialParagraphs(lead || pages[0])[0] || entry.conditionStatus,
  };
}

// ============================================================================
// DASBOR PENDIRI TERPADU · KONTROL PENUH TAMBAH, EDIT & HAPUS SEMUA MODUL
// ============================================================================

export type FounderAdminTab =
  | 'keterhubungan'
  | 'warna'
  | 'huruf'
  | 'kelola-semua'
  | 'beranda'
  | 'codex'
  | 'kapsul'
  | 'golden-dawn'
  | 'donatur'
  | 'member-invite';

export interface MemberDirectoryEntry {
  email: string;
  full_name: string;
  phone_number: string;
  activated_at: string;
}

export interface ClosingTributeGatekeeper {
  role: string;
  names: string;
  tribute: string;
}

export interface ClosingTributeData {
  code: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  dedicationQuote: string;
  tributeParagraphs: string[];
  honoredGatekeepers: ClosingTributeGatekeeper[];
}

export type ReorderDirection = 'up' | 'down';

export function moveArrayItem<T>(
  items: T[],
  index: number,
  direction: ReorderDirection
): T[] {
  if (index < 0 || index >= items.length) return items;
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= items.length) return items;
  const next = [...items];
  const temp = next[index];
  next[index] = next[targetIndex];
  next[targetIndex] = temp;
  return next;
}

export function moveMatchingArrayItem<T>(
  items: T[],
  isTarget: (item: T) => boolean,
  direction: ReorderDirection,
  filterGroup?: (item: T) => boolean
): T[] {
  const indexedMatches = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => (filterGroup ? filterGroup(item) : true));

  const pos = indexedMatches.findIndex(({ item }) => isTarget(item));
  if (pos === -1) return items;

  const adjacentPos = direction === 'up' ? pos - 1 : pos + 1;
  if (adjacentPos < 0 || adjacentPos >= indexedMatches.length) return items;

  const fromIdx = indexedMatches[pos].idx;
  const toIdx = indexedMatches[adjacentPos].idx;
  const next = [...items];
  const temp = next[fromIdx];
  next[fromIdx] = next[toIdx];
  next[toIdx] = temp;
  return next;
}

export interface GoldenDawnVideoRegistry {
  overrides: Record<number, GoldenDawnVideoItem>;
  deletedEpisodes: number[];
  extraEpisodes: GoldenDawnVideoItem[];
  orderedEpisodes?: number[];
}

export const DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY: GoldenDawnVideoRegistry = {
  overrides: {},
  deletedEpisodes: [],
  extraEpisodes: [],
};

export function upsertLibraryBook(
  books: LibraryBook[],
  input: {
    editId?: number | null;
    title: string;
    author: string;
    category: string;
    year: string;
    accession?: string;
  },
  nowId: number = Date.now()
):
  | { ok: true; books: LibraryBook[]; saved: LibraryBook; isUpdate: boolean }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const author = input.author.trim();
  const category = input.category.trim();
  const year = input.year.trim() || String(new Date().getFullYear());

  if (!title || !author || !category) {
    return {
      ok: false,
      error: 'Judul buku, penulis, dan kategori wajib diisi.',
    };
  }

  if (input.editId !== undefined && input.editId !== null) {
    const exists = books.some((b) => b.id === input.editId);
    if (exists) {
      let updatedItem!: LibraryBook;
      const updated = books.map((b) => {
        if (b.id !== input.editId) return b;
        updatedItem = {
          ...b,
          title,
          author,
          category,
          year,
          accession: input.accession?.trim() || b.accession,
        };
        return updatedItem;
      });
      return { ok: true, books: updated, saved: updatedItem, isUpdate: true };
    }
  }

  const nextNum = String(books.length + 1).padStart(2, '0');
  const saved: LibraryBook = {
    id: nowId,
    title,
    author,
    category,
    year,
    accession: input.accession?.trim() || `ACC.TBI.${year}.${nextNum}`,
  };
  return { ok: true, books: [saved, ...books], saved, isUpdate: false };
}

export function deleteLibraryBookById(
  books: LibraryBook[],
  id: number
): LibraryBook[] {
  return books.filter((b) => b.id !== id);
}

export function updateCodexVolume(
  volumes: CodexVolume[],
  volumeId: CodexVolumeId,
  patch: {
    title: string;
    subtitle: string;
    orbitDomain: string;
    accession: string;
    image: string;
    summary: string;
    pages?: string[];
    axioms: string[];
    chapters: CodexChapter[];
    memberGuide: string;
  }
):
  | { ok: true; volumes: CodexVolume[]; updated: CodexVolume }
  | { ok: false; error: string } {
  const title = patch.title.trim();
  const subtitle = patch.subtitle.trim();
  const summary = patch.summary.trim();
  if (!title || !subtitle || !summary) {
    return {
      ok: false,
      error: 'Judul, subjudul, dan ringkasan Volume Codex wajib diisi.',
    };
  }
  const cleanAxioms = patch.axioms.map((a) => a.trim()).filter(Boolean);
  const normalizedExplicitPages = normalizePagesList(patch.pages);
  const rawChapters: CodexChapter[] =
    normalizedExplicitPages.length > 0
      ? normalizedExplicitPages.map((pageText, idx) => {
          const existingCh = patch.chapters[idx];
          const paragraphs = pageText
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean);
          return {
            number:
              existingCh?.number?.trim() ||
              `Halaman ${String(idx + 1).padStart(2, '0')}`,
            title: existingCh?.title?.trim() || `Halaman Lanjutan ${idx + 1}`,
            readingTime: existingCh?.readingTime?.trim() || '8 menit',
            paragraphs: paragraphs.length > 0 ? paragraphs : [pageText],
          };
        })
      : patch.chapters;

  const cleanChapters = rawChapters
    .map((ch, idx) => ({
      number: ch.number.trim() || `Halaman ${String(idx + 1).padStart(2, '0')}`,
      title: ch.title.trim() || `Bagian ${idx + 1}`,
      readingTime: ch.readingTime.trim() || '8 menit',
      paragraphs: ch.paragraphs.map((p) => p.trim()).filter(Boolean),
    }))
    .filter((ch) => ch.paragraphs.length > 0);

  if (cleanChapters.length === 0) {
    return {
      ok: false,
      error: 'Minimal harus terdapat satu halaman materi dengan paragraf aktif.',
    };
  }

  const syncedPages = cleanChapters.map((ch) => ch.paragraphs.join('\n\n'));

  let updatedVol: CodexVolume | null = null;
  const next = volumes.map((vol) => {
    if (vol.id !== volumeId) return vol;
    updatedVol = {
      ...vol,
      title,
      subtitle,
      orbitDomain: patch.orbitDomain.trim() || vol.orbitDomain,
      accession: patch.accession.trim() || vol.accession,
      image: patch.image.trim() || vol.image,
      summary,
      pages: syncedPages,
      axioms: cleanAxioms.length > 0 ? cleanAxioms : vol.axioms,
      chapters: cleanChapters,
      memberGuide: patch.memberGuide.trim() || vol.memberGuide,
    };
    return updatedVol;
  });

  if (!updatedVol) {
    return { ok: false, error: 'Volume Codex tidak ditemukan.' };
  }
  return { ok: true, volumes: next, updated: updatedVol };
}

export function upsertCodexBlogEntry(
  entries: CodexBlogEntry[],
  input: {
    editId?: number | null;
    codexCode: string;
    title: string;
    author: string;
    image: string;
    content: string;
    pages?: string[];
  },
  dateStr: string,
  nowId: number = Date.now()
):
  | { ok: true; entries: CodexBlogEntry[]; saved: CodexBlogEntry; isUpdate: boolean }
  | { ok: false; error: string } {
  const codexCode = input.codexCode.trim();
  const title = input.title.trim();
  const author = input.author.trim();
  const image = input.image.trim();
  const cleanPages = normalizePagesList(input.pages, input.content);
  const content = cleanPages[0] || '';

  if (!codexCode || !title || !author || !image || !content) {
    return {
      ok: false,
      error: 'Seluruh kolom anotasi Rak Blog Codex wajib diisi.',
    };
  }

  if (input.editId !== undefined && input.editId !== null) {
    const exists = entries.some((e) => e.id === input.editId);
    if (exists) {
      let savedItem!: CodexBlogEntry;
      const next = entries.map((e) => {
        if (e.id !== input.editId) return e;
        savedItem = {
          ...e,
          codexCode,
          title,
          author,
          image,
          content,
          pages: cleanPages,
          date: dateStr,
        };
        return savedItem;
      });
      return { ok: true, entries: next, saved: savedItem, isUpdate: true };
    }
  }

  const saved: CodexBlogEntry = {
    id: nowId,
    codexCode,
    title,
    author,
    date: dateStr,
    image,
    content,
    pages: cleanPages,
  };
  return { ok: true, entries: [saved, ...entries], saved, isUpdate: false };
}

export function deleteCodexBlogById(
  entries: CodexBlogEntry[],
  id: number
): CodexBlogEntry[] {
  return entries.filter((e) => e.id !== id);
}

export function upsertKapsulFeature(
  features: KapsulWaktuFeatureDoc[],
  input: {
    editId?: string | null;
    label: string;
    standardKey: string;
    title: string;
    subtitle: string;
    image: string;
    description: string;
    keyPoints: string[];
    pdfDocumentCode: string;
    pdfTotalPages: number;
    pdfOpeningPages: string[];
    pages?: string[];
    isConceptualBlog?: boolean;
    blogCategoryLabel?: string;
    blogAuthor?: string;
    blogDate?: string;
  },
  nowSuffix: number = Date.now()
):
  | { ok: true; features: KapsulWaktuFeatureDoc[]; saved: KapsulWaktuFeatureDoc; isUpdate: boolean }
  | { ok: false; error: string } {
  const label = input.label.trim();
  const title = input.title.trim();
  const description = input.description.trim();
  if (!label || !title || !description) {
    return {
      ok: false,
      error: 'Label, judul, dan deskripsi Kapsul Waktu wajib diisi.',
    };
  }
  const cleanPoints = input.keyPoints.map((p) => p.trim()).filter(Boolean);
  const cleanPages = normalizePagesList(
    input.pages && input.pages.some((p) => p.trim())
      ? input.pages
      : input.pdfOpeningPages
  );
  const totalPages = Math.max(
    Math.min(Math.max(1, Math.floor(input.pdfTotalPages || 100)), 500),
    cleanPages.length
  );

  if (input.editId) {
    const exists = features.some((f) => f.id === input.editId);
    if (exists) {
      let savedItem!: KapsulWaktuFeatureDoc;
      const next = features.map((f) => {
        if (f.id !== input.editId) return f;
        const resolvedPages =
          cleanPages.length > 0 ? cleanPages : getKapsulFeaturePagesList(f);
        savedItem = {
          ...f,
          label,
          standardKey: input.standardKey.trim() || f.standardKey,
          title,
          subtitle: input.subtitle.trim() || f.subtitle,
          image: input.image.trim() || f.image,
          description,
          keyPoints: cleanPoints.length > 0 ? cleanPoints : f.keyPoints,
          pdfDocumentCode: input.pdfDocumentCode.trim() || f.pdfDocumentCode,
          pdfTotalPages: totalPages,
          pdfOpeningPages: resolvedPages,
          pages: resolvedPages,
          isConceptualBlog: input.isConceptualBlog ?? f.isConceptualBlog,
          blogCategoryLabel: input.blogCategoryLabel?.trim() || f.blogCategoryLabel,
          blogAuthor: input.blogAuthor?.trim() || f.blogAuthor,
          blogDate: input.blogDate?.trim() || f.blogDate,
        };
        return savedItem;
      });
      return { ok: true, features: next, saved: savedItem, isUpdate: true };
    }
  }

  const initialPages =
    cleanPages.length > 0
      ? cleanPages
      : [`Halaman 1 dari ${totalPages} (Baca Blog · ${label}): ${description}`];
  const saved: KapsulWaktuFeatureDoc = {
    id: `kw-custom-${nowSuffix}`,
    label,
    standardKey: input.standardKey.trim() || `KONSEPTUAL BLOG · STD-KW-${features.length + 1}`,
    title,
    subtitle: input.subtitle.trim() || 'Konseptual Blog · Baca Blog · Halaman PDF: Halaman 1 dari 100',
    image: input.image.trim() || ASSET_IMAGES.blogManuscript,
    description,
    keyPoints:
      cleanPoints.length > 0
        ? cleanPoints
        : ['Dokumentasi Konseptual Blog terhubung dengan Kunci Standardisasi TBI.'],
    pdfDocumentCode: input.pdfDocumentCode.trim() || `PDF-KW-${features.length + 1}.TBI.MMXXVI`,
    pdfTotalPages: totalPages,
    pdfOpeningPages: initialPages,
    pages: initialPages,
    isConceptualBlog: input.isConceptualBlog ?? true,
    blogCategoryLabel: input.blogCategoryLabel?.trim() || `Konseptual Blog · ${label}`,
    blogAuthor: input.blogAuthor?.trim() || 'Dewan Pendiri TBI',
    blogDate: input.blogDate?.trim() || '2026',
  };

  return { ok: true, features: [...features, saved], saved, isUpdate: false };
}

export function deleteKapsulFeatureById(
  features: KapsulWaktuFeatureDoc[],
  id: string
): KapsulWaktuFeatureDoc[] {
  return features.filter((f) => f.id !== id);
}

export function upsertGaleriArtwork(
  artworks: GaleriSeniArtwork[],
  input: {
    editId?: number | null;
    title: string;
    image: string;
    description: string;
    medium: string;
    archiveCode: string;
    author: string;
    pages: string[];
    pdfTotalPages?: number;
  },
  dateStr: string,
  nowId: number = Date.now()
):
  | { ok: true; artworks: GaleriSeniArtwork[]; saved: GaleriSeniArtwork; isUpdate: boolean }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const description = input.description.trim();
  if (!title || !description) {
    return {
      ok: false,
      error: 'Judul karya dan deskripsi Galeri Seni wajib diisi.',
    };
  }
  const cleanPages = normalizePagesList(input.pages);
  const totalPages = Math.max(
    Math.min(Math.max(1, input.pdfTotalPages || 100), 500),
    cleanPages.length
  );

  if (input.editId !== undefined && input.editId !== null) {
    const exists = artworks.some((a) => a.id === input.editId);
    if (exists) {
      let savedItem!: GaleriSeniArtwork;
      const next = artworks.map((a) => {
        if (a.id !== input.editId) return a;
        savedItem = {
          ...a,
          title,
          image: input.image.trim() || a.image,
          description,
          medium: input.medium.trim() || a.medium,
          archiveCode: input.archiveCode.trim() || a.archiveCode,
          author: input.author.trim() || a.author,
          date: dateStr,
          pages: cleanPages.length > 0 ? cleanPages : a.pages,
          pdfTotalPages: totalPages,
        };
        return savedItem;
      });
      return { ok: true, artworks: next, saved: savedItem, isUpdate: true };
    }
  }

  const nextTotal = artworks.length + 1;
  const pad = String(nextTotal).padStart(2, '0');
  const saved: GaleriSeniArtwork = {
    id: nowId,
    scrollOrder: `Gambar ${pad} / ${pad}`,
    blogNumberLabel: `Blog ${pad} / ${pad}`,
    title,
    image: input.image.trim() || ASSET_IMAGES.blogCosmos,
    description,
    medium: input.medium.trim() || 'Arsip Kuratorial Digital TBI',
    archiveCode: input.archiveCode.trim() || `ART-GS-${pad}.TBI`,
    author: input.author.trim() || 'Kurator Galeri TBI',
    date: dateStr,
    pdfTotalPages: totalPages,
    pages:
      cleanPages.length > 0
        ? cleanPages
        : [`Halaman 1 dari ${totalPages} (Baca Blog · ${title}): ${description}`],
  };

  return { ok: true, artworks: [...artworks, saved], saved, isUpdate: false };
}

export function deleteGaleriArtworkById(
  artworks: GaleriSeniArtwork[],
  id: number
): GaleriSeniArtwork[] {
  return artworks.filter((a) => a.id !== id);
}

export function upsertSephirotBlog(
  blogs: SephirotBlogEntry[],
  input: {
    editId?: number | null;
    code: string;
    sephirotScope: string;
    pillar: string;
    esotericMeaning: string;
    title: string;
    author: string;
    image: string;
    summary: string;
    pages: string[];
    pdfTotalPages?: number;
  },
  dateStr: string,
  nowId: number = Date.now()
):
  | { ok: true; blogs: SephirotBlogEntry[]; saved: SephirotBlogEntry; isUpdate: boolean }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const summary = input.summary.trim();
  if (!title || !summary) {
    return {
      ok: false,
      error: 'Judul dan ringkasan Blog Peta Sephirot wajib diisi.',
    };
  }
  const cleanPages = normalizePagesList(input.pages);
  const totalPages = Math.max(
    Math.min(Math.max(1, input.pdfTotalPages || 100), 500),
    cleanPages.length
  );

  if (input.editId !== undefined && input.editId !== null) {
    const exists = blogs.some((b) => b.id === input.editId);
    if (exists) {
      let savedItem!: SephirotBlogEntry;
      const next = blogs.map((b) => {
        if (b.id !== input.editId) return b;
        savedItem = {
          ...b,
          code: input.code.trim() || b.code,
          sephirotScope: input.sephirotScope.trim() || b.sephirotScope,
          pillar: input.pillar.trim() || b.pillar,
          esotericMeaning: input.esotericMeaning.trim() || b.esotericMeaning,
          title,
          author: input.author.trim() || b.author,
          date: dateStr,
          image: input.image.trim() || b.image,
          summary,
          pages: cleanPages.length > 0 ? cleanPages : b.pages,
          pdfTotalPages: totalPages,
        };
        return savedItem;
      });
      return { ok: true, blogs: next, saved: savedItem, isUpdate: true };
    }
  }

  const nextTotal = blogs.length + 1;
  const pad = String(nextTotal).padStart(2, '0');
  const saved: SephirotBlogEntry = {
    id: nowId,
    code: input.code.trim() || `BLOG-SEP-${pad}.TBI.MMXXVI`,
    blogNumberLabel: `Blog ${pad} / ${pad}`,
    sephirotScope: input.sephirotScope.trim() || 'Kajian Sephirot Lanjutan',
    pillar: input.pillar.trim() || 'Pilar Tengah (Keseimbangan)',
    esotericMeaning:
      input.esotericMeaning.trim() ||
      'Keseimbangan niat murni, akal metodis, dan manifestasi peradaban.',
    title,
    author: input.author.trim() || 'Dewan Esoteris TBI',
    date: dateStr,
    image: input.image.trim() || ASSET_IMAGES.blogCosmos,
    summary,
    pages:
      cleanPages.length > 0
        ? cleanPages
        : [`Halaman 1 dari ${totalPages} (Baca Blog · ${title}): ${summary}`],
    pdfTotalPages: totalPages,
  };
  return { ok: true, blogs: [...blogs, saved], saved, isUpdate: false };
}

export function deleteSephirotBlogById(
  blogs: SephirotBlogEntry[],
  id: number
): SephirotBlogEntry[] {
  return blogs.filter((b) => b.id !== id);
}

export function upsertWebRefleksiArticle(
  articles: WebRefleksiArticle[],
  input: {
    editId?: number | null;
    code: string;
    title: string;
    subtitle: string;
    author: string;
    image: string;
    summary: string;
    pages: string[];
    pdfTotalPages?: number;
  },
  dateStr: string,
  nowId: number = Date.now()
):
  | { ok: true; articles: WebRefleksiArticle[]; saved: WebRefleksiArticle; isUpdate: boolean }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const summary = input.summary.trim();
  if (!title || !summary) {
    return {
      ok: false,
      error: 'Judul dan ringkasan Web Refleksi wajib diisi.',
    };
  }
  const cleanPages = normalizePagesList(input.pages);
  const totalPages = Math.max(
    Math.min(Math.max(1, input.pdfTotalPages || 100), 500),
    cleanPages.length
  );

  if (input.editId !== undefined && input.editId !== null) {
    const exists = articles.some((a) => a.id === input.editId);
    if (exists) {
      let savedItem!: WebRefleksiArticle;
      const next = articles.map((a) => {
        if (a.id !== input.editId) return a;
        savedItem = {
          ...a,
          code: input.code.trim() || a.code,
          title,
          subtitle: input.subtitle.trim() || a.subtitle,
          author: input.author.trim() || a.author,
          date: dateStr,
          image: input.image.trim() || a.image,
          summary,
          pages: cleanPages.length > 0 ? cleanPages : a.pages,
          pdfTotalPages: totalPages,
        };
        return savedItem;
      });
      return { ok: true, articles: next, saved: savedItem, isUpdate: true };
    }
  }

  const nextTotal = articles.length + 1;
  const pad = String(nextTotal).padStart(2, '0');
  const saved: WebRefleksiArticle = {
    id: nowId,
    code: input.code.trim() || `REF-TBI-${pad}.MMXXVI`,
    blogNumberLabel: `Refleksi ${pad} / ${pad}`,
    title,
    subtitle: input.subtitle.trim() || 'Kuratorial Reflektif TBI',
    author: input.author.trim() || 'Dewan Pendiri TBI',
    date: dateStr,
    image: input.image.trim() || ASSET_IMAGES.blogCosmos,
    summary,
    pages:
      cleanPages.length > 0
        ? cleanPages
        : [`Halaman 1 dari ${totalPages} (Web Refleksi TBI · ${title}): ${summary}`],
    pdfTotalPages: totalPages,
  };
  return { ok: true, articles: [...articles, saved], saved, isUpdate: false };
}

export function deleteWebRefleksiArticleById(
  articles: WebRefleksiArticle[],
  id: number
): WebRefleksiArticle[] {
  return articles.filter((a) => a.id !== id);
}

export function upsertHealingSanctumItem(
  items: HealingSanctumItem[],
  input: {
    editId?: number | null;
    code: string;
    title: string;
    subtitle: string;
    author: string;
    image: string;
    affirmation: string;
    summary: string;
    pages: string[];
    pdfTotalPages?: number;
  },
  dateStr: string,
  nowId: number = Date.now()
):
  | { ok: true; items: HealingSanctumItem[]; saved: HealingSanctumItem; isUpdate: boolean }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const summary = input.summary.trim();
  if (!title || !summary) {
    return {
      ok: false,
      error: 'Judul dan ringkasan Healing Sanctuary wajib diisi.',
    };
  }
  const cleanPages = normalizePagesList(input.pages);
  const totalPages = Math.max(
    Math.min(Math.max(1, input.pdfTotalPages || 100), 500),
    cleanPages.length
  );

  if (input.editId !== undefined && input.editId !== null) {
    const exists = items.some((i) => i.id === input.editId);
    if (exists) {
      let savedItem!: HealingSanctumItem;
      const next = items.map((i) => {
        if (i.id !== input.editId) return i;
        savedItem = {
          ...i,
          code: input.code.trim() || i.code,
          title,
          subtitle: input.subtitle.trim() || i.subtitle,
          author: input.author.trim() || i.author,
          date: dateStr,
          image: input.image.trim() || i.image,
          affirmation: input.affirmation.trim() || i.affirmation,
          summary,
          pages: cleanPages.length > 0 ? cleanPages : i.pages,
          pdfTotalPages: totalPages,
        };
        return savedItem;
      });
      return { ok: true, items: next, saved: savedItem, isUpdate: true };
    }
  }

  const nextTotal = items.length + 1;
  const pad = String(nextTotal).padStart(2, '0');
  const saved: HealingSanctumItem = {
    id: nowId,
    code: input.code.trim() || `HEAL-TBI-${pad}.MMXXVI`,
    healingLabel: `Sanctuary ${pad}`,
    title,
    subtitle: input.subtitle.trim() || 'Ruang Pemulihan Batin',
    author: input.author.trim() || 'Dewan Pemulihan Batin TBI',
    date: dateStr,
    image: input.image.trim() || ASSET_IMAGES.blogReadingHall,
    affirmation: input.affirmation.trim() || 'Ketenangan batin membawa kejernihan pikiran.',
    summary,
    pages:
      cleanPages.length > 0
        ? cleanPages
        : [`Halaman 1 dari ${totalPages} (Healing Sanctuary · ${title}): ${summary}`],
    pdfTotalPages: totalPages,
  };
  return { ok: true, items: [...items, saved], saved, isUpdate: false };
}

export function deleteHealingSanctumItemById(
  items: HealingSanctumItem[],
  id: number
): HealingSanctumItem[] {
  return items.filter((i) => i.id !== id);
}

export function upsertGoldenDawnItem(
  items: GoldenDawnConceptBlogItem[],
  input: {
    editId?: number | null;
    code: string;
    category: string;
    image: string;
    title: string;
    description: string;
    author: string;
    pages: string[];
    pdfTotalPages?: number;
  },
  dateStr: string,
  nowId: number = Date.now()
):
  | { ok: true; items: GoldenDawnConceptBlogItem[]; saved: GoldenDawnConceptBlogItem; isUpdate: boolean }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const description = input.description.trim();
  if (!title || !description) {
    return {
      ok: false,
      error: 'Judul dan deskripsi materi Golden Dawn wajib diisi.',
    };
  }
  const cleanPages = normalizePagesList(input.pages);
  const totalPages = Math.max(
    Math.min(Math.max(1, input.pdfTotalPages || 100), 500),
    cleanPages.length
  );

  if (input.editId !== undefined && input.editId !== null) {
    const exists = items.some((i) => i.id === input.editId);
    if (exists) {
      let savedItem!: GoldenDawnConceptBlogItem;
      const next = items.map((i) => {
        if (i.id !== input.editId) return i;
        savedItem = {
          ...i,
          code: input.code.trim() || i.code,
          category: input.category.trim() || i.category,
          image: input.image.trim() || i.image,
          title,
          description,
          author: input.author.trim() || i.author,
          date: dateStr,
          pages: cleanPages.length > 0 ? cleanPages : i.pages,
          pdfTotalPages: totalPages,
        };
        return savedItem;
      });
      return { ok: true, items: next, saved: savedItem, isUpdate: true };
    }
  }

  const nextNum = String(items.length + 1).padStart(2, '0');
  const saved: GoldenDawnConceptBlogItem = {
    id: nowId,
    code: input.code.trim() || `GD-BLOG-${nextNum}.TBI.MMXXVI`,
    category: input.category.trim() || 'Golden Dawn · Materi Konsep Blog',
    image: input.image.trim() || ASSET_IMAGES.profil,
    title,
    description,
    author: input.author.trim() || 'Dewan Pendiri TBI',
    date: dateStr,
    pages:
      cleanPages.length > 0
        ? cleanPages
        : [`Halaman 1 dari ${totalPages} (Materi Konsep Blog · ${title}): ${description}`],
    pdfTotalPages: totalPages,
  };
  return { ok: true, items: [saved, ...items], saved, isUpdate: false };
}

export function deleteGoldenDawnItemById(
  items: GoldenDawnConceptBlogItem[],
  id: number
): GoldenDawnConceptBlogItem[] {
  return items.filter((i) => i.id !== id);
}

export function getResolvedGoldenDawnVideoItem(
  episodeNumber: number,
  registry: GoldenDawnVideoRegistry = DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY
): GoldenDawnVideoItem {
  const override = registry.overrides[episodeNumber];
  if (override) return override;
  const extra = registry.extraEpisodes.find(
    (v) => v.episodeNumber === episodeNumber
  );
  if (extra) return extra;
  return getGoldenDawnVideoItem(episodeNumber);
}

export function getNormalizedGoldenDawnEpisodeOrder(
  registry: GoldenDawnVideoRegistry = DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY
): number[] {
  const deletedSet = new Set(registry.deletedEpisodes);
  const availableIds: number[] = [];
  for (let ep = 1; ep <= 100; ep++) {
    if (!deletedSet.has(ep)) {
      availableIds.push(ep);
    }
  }
  const extraIds = registry.extraEpisodes
    .map((v) => v.episodeNumber)
    .filter((ep) => ep > 100 && !deletedSet.has(ep))
    .sort((a, b) => a - b);

  for (const ep of extraIds) {
    if (!availableIds.includes(ep)) {
      availableIds.push(ep);
    }
  }

  if (!registry.orderedEpisodes || registry.orderedEpisodes.length === 0) {
    return availableIds;
  }

  const availableSet = new Set(availableIds);
  const seen = new Set<number>();
  const ordered: number[] = [];

  for (const ep of registry.orderedEpisodes) {
    if (availableSet.has(ep) && !seen.has(ep)) {
      seen.add(ep);
      ordered.push(ep);
    }
  }

  for (const ep of availableIds) {
    if (!seen.has(ep)) {
      seen.add(ep);
      ordered.push(ep);
    }
  }

  return ordered;
}

export function getVisibleGoldenDawnVideoEpisodes(
  registry: GoldenDawnVideoRegistry = DEFAULT_GOLDEN_DAWN_VIDEO_REGISTRY
): GoldenDawnVideoItem[] {
  const order = getNormalizedGoldenDawnEpisodeOrder(registry);
  return order.map((ep) => getResolvedGoldenDawnVideoItem(ep, registry));
}

export function reorderGoldenDawnVideoEpisode(
  registry: GoldenDawnVideoRegistry,
  episodeNumber: number,
  direction: ReorderDirection,
  visibleSubset?: number[]
): GoldenDawnVideoRegistry {
  const baseOrder = getNormalizedGoldenDawnEpisodeOrder(registry);
  const subsetSet =
    visibleSubset && visibleSubset.length > 0 ? new Set(visibleSubset) : null;
  const nextOrder = moveMatchingArrayItem(
    baseOrder,
    (ep) => ep === episodeNumber,
    direction,
    subsetSet ? (ep) => subsetSet.has(ep) : undefined
  );
  if (nextOrder === baseOrder) return registry;
  return {
    ...registry,
    orderedEpisodes: nextOrder,
  };
}

export function upsertGoldenDawnVideoItem(
  registry: GoldenDawnVideoRegistry,
  input: {
    episodeNumber?: number | null;
    title: string;
    description: string;
    pages?: string[];
    duration: string;
    category: string;
    thumbnail: string;
    keyTakeaways: string[];
  }
):
  | { ok: true; registry: GoldenDawnVideoRegistry; saved: GoldenDawnVideoItem; isUpdate: boolean }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const cleanPages = normalizePagesList(input.pages, input.description);
  const description = cleanPages[0] || '';
  if (!title || !description) {
    return {
      ok: false,
      error: 'Judul dan deskripsi Media Video Golden Dawn wajib diisi.',
    };
  }

  const maxExtra = registry.extraEpisodes.reduce(
    (max, e) => Math.max(max, e.episodeNumber),
    100
  );
  const targetEp =
    input.episodeNumber && input.episodeNumber >= 1
      ? Math.floor(input.episodeNumber)
      : maxExtra + 1;

  const isExistingBuiltIn =
    targetEp <= 100 && !registry.deletedEpisodes.includes(targetEp);
  const isExistingExtra = registry.extraEpisodes.some(
    (e) => e.episodeNumber === targetEp
  );
  const isUpdate = isExistingBuiltIn || isExistingExtra;

  const cleanTakeaways = input.keyTakeaways.map((k) => k.trim()).filter(Boolean);
  const baseTemplate = getGoldenDawnVideoItem(Math.min(targetEp, 100));
  const padded = String(targetEp).padStart(3, '0');
  const totalEpisodes = Math.max(100, maxExtra, targetEp);

  const saved: GoldenDawnVideoItem = {
    episodeNumber: targetEp,
    totalEpisodes,
    code: `GD-VID-${padded}.TBI.MMXXVI`,
    title,
    description,
    pages: cleanPages,
    duration: input.duration.trim() || baseTemplate.duration,
    category: input.category.trim() || baseTemplate.category,
    thumbnail: input.thumbnail.trim() || baseTemplate.thumbnail,
    videoPoster: input.thumbnail.trim() || baseTemplate.videoPoster,
    keyTakeaways:
      cleanTakeaways.length > 0 ? cleanTakeaways : baseTemplate.keyTakeaways,
  };

  const nextDeleted = registry.deletedEpisodes.filter((ep) => ep !== targetEp);
  if (targetEp <= 100) {
    return {
      ok: true,
      registry: {
        ...registry,
        deletedEpisodes: nextDeleted,
        overrides: {
          ...registry.overrides,
          [targetEp]: saved,
        },
      },
      saved,
      isUpdate,
    };
  }

  const filteredExtras = registry.extraEpisodes.filter(
    (e) => e.episodeNumber !== targetEp
  );
  return {
    ok: true,
    registry: {
      ...registry,
      deletedEpisodes: nextDeleted,
      extraEpisodes: [...filteredExtras, saved],
    },
    saved,
    isUpdate,
  };
}

export function deleteGoldenDawnVideoEpisode(
  registry: GoldenDawnVideoRegistry,
  episodeNumber: number
): GoldenDawnVideoRegistry {
  const nextOrdered = registry.orderedEpisodes
    ? registry.orderedEpisodes.filter((ep) => ep !== episodeNumber)
    : undefined;
  if (episodeNumber > 100) {
    return {
      ...registry,
      extraEpisodes: registry.extraEpisodes.filter(
        (e) => e.episodeNumber !== episodeNumber
      ),
      ...(nextOrdered ? { orderedEpisodes: nextOrdered } : {}),
    };
  }
  const nextOverrides = { ...registry.overrides };
  delete nextOverrides[episodeNumber];
  const nextDeleted = registry.deletedEpisodes.includes(episodeNumber)
    ? registry.deletedEpisodes
    : [...registry.deletedEpisodes, episodeNumber];
  return {
    ...registry,
    overrides: nextOverrides,
    deletedEpisodes: nextDeleted,
    ...(nextOrdered ? { orderedEpisodes: nextOrdered } : {}),
  };
}

export function upsertEnergiEmasPillar(
  pillars: GoldenDawnEnergiEmasPillar[],
  input: {
    editId?: string | null;
    title: string;
    subtitle: string;
    image: string;
    description: string;
    pages?: string[];
    corePrinciples: string[];
    blogTitle: string;
    blogDescription: string;
    blogAuthor: string;
    blogPages?: string[];
  },
  dateStr: string,
  nowSuffix: number = Date.now()
):
  | { ok: true; pillars: GoldenDawnEnergiEmasPillar[]; saved: GoldenDawnEnergiEmasPillar; isUpdate: boolean }
  | { ok: false; error: string } {
  const title = input.title.trim();
  const cleanPages = normalizePagesList(input.pages, input.description);
  const description = cleanPages[0] || '';
  if (!title || !description) {
    return {
      ok: false,
      error: 'Judul dan deskripsi Pilar Energi Emas wajib diisi.',
    };
  }
  const cleanPrinciples = input.corePrinciples.map((p) => p.trim()).filter(Boolean);
  const cleanBlogPages = normalizePagesList(
    input.blogPages,
    input.blogDescription
  );

  if (input.editId) {
    const exists = pillars.some((p) => p.id === input.editId);
    if (exists) {
      let savedItem!: GoldenDawnEnergiEmasPillar;
      const next = pillars.map((p) => {
        if (p.id !== input.editId) return p;
        const nextBlogPages =
          cleanBlogPages.length > 0 ? cleanBlogPages : p.blogItem.pages;
        savedItem = {
          ...p,
          title,
          subtitle: input.subtitle.trim() || p.subtitle,
          image: input.image.trim() || p.image,
          description,
          pages: cleanPages,
          corePrinciples:
            cleanPrinciples.length > 0 ? cleanPrinciples : p.corePrinciples,
          blogItem: {
            ...p.blogItem,
            title: input.blogTitle.trim() || p.blogItem.title,
            description:
              input.blogDescription.trim() || p.blogItem.description,
            author: input.blogAuthor.trim() || p.blogItem.author,
            image: input.image.trim() || p.blogItem.image,
            date: dateStr,
            pages: nextBlogPages,
            pdfTotalPages: Math.max(
              p.blogItem.pdfTotalPages || 100,
              nextBlogPages.length
            ),
          },
        };
        return savedItem;
      });
      return { ok: true, pillars: next, saved: savedItem, isUpdate: true };
    }
  }

  const nextNum = String(pillars.length + 1).padStart(2, '0');
  const initialBlogPages =
    cleanBlogPages.length > 0
      ? cleanBlogPages
      : [`Halaman 1 dari 100 (Energi Emas · ${title}): ${description}`];
  const saved: GoldenDawnEnergiEmasPillar = {
    id: `energi-emas-${nowSuffix}`,
    orderLabel: `Pilar ${nextNum} · Energi Emas`,
    code: `GD-EE-${nextNum}.TBI.MMXXVI`,
    title,
    subtitle: input.subtitle.trim() || 'Pilar Energi Emas Golden Dawn',
    image: input.image.trim() || ASSET_IMAGES.visimisi,
    description,
    pages: cleanPages,
    corePrinciples:
      cleanPrinciples.length > 0
        ? cleanPrinciples
        : ['Kesadaran mandiri dan eksekusi strategis berlandaskan etika TBI.'],
    blogItem: {
      id: nowSuffix,
      code: `GD-EE-BLOG-${nextNum}.TBI.MMXXVI`,
      category: `Energi Emas · ${title}`,
      image: input.image.trim() || ASSET_IMAGES.visimisi,
      title: input.blogTitle.trim() || `Konsep Blog Energi Emas — ${title}`,
      description: input.blogDescription.trim() || description,
      author: input.blogAuthor.trim() || 'Dewan Pendiri TBI',
      date: dateStr,
      pages: initialBlogPages,
      pdfTotalPages: Math.max(100, initialBlogPages.length),
    },
  };
  return { ok: true, pillars: [...pillars, saved], saved, isUpdate: false };
}

export function deleteEnergiEmasPillarById(
  pillars: GoldenDawnEnergiEmasPillar[],
  id: string
): GoldenDawnEnergiEmasPillar[] {
  return pillars.filter((p) => p.id !== id);
}

export function upsertEndowmentDonor(
  donors: EternalEndowmentDonor[],
  input: {
    editId?: number | null;
    name: string;
    titleRole: string;
    tier: DonorEndowmentTier;
    endowmentFund: string;
    endowmentYear: string;
    legacyContribution: string;
    biography: string;
    pages?: string[];
    motto: string;
    milestones: string[];
    portrait: string;
  },
  nowId: number = Date.now()
):
  | { ok: true; donors: EternalEndowmentDonor[]; saved: EternalEndowmentDonor; isUpdate: boolean }
  | { ok: false; error: string } {
  const name = input.name.trim();
  const endowmentFund = input.endowmentFund.trim();
  const cleanPages = normalizePagesList(input.pages, input.biography);
  const biography = cleanPages[0] || '';
  if (!name || !endowmentFund || !biography) {
    return {
      ok: false,
      error: 'Nama donatur, dana abadi, dan biografi wajib diisi.',
    };
  }
  const cleanMilestones = input.milestones.map((m) => m.trim()).filter(Boolean);

  if (input.editId !== undefined && input.editId !== null) {
    const exists = donors.some((d) => d.id === input.editId);
    if (exists) {
      let savedItem!: EternalEndowmentDonor;
      const next = donors.map((d) => {
        if (d.id !== input.editId) return d;
        savedItem = {
          ...d,
          name,
          titleRole: input.titleRole.trim() || d.titleRole,
          tier: input.tier,
          endowmentFund,
          endowmentYear: input.endowmentYear.trim() || d.endowmentYear,
          legacyContribution:
            input.legacyContribution.trim() || d.legacyContribution,
          biography,
          pages: cleanPages,
          motto: input.motto.trim() || d.motto,
          milestones: cleanMilestones.length > 0 ? cleanMilestones : d.milestones,
          portrait: input.portrait.trim() || d.portrait,
        };
        return savedItem;
      });
      return { ok: true, donors: next, saved: savedItem, isUpdate: true };
    }
  }

  const nextNum = String(donors.length + 1).padStart(2, '0');
  const saved: EternalEndowmentDonor = {
    id: nowId,
    code: `DA-END-${nextNum}.TBI.MMXXVI`,
    name,
    titleRole: input.titleRole.trim() || 'Wali Dana Abadi Sanctum',
    tier: input.tier,
    endowmentFund,
    endowmentYear: input.endowmentYear.trim() || '2026 – Abadi',
    legacyContribution:
      input.legacyContribution.trim() || 'Dukungan Abadi Literasi & Naskah TBI',
    biography,
    pages: cleanPages,
    motto:
      input.motto.trim() ||
      'Menyalakan lentera pengetahuan lintas generasi dengan kejernihan budi.',
    milestones:
      cleanMilestones.length > 0
        ? cleanMilestones
        : ['2026: Pendaftaran piagam dana abadi di Sanctum The Brothers Influence.'],
    portrait: input.portrait.trim() || ASSET_IMAGES.profil,
  };
  return { ok: true, donors: [saved, ...donors], saved, isUpdate: false };
}

export function deleteEndowmentDonorById(
  donors: EternalEndowmentDonor[],
  id: number
): EternalEndowmentDonor[] {
  return donors.filter((d) => d.id !== id);
}

export function upsertManuscriptDonor(
  manuscripts: ManuscriptDonorEntry[],
  input: {
    editId?: number | null;
    manuscriptTitle: string;
    donorName: string;
    originEra: string;
    donatedDate: string;
    category: ManuscriptArchiveCategory;
    conditionStatus: string;
    provenanceSummary: string;
    restorationHistory: string[];
    coverImage: string;
    pages: string[];
    pdfTotalPages?: number;
  },
  nowId: number = Date.now()
):
  | { ok: true; manuscripts: ManuscriptDonorEntry[]; saved: ManuscriptDonorEntry; isUpdate: boolean }
  | { ok: false; error: string } {
  const manuscriptTitle = input.manuscriptTitle.trim();
  const donorName = input.donorName.trim();
  const provenanceSummary = input.provenanceSummary.trim();
  if (!manuscriptTitle || !donorName || !provenanceSummary) {
    return {
      ok: false,
      error: 'Judul naskah, nama donatur, dan ringkasan provenans wajib diisi.',
    };
  }
  const cleanRestoration = input.restorationHistory
    .map((r) => r.trim())
    .filter(Boolean);
  const cleanPages = normalizePagesList(input.pages);

  if (input.editId !== undefined && input.editId !== null) {
    const exists = manuscripts.some((m) => m.id === input.editId);
    if (exists) {
      let savedItem!: ManuscriptDonorEntry;
      const next = manuscripts.map((m) => {
        if (m.id !== input.editId) return m;
        const resolvedPages = cleanPages.length > 0 ? cleanPages : m.pages;
        savedItem = {
          ...m,
          manuscriptTitle,
          donorName,
          originEra: input.originEra.trim() || m.originEra,
          donatedDate: input.donatedDate.trim() || m.donatedDate,
          category: input.category,
          conditionStatus: input.conditionStatus.trim() || m.conditionStatus,
          provenanceSummary,
          restorationHistory:
            cleanRestoration.length > 0
              ? cleanRestoration
              : m.restorationHistory,
          coverImage: input.coverImage.trim() || m.coverImage,
          pages: resolvedPages,
          pdfTotalPages: Math.max(
            m.pdfTotalPages || 100,
            input.pdfTotalPages || 100,
            resolvedPages.length
          ),
        };
        return savedItem;
      });
      return { ok: true, manuscripts: next, saved: savedItem, isUpdate: true };
    }
  }

  const nextNum = String(manuscripts.length + 1).padStart(2, '0');
  const saved: ManuscriptDonorEntry = {
    id: nowId,
    accessionCode: `MS-DA-${nextNum}.TBI.MMXXVI`,
    manuscriptTitle,
    donorName,
    originEra: input.originEra.trim() || 'Koleksi Arsip Modern · 2026',
    donatedDate: input.donatedDate.trim() || '2026',
    category: input.category,
    conditionStatus:
      input.conditionStatus.trim() || 'Terkonservasi & Didigitalisasi Penuh',
    provenanceSummary,
    restorationHistory:
      cleanRestoration.length > 0
        ? cleanRestoration
        : ['2026: Kodifikasi arsip digital dan pengawasan konservasi abadi TBI.'],
    coverImage: input.coverImage.trim() || ASSET_IMAGES.blogManuscript,
    pages:
      cleanPages.length > 0
        ? cleanPages
        : [
            `Halaman 1 dari 100 (Donatur Naskah · ${manuscriptTitle}): Dihibahkan oleh ${donorName}. ${provenanceSummary}`,
          ],
    pdfTotalPages: Math.max(input.pdfTotalPages || 100, cleanPages.length),
  };
  return {
    ok: true,
    manuscripts: [saved, ...manuscripts],
    saved,
    isUpdate: false,
  };
}

export function deleteManuscriptDonorById(
  manuscripts: ManuscriptDonorEntry[],
  id: number
): ManuscriptDonorEntry[] {
  return manuscripts.filter((m) => m.id !== id);
}

export function updateClosingTribute(
  current: ClosingTributeData,
  patch: Partial<ClosingTributeData>
): { ok: true; closing: ClosingTributeData } | { ok: false; error: string } {
  const title = (patch.title ?? current.title).trim();
  const dedicationQuote = (
    patch.dedicationQuote ?? current.dedicationQuote
  ).trim();
  if (!title || !dedicationQuote) {
    return {
      ok: false,
      error: 'Judul penutup dan kutipan dedikasi wajib diisi.',
    };
  }
  const paragraphs = (patch.tributeParagraphs ?? current.tributeParagraphs)
    .map((p) => p.trim())
    .filter(Boolean);
  const gatekeepers = (patch.honoredGatekeepers ?? current.honoredGatekeepers)
    .map((g) => ({
      role: g.role.trim(),
      names: g.names.trim(),
      tribute: g.tribute.trim(),
    }))
    .filter((g) => g.role && g.names);

  return {
    ok: true,
    closing: {
      ...current,
      ...patch,
      title,
      subtitle: (patch.subtitle ?? current.subtitle).trim() || current.subtitle,
      eyebrow: (patch.eyebrow ?? current.eyebrow).trim() || current.eyebrow,
      dedicationQuote,
      tributeParagraphs:
        paragraphs.length > 0 ? paragraphs : current.tributeParagraphs,
      honoredGatekeepers:
        gatekeepers.length > 0 ? gatekeepers : current.honoredGatekeepers,
    },
  };
}

export type UnifiedContentModule =
  | 'beranda'
  | 'katalog'
  | 'codex'
  | 'kapsul'
  | 'golden-dawn'
  | 'donatur';

export interface UnifiedContentRecord {
  id: string;
  module: UnifiedContentModule;
  moduleLabel: string;
  subLabel: string;
  code: string;
  title: string;
  summary: string;
  targetView: MainViewMode;
  targetSubId?: string;
  targetAdminTab: FounderAdminTab;
  linkedRelations: string[];
}

export interface UnifiedEcosystemSnapshot {
  sectionData: SectionDataMap;
  onlineBlogs: OnlineBlog[];
  libraryBooks: LibraryBook[];
  codexVolumes: CodexVolume[];
  codexBlogs: CodexBlogEntry[];
  kapsulFeatures: KapsulWaktuFeatureDoc[];
  galeriArtworks: GaleriSeniArtwork[];
  sephirotBlogs: SephirotBlogEntry[];
  goldenDawnItems: GoldenDawnConceptBlogItem[];
  videoRegistry: GoldenDawnVideoRegistry;
  energiEmasPillars: GoldenDawnEnergiEmasPillar[];
  endowmentDonors: EternalEndowmentDonor[];
  manuscriptDonors: ManuscriptDonorEntry[];
  closingTribute: ClosingTributeData;
}

export function buildUnifiedContentIndex(
  snapshot: UnifiedEcosystemSnapshot
): UnifiedContentRecord[] {
  const records: UnifiedContentRecord[] = [];

  // 1. Beranda 4 Pillars
  const pillarEntries: { key: PillarKey; sectionId: string; label: string }[] = [
    { key: 'profil', sectionId: 'profil-perpustakaan', label: 'Profil Perpustakaan' },
    { key: 'online', sectionId: 'program-online', label: 'Program Online' },
    { key: 'kesadaran', sectionId: 'program-kesadaran', label: 'Program Kesadaran' },
    { key: 'visimisi', sectionId: 'visi-misi', label: 'Visi dan Misi' },
  ];
  for (const p of pillarEntries) {
    const data = snapshot.sectionData[p.key];
    records.push({
      id: `beranda-pillar-${p.key}`,
      module: 'beranda',
      moduleLabel: 'Beranda Utama',
      subLabel: `Pilar · ${p.label}`,
      code: `BERANDA-${p.key.toUpperCase()}`,
      title: data.title,
      summary: data.desc,
      targetView: 'public',
      targetSubId: p.sectionId,
      targetAdminTab: 'beranda',
      linkedRelations: ['Blog PDF 1–100', 'Katalog Literatur', 'Orbit Codex'],
    });
  }

  // 2. Beranda Online/Kesadaran PDF Blogs
  for (const blog of snapshot.onlineBlogs) {
    const isKesadaran = blog.program === 'kesadaran';
    records.push({
      id: `beranda-blog-${blog.id}`,
      module: 'beranda',
      moduleLabel: 'Beranda Utama',
      subLabel: isKesadaran ? 'Program Kesadaran · Blog PDF' : 'Program Online · Blog PDF',
      code: blog.pdfDocumentCode || `PDF-${blog.id}`,
      title: blog.title,
      summary: blog.blog,
      targetView: 'public',
      targetSubId: isKesadaran ? 'program-kesadaran' : 'program-online',
      targetAdminTab: 'beranda',
      linkedRelations: ['Dasbor Pendiri', 'Katalog Literatur'],
    });
  }

  // 3. Katalog Literatur
  for (const book of snapshot.libraryBooks) {
    records.push({
      id: `katalog-book-${book.id}`,
      module: 'katalog',
      moduleLabel: 'Katalog Literatur',
      subLabel: book.category,
      code: book.accession,
      title: book.title,
      summary: `${book.author} (${book.year}) · Kode Aksesi ${book.accession}`,
      targetView: 'public',
      targetSubId: 'katalog-literatur',
      targetAdminTab: 'beranda',
      linkedRelations: ['Profil Perpustakaan', 'Donatur Naskah'],
    });
  }

  // 4. Orbit Codex Volumes + Codex Blogs
  for (const vol of snapshot.codexVolumes) {
    records.push({
      id: `codex-vol-${vol.id}`,
      module: 'codex',
      moduleLabel: 'Orbit Codex',
      subLabel: vol.orbitDomain,
      code: vol.code,
      title: vol.title,
      summary: vol.summary,
      targetView: 'codex',
      targetSubId: vol.id,
      targetAdminTab: 'codex',
      linkedRelations: [`Kapsul Waktu · ${vol.code.replace(' 0', ' ')}`, 'Rak Blog Codex'],
    });
  }
  for (const cb of snapshot.codexBlogs) {
    records.push({
      id: `codex-blog-${cb.id}`,
      module: 'codex',
      moduleLabel: 'Orbit Codex',
      subLabel: `Rak Blog · ${cb.codexCode}`,
      code: cb.codexCode,
      title: cb.title,
      summary: cb.content,
      targetView: 'codex',
      targetSubId: 'rak-blog-codex',
      targetAdminTab: 'codex',
      linkedRelations: [cb.codexCode, 'Kapsul Waktu'],
    });
  }

  // 5. Kapsul Waktu (Features + Galeri Seni + Sephirot Blogs)
  for (const feat of snapshot.kapsulFeatures) {
    const validSubmenus: string[] = [
      'apa-itu-kapsul-waktu',
      'kw-codex-1',
      'kw-codex-2',
      'kw-codex-3',
      'kw-codex-4',
      'kw-codex-5',
      'kw-codex-6',
      'galeri-seni',
      'peta-sephirot',
    ];
    records.push({
      id: `kapsul-feat-${feat.id}`,
      module: 'kapsul',
      moduleLabel: 'Kapsul Waktu',
      subLabel: feat.isConceptualBlog ? 'Konseptual Blog' : 'Fitur Arsip',
      code: feat.pdfDocumentCode,
      title: feat.title,
      summary: feat.description,
      targetView: 'kapsul-waktu',
      targetSubId: validSubmenus.includes(feat.id) ? feat.id : 'apa-itu-kapsul-waktu',
      targetAdminTab: 'kapsul',
      linkedRelations: ['Orbit Codex', 'Peta Sephirot'],
    });
  }
  for (const art of snapshot.galeriArtworks) {
    records.push({
      id: `kapsul-galeri-${art.id}`,
      module: 'kapsul',
      moduleLabel: 'Kapsul Waktu',
      subLabel: `Galeri Seni · ${art.blogNumberLabel}`,
      code: art.archiveCode,
      title: art.title,
      summary: art.description,
      targetView: 'kapsul-waktu',
      targetSubId: 'galeri-seni',
      targetAdminTab: 'kapsul',
      linkedRelations: ['Arsip Geometri Sakral', 'Peta Sephirot'],
    });
  }
  for (const sep of snapshot.sephirotBlogs) {
    records.push({
      id: `kapsul-sephirot-${sep.id}`,
      module: 'kapsul',
      moduleLabel: 'Kapsul Waktu',
      subLabel: `Peta Sephirot · ${sep.blogNumberLabel}`,
      code: sep.code,
      title: sep.title,
      summary: sep.summary,
      targetView: 'kapsul-waktu',
      targetSubId: 'peta-sephirot',
      targetAdminTab: 'kapsul',
      linkedRelations: [sep.pillar || 'Peta Sephirot', 'Golden Dawn'],
    });
  }

  // 6. Golden Dawn (Items + Energi Emas + Video Summary)
  for (const gd of snapshot.goldenDawnItems) {
    records.push({
      id: `gd-item-${gd.id}`,
      module: 'golden-dawn',
      moduleLabel: 'Golden Dawn',
      subLabel: gd.category,
      code: gd.code,
      title: gd.title,
      summary: gd.description,
      targetView: 'golden-dawn',
      targetSubId: 'golden-dawn',
      targetAdminTab: 'golden-dawn',
      linkedRelations: ['Media Video 1–100', 'Energi Emas', 'Catatan Golden Dawn'],
    });
  }
  const visibleVideos = getVisibleGoldenDawnVideoEpisodes(snapshot.videoRegistry);
  records.push({
    id: 'gd-video-series',
    module: 'golden-dawn',
    moduleLabel: 'Golden Dawn',
    subLabel: `Media Video (${visibleVideos.length} Episode Aktif)`,
    code: 'GD-02 · 1–100',
    title: `Arsip Kurikulum Media Video Golden Dawn (${visibleVideos.length} Episode)`,
    summary:
      visibleVideos[0]?.description ||
      'Kumpulan serial pembelajaran video Golden Dawn.',
    targetView: 'golden-dawn',
    targetSubId: 'media-video',
    targetAdminTab: 'golden-dawn',
    linkedRelations: ['Materi Konsep Blog', 'Energi Emas'],
  });
  for (const ep of snapshot.energiEmasPillars) {
    records.push({
      id: `gd-energi-${ep.id}`,
      module: 'golden-dawn',
      moduleLabel: 'Golden Dawn',
      subLabel: ep.orderLabel,
      code: ep.code,
      title: ep.title,
      summary: ep.description,
      targetView: 'golden-dawn',
      targetSubId: 'energi-emas',
      targetAdminTab: 'golden-dawn',
      linkedRelations: ['Catatan Golden Dawn (Donatur Naskah)', 'Peta Sephirot'],
    });
  }

  // 7. Donatur Abadi (Endowment Donors + Manuscript Donors + Penutup)
  for (const donor of snapshot.endowmentDonors) {
    records.push({
      id: `donatur-endowment-${donor.id}`,
      module: 'donatur',
      moduleLabel: 'Donatur Abadi',
      subLabel: `Profil Donatur · ${donor.tier}`,
      code: donor.code,
      title: donor.name,
      summary: `${donor.endowmentFund} — ${donor.legacyContribution}`,
      targetView: 'donatur-abadi',
      targetSubId: 'profil-donatur',
      targetAdminTab: 'donatur',
      linkedRelations: ['Penutup Penjaga Gerbang', 'Dana Abadi Codex & Golden Dawn'],
    });
  }
  for (const ms of snapshot.manuscriptDonors) {
    records.push({
      id: `donatur-manuscript-${ms.id}`,
      module: 'donatur',
      moduleLabel: 'Donatur Abadi',
      subLabel: `Donatur Naskah · ${ms.category}`,
      code: ms.accessionCode,
      title: ms.manuscriptTitle,
      summary: `Dihibahkan oleh ${ms.donorName} · ${ms.provenanceSummary}`,
      targetView: 'donatur-abadi',
      targetSubId: 'donatur-naskah',
      targetAdminTab: 'donatur',
      linkedRelations: ['Katalog Literatur', 'Golden Dawn', 'Galeri Seni'],
    });
  }
  records.push({
    id: 'donatur-penutup',
    module: 'donatur',
    moduleLabel: 'Donatur Abadi',
    subLabel: 'Penutup · Penghormatan Abadi',
    code: snapshot.closingTribute.code,
    title: snapshot.closingTribute.title,
    summary: snapshot.closingTribute.subtitle,
    targetView: 'donatur-abadi',
    targetSubId: 'penutup',
    targetAdminTab: 'donatur',
    linkedRelations: ['Profil Donatur', 'Donatur Naskah'],
  });

  return records;
}

export function filterUnifiedContent(
  records: UnifiedContentRecord[],
  moduleFilter: 'semua' | UnifiedContentModule,
  query: string
): UnifiedContentRecord[] {
  const q = query.trim().toLowerCase();
  return records.filter((item) => {
    const matchesModule =
      moduleFilter === 'semua' || item.module === moduleFilter;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.moduleLabel.toLowerCase().includes(q) ||
      item.subLabel.toLowerCase().includes(q) ||
      item.linkedRelations.some((r) => r.toLowerCase().includes(q));
    return matchesModule && matchesQuery;
  });
}

// ============================================================================
// PENGATURAN WARNA & JENIS HURUF SISTEM (DASBOR KENDALI PENUH PENDIRI)
// ============================================================================

export type ColorThemePresetId =
  | 'royal-sapphire'
  | 'imperial-amethyst'
  | 'archival-parchment'
  | 'emerald-sanctum'
  | 'obsidian-midnight'
  | 'kustom';

export type SystemHeadingFontId =
  | 'cinzel'
  | 'playfair'
  | 'cormorant'
  | 'eb-garamond'
  | 'lora'
  | 'merriweather';

export type SystemBodyFontId =
  | 'plus-jakarta'
  | 'dm-sans'
  | 'manrope'
  | 'public-sans'
  | 'source-serif'
  | 'nunito-sans';

export interface ColorPalettePreset {
  id: Exclude<ColorThemePresetId, 'kustom'>;
  name: string;
  subtitle: string;
  primaryColor: string;
  imperialColor: string;
  accentColor: string;
  goldColor: string;
  surfaceColor: string;
  textColor: string;
}

export interface SystemFontOption<TId extends string = string> {
  id: TId;
  label: string;
  cssFamily: string;
  category: string;
  description: string;
  sampleText: string;
}

export interface SystemFontPairPreset {
  id: string;
  label: string;
  subtitle: string;
  headingFontId: SystemHeadingFontId;
  bodyFontId: SystemBodyFontId;
}

export interface SystemAppearanceConfig {
  paletteId: ColorThemePresetId;
  primaryColor: string;
  imperialColor: string;
  accentColor: string;
  goldColor: string;
  surfaceColor: string;
  textColor: string;
  headingFontId: SystemHeadingFontId;
  bodyFontId: SystemBodyFontId;
  fontScale: number;
  readingLineHeight: number;
}

export const COLOR_THEME_PRESETS: ColorPalettePreset[] = [
  {
    id: 'royal-sapphire',
    name: 'Biru Safir Kerajaan & Emas (Bawaan TBI)',
    subtitle: 'Identitas resmi Sanctum TBI dengan putih bersih dan emas klasik.',
    primaryColor: '#141888',
    imperialColor: '#0B0F4C',
    accentColor: '#5B21B6',
    goldColor: '#C59B27',
    surfaceColor: '#FFFFFF',
    textColor: '#0F172A',
  },
  {
    id: 'imperial-amethyst',
    name: 'Lembayung Ametis & Emas Murni',
    subtitle: 'Nuansa esoteris ungu agung dengan kontras membaca tajam.',
    primaryColor: '#4C1D95',
    imperialColor: '#2E1065',
    accentColor: '#7C3AED',
    goldColor: '#D97706',
    surfaceColor: '#FDFCFE',
    textColor: '#1E1B4B',
  },
  {
    id: 'archival-parchment',
    name: 'Perkamen Arsip & Tinta Lapis',
    subtitle: 'Latar gading hangat nyaman di mata untuk membaca naskah panjang.',
    primaryColor: '#1E3A8A',
    imperialColor: '#0F172A',
    accentColor: '#78350F',
    goldColor: '#B45309',
    surfaceColor: '#FAF8F3',
    textColor: '#1C1917',
  },
  {
    id: 'emerald-sanctum',
    name: 'Zamrud Kontemplasi & Perunggu Emas',
    subtitle: 'Palet hijau zamrud tenang untuk fokus membaca mendalam di seluler.',
    primaryColor: '#065F46',
    imperialColor: '#022C22',
    accentColor: '#0F766E',
    goldColor: '#C59B27',
    surfaceColor: '#F9FCFA',
    textColor: '#0F172A',
  },
  {
    id: 'obsidian-midnight',
    name: 'Safir Malam Kontras Tinggi',
    subtitle: 'Biru kobalt cerah dan panel malam pekat untuk kejelasan maksimal.',
    primaryColor: '#1D4ED8',
    imperialColor: '#090D2E',
    accentColor: '#4338CA',
    goldColor: '#CA8A04',
    surfaceColor: '#FFFFFF',
    textColor: '#020617',
  },
];

export const SYSTEM_HEADING_FONTS: SystemFontOption<SystemHeadingFontId>[] = [
  {
    id: 'cinzel',
    label: 'Cinzel (Bawaan Klasik TBI)',
    cssFamily: "'Cinzel', Georgia, serif",
    category: 'Serif Monumental',
    description: 'Karakter prasasti klasik berwibawa untuk judul utama dan bab Codex.',
    sampleText: 'Sanctum Literasi & Kesadaran Abadi',
  },
  {
    id: 'playfair',
    label: 'Playfair Display',
    cssFamily: "'Playfair Display', Georgia, serif",
    category: 'Serif Editorial Tinggi',
    description: 'Kontras garis anggun bergaya majalah kuratorial dan arsip seni.',
    sampleText: 'Galeri Kuratorial & Naskah Sakral',
  },
  {
    id: 'cormorant',
    label: 'Cormorant Garamond',
    cssFamily: "'Cormorant Garamond', Georgia, serif",
    category: 'Serif Humanis Klasik',
    description: 'Tipografi sastra bernuansa manuskrip kuno yang puitis namun jernih.',
    sampleText: 'Kapsul Waktu & Peta Sephirot',
  },
  {
    id: 'eb-garamond',
    label: 'EB Garamond',
    cssFamily: "'EB Garamond', Georgia, serif",
    category: 'Serif Buku Klasik',
    description: 'Huruf cetak buku tradisi akademis yang lembut di mata pembaca.',
    sampleText: 'Risalah Esoteris & Hermetik',
  },
  {
    id: 'lora',
    label: 'Lora',
    cssFamily: "'Lora', Georgia, serif",
    category: 'Serif Kontemporer Seimbang',
    description: 'Sangat jelas di layar ponsel kecil maupun desktop untuk tajuk dan kutipan.',
    sampleText: 'Kurikulum Energi Emas & Kesadaran',
  },
  {
    id: 'merriweather',
    label: 'Merriweather',
    cssFamily: "'Merriweather', Georgia, serif",
    category: 'Serif Layar Keterbacaan Tinggi',
    description: 'Dirancang khusus untuk keterbacaan tajuk panjang di perangkat seluler.',
    sampleText: 'Arsip Donatur Abadi & Naskah',
  },
];

export const SYSTEM_BODY_FONTS: SystemFontOption<SystemBodyFontId>[] = [
  {
    id: 'plus-jakarta',
    label: 'Plus Jakarta Sans (Bawaan Sistem)',
    cssFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    category: 'Sans-Serif Modern',
    description: 'Bersih, proporsional, dan sangat nyaman dibaca di layar seluler maupun desktop.',
    sampleText: 'Membaca paragraf panjang dengan kejernihan tinggi dari awal hingga akhir.',
  },
  {
    id: 'dm-sans',
    label: 'DM Sans',
    cssFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    category: 'Sans-Serif Geometris Rapi',
    description: 'Terbuka dan ringan untuk teks antarmuka serta artikel seluler.',
    sampleText: 'Navigasi lintas bab dan materi terkait tersusun rapi di layar kecil.',
  },
  {
    id: 'manrope',
    label: 'Manrope',
    cssFamily: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif",
    category: 'Sans-Serif Modern Hangat',
    description: 'Spasi huruf alami yang mengurangi kelelahan mata saat membaca berjam-jam.',
    sampleText: 'Setiap halaman PDF 1–100 tetap nyaman ditelusuri dari halaman pertama.',
  },
  {
    id: 'public-sans',
    label: 'Public Sans',
    cssFamily: "'Public Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    category: 'Sans-Serif Institusional',
    description: 'Standar keterbacaan publik dengan bentuk huruf yang tegas dan jelas.',
    sampleText: 'Dokumen standar dan catatan arsip disajikan secara objektif dan jernih.',
  },
  {
    id: 'source-serif',
    label: 'Source Serif 4 (Mode Buku)',
    cssFamily: "'Source Serif 4', Georgia, serif",
    category: 'Serif Bacaan Panjang',
    description: 'Memberikan pengalaman membaca layaknya buku cetak bermutu tinggi.',
    sampleText: 'Nikmati bacaan panjang seolah menelaah lembaran buku perpustakaan klasik.',
  },
  {
    id: 'nunito-sans',
    label: 'Nunito Sans',
    cssFamily: "'Nunito Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    category: 'Sans-Serif Ramah Seluler',
    description: 'Sudut huruf lembut yang ramah untuk pembacaan intensif oleh anggota beta.',
    sampleText: 'Baca seluruh konten yang sedang berlangsung tanpa hambatan visual.',
  },
];

export const SYSTEM_FONT_PAIRS: SystemFontPairPreset[] = [
  {
    id: 'tbi-canonical',
    label: 'Kanonik TBI (Cinzel + Plus Jakarta Sans)',
    subtitle: 'Pasangan resmi Sanctum dengan kewibawaan klasik dan kejernihan modern.',
    headingFontId: 'cinzel',
    bodyFontId: 'plus-jakarta',
  },
  {
    id: 'editorial-gallery',
    label: 'Galeri Editorial (Playfair Display + Manrope)',
    subtitle: 'Elegan untuk ulasan seni, kapsul waktu, dan profil donatur abadi.',
    headingFontId: 'playfair',
    bodyFontId: 'manrope',
  },
  {
    id: 'manuscript-book',
    label: 'Buku Naskah Klasik (EB Garamond + Source Serif 4)',
    subtitle: 'Nuansa kitab & manuskrip mendalam dari halaman awal hingga akhir.',
    headingFontId: 'eb-garamond',
    bodyFontId: 'source-serif',
  },
  {
    id: 'mobile-beta-comfort',
    label: 'Kenyamanan Seluler Beta (Lora + Nunito Sans)',
    subtitle: 'Optimal untuk pembacaan berkesinambungan di layar ponsel cerdas.',
    headingFontId: 'lora',
    bodyFontId: 'nunito-sans',
  },
];

export const DEFAULT_SYSTEM_APPEARANCE: SystemAppearanceConfig = {
  paletteId: 'royal-sapphire',
  primaryColor: COLOR_THEME_PRESETS[0].primaryColor,
  imperialColor: COLOR_THEME_PRESETS[0].imperialColor,
  accentColor: COLOR_THEME_PRESETS[0].accentColor,
  goldColor: COLOR_THEME_PRESETS[0].goldColor,
  surfaceColor: COLOR_THEME_PRESETS[0].surfaceColor,
  textColor: COLOR_THEME_PRESETS[0].textColor,
  headingFontId: 'cinzel',
  bodyFontId: 'plus-jakarta',
  fontScale: 1,
  readingLineHeight: 1.75,
};

export function applyColorPreset(
  current: SystemAppearanceConfig,
  presetId: Exclude<ColorThemePresetId, 'kustom'>
): SystemAppearanceConfig {
  const preset =
    COLOR_THEME_PRESETS.find((p) => p.id === presetId) || COLOR_THEME_PRESETS[0];
  return {
    ...current,
    paletteId: preset.id,
    primaryColor: preset.primaryColor,
    imperialColor: preset.imperialColor,
    accentColor: preset.accentColor,
    goldColor: preset.goldColor,
    surfaceColor: preset.surfaceColor,
    textColor: preset.textColor,
  };
}

export function updateCustomColors(
  current: SystemAppearanceConfig,
  patch: Partial<
    Pick<
      SystemAppearanceConfig,
      | 'primaryColor'
      | 'imperialColor'
      | 'accentColor'
      | 'goldColor'
      | 'surfaceColor'
      | 'textColor'
    >
  >
): SystemAppearanceConfig {
  return {
    ...current,
    ...patch,
    paletteId: 'kustom',
  };
}

export function applySystemFontChoice(
  current: SystemAppearanceConfig,
  patch: Partial<
    Pick<
      SystemAppearanceConfig,
      'headingFontId' | 'bodyFontId' | 'fontScale' | 'readingLineHeight'
    >
  >
): SystemAppearanceConfig {
  const nextScale =
    patch.fontScale !== undefined
      ? Math.max(0.9, Math.min(1.2, patch.fontScale))
      : current.fontScale;
  const nextLeading =
    patch.readingLineHeight !== undefined
      ? Math.max(1.5, Math.min(2.1, patch.readingLineHeight))
      : current.readingLineHeight;

  return {
    ...current,
    headingFontId: patch.headingFontId ?? current.headingFontId,
    bodyFontId: patch.bodyFontId ?? current.bodyFontId,
    fontScale: nextScale,
    readingLineHeight: nextLeading,
  };
}

export function applyFontPairPreset(
  current: SystemAppearanceConfig,
  pairId: string
): SystemAppearanceConfig {
  const pair =
    SYSTEM_FONT_PAIRS.find((p) => p.id === pairId) || SYSTEM_FONT_PAIRS[0];
  return {
    ...current,
    headingFontId: pair.headingFontId,
    bodyFontId: pair.bodyFontId,
  };
}

export function isCustomColorThemeActive(config: SystemAppearanceConfig): boolean {
  const base = COLOR_THEME_PRESETS[0];
  return (
    config.paletteId !== 'royal-sapphire' ||
    config.primaryColor.toLowerCase() !== base.primaryColor.toLowerCase() ||
    config.imperialColor.toLowerCase() !== base.imperialColor.toLowerCase() ||
    config.accentColor.toLowerCase() !== base.accentColor.toLowerCase() ||
    config.goldColor.toLowerCase() !== base.goldColor.toLowerCase() ||
    config.surfaceColor.toLowerCase() !== base.surfaceColor.toLowerCase() ||
    config.textColor.toLowerCase() !== base.textColor.toLowerCase()
  );
}

export function buildAppearanceCssVars(
  config: SystemAppearanceConfig
): Record<string, string> {
  const headingFont =
    SYSTEM_HEADING_FONTS.find((f) => f.id === config.headingFontId) ||
    SYSTEM_HEADING_FONTS[0];
  const bodyFont =
    SYSTEM_BODY_FONTS.find((f) => f.id === config.bodyFontId) ||
    SYSTEM_BODY_FONTS[0];

  return {
    '--tbi-font-heading': headingFont.cssFamily,
    '--tbi-font-body': bodyFont.cssFamily,
    '--tbi-primary': config.primaryColor,
    '--tbi-imperial': config.imperialColor,
    '--tbi-accent': config.accentColor,
    '--tbi-gold': config.goldColor,
    '--tbi-surface': config.surfaceColor,
    '--tbi-text': config.textColor,
    '--tbi-font-scale': String(config.fontScale),
    '--tbi-reading-leading': String(config.readingLineHeight),
  };
}

export type FounderContentCategoryKey =
  | 'blog-online'
  | 'blog-kesadaran'
  | 'katalog-buku'
  | 'codex-blog'
  | 'kapsul-fitur'
  | 'galeri-seni'
  | 'peta-sephirot'
  | 'golden-dawn-item'
  | 'golden-dawn-video'
  | 'energi-emas'
  | 'donatur-profil'
  | 'donatur-naskah';

export const FOUNDER_CONTENT_SUBMENU_ITEMS: {
  key: FounderContentCategoryKey;
  label: string;
  moduleName: string;
  description: string;
  targetAdminTab: FounderAdminTab;
}[] = [
  {
    key: 'blog-online',
    label: 'Blog Program Online',
    moduleName: 'Beranda',
    description: 'Artikel Editorial Program Online (Multi-Halaman)',
    targetAdminTab: 'beranda',
  },
  {
    key: 'blog-kesadaran',
    label: 'Blog Program Kesadaran',
    moduleName: 'Beranda',
    description: 'Artikel Editorial Kurikulum Kesadaran (Multi-Halaman)',
    targetAdminTab: 'beranda',
  },
  {
    key: 'katalog-buku',
    label: 'Katalog Literatur Buku',
    moduleName: 'Beranda',
    description: 'Koleksi buku utama dan manuskrip perpustakaan TBI',
    targetAdminTab: 'beranda',
  },
  {
    key: 'codex-blog',
    label: 'Anotasi Rak Blog Codex',
    moduleName: 'Orbit Codex',
    description: 'Catatan pembacaan & anotasi Codex 01–06',
    targetAdminTab: 'codex',
  },
  {
    key: 'kapsul-fitur',
    label: 'Materi & Konseptual Blog Kapsul',
    moduleName: 'Kapsul Waktu',
    description: 'Apa Itu Kapsul Waktu & dokumen PDF Codex 1–6',
    targetAdminTab: 'kapsul',
  },
  {
    key: 'galeri-seni',
    label: 'Karya Galeri Seni',
    moduleName: 'Kapsul Waktu',
    description: 'Gambar kuratorial konsep gulir & blog PDF 1–100',
    targetAdminTab: 'kapsul',
  },
  {
    key: 'peta-sephirot',
    label: 'Blog Peta Sephirot',
    moduleName: 'Kapsul Waktu',
    description: 'Kajian Matriks & 10 Gambar Sephirot',
    targetAdminTab: 'kapsul',
  },
  {
    key: 'golden-dawn-item',
    label: 'Konsep Blog Golden Dawn',
    moduleName: 'Golden Dawn',
    description: 'Materi Gambar, Judul, Deskripsi & Artikel Golden Dawn',
    targetAdminTab: 'golden-dawn',
  },
  {
    key: 'golden-dawn-video',
    label: 'Media Video (1–100+)',
    moduleName: 'Golden Dawn',
    description: 'Episode Media Video Golden Dawn (tambah/sunting/hapus)',
    targetAdminTab: 'golden-dawn',
  },
  {
    key: 'energi-emas',
    label: 'Pilar Energi Emas',
    moduleName: 'Golden Dawn',
    description: 'Persimpangan, Kemuliaan Independen & Matriks Pertempuran',
    targetAdminTab: 'golden-dawn',
  },
  {
    key: 'donatur-profil',
    label: 'Profil Donatur Abadi',
    moduleName: 'Donatur Abadi',
    description: 'Riwayat Dana Abadi & Profil Pendukung Lentera',
    targetAdminTab: 'donatur',
  },
  {
    key: 'donatur-naskah',
    label: 'Arsip Donatur Naskah',
    moduleName: 'Donatur Abadi',
    description: 'Riwayat hibah manuskrip klasik & telaah multi-halaman',
    targetAdminTab: 'donatur',
  },
];




