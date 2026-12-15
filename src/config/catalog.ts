export type DesignCategory =
  | "Semua"
  | "Elegan"
  | "Floral"
  | "Minimalis"
  | "Islami"
  | "Rustic"
  | "Modern";

export type DesignBadge = "Terlaris" | "Baru";

export interface DesignItem {
  id: string;
  name: string;
  category: Exclude<DesignCategory, "Semua">;
  price: number;
  originalPrice?: number;
  badge?: DesignBadge;
  thumbnail: string;
  demoUrl: string;
  description: string;
  features: string[];
  popularity: number;
  createdAt: string;
}

export interface OrderStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * KONFIGURASI UTAMA KATALOG & WHATSAPP
 * Ubah data di bawah ini untuk menyesuaikan brand, nomor WhatsApp,
 * template pesan, paket, dan daftar desain undangan asli Anda.
 */
export const SITE_CONFIG = {
  brandName: "Satu Kata",
  brandTagline: "Undangan Pernikahan Digital Elegan & Modern",
  instagramHandle: "@satukata.id",
  instagramUrl: "https://instagram.com/satukata.id",
  copyrightYear: 2026,
};

export const DEMO_GUEST_NAME = "Tamu Undangan";

/**
 * Menambahkan parameter nama tamu (?to=Tamu+Undangan) pada link demo
 * agar sampul undangan tampil personal saat dibuka.
 */
export function buildDemoUrl(
  baseUrl: string,
  guestName: string = DEMO_GUEST_NAME
): string {
  const separator = baseUrl.includes("?") ? "&" : "?";
  const encodedGuest = encodeURIComponent(guestName).replace(/%20/g, "+");
  return `${baseUrl}${separator}to=${encodedGuest}`;
}

export const WHATSAPP_CONFIG = {
  // Gunakan format internasional tanpa tanda '+' atau spasi (contoh: 6281335086375)
  phoneNumber: "6281335086375",
  // Template pesan umum dari header/tombol CTA umum
  generalMessage:
    "Halo Admin, saya tertarik untuk membuat undangan pernikahan digital. Mohon info data yang perlu saya kirimkan.",
  // Template pesan otomatis saat memilih desain tertentu (tanpa link lokal/relatif)
  buildOrderMessage: (design: Pick<DesignItem, "name" | "demoUrl">) => {
    const isLocalOrRelative =
      design.demoUrl.startsWith("/") ||
      /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(design.demoUrl);
    return isLocalOrRelative
      ? `Halo Admin, saya tertarik dengan desain ${design.name}. Mohon info data yang perlu saya kirimkan.`
      : `Halo Admin, saya tertarik dengan desain ${design.name}. Demo: ${design.demoUrl}. Mohon info data yang perlu saya kirimkan.`;
  },
};

export const ORDER_FLOW_CONFIG = {
  heroEyebrow: "Undangan Pernikahan Digital Elegan",
  heroHeadline: "Terima Undangan, Baru Bayar",
  heroPaymentNote: "Bayar setelah undangan selesai.",
  selectButtonText: "Pilih Desain",
  badgeText: "Mudah & Cepat",
  sectionTitle: "Cara Pemesanan",
  sectionSubtitle:
    "Hanya 4 langkah sederhana — data dikirim langsung melalui chat WhatsApp admin.",
  steps: [
    {
      step: 1,
      title: "Pilih Desain",
      description: "Jelajahi katalog desain undangan yang tersedia.",
    },
    {
      step: 2,
      title: "Cek Demo Lengkap",
      description:
        'Buka demo untuk melihat undangan secara utuh dari sampul sampai penutup. Jika cocok, klik tombol "Pilih Desain".',
    },
    {
      step: 3,
      title: "Chat Admin via WhatsApp",
      description:
        "Anda diarahkan ke WhatsApp admin dengan pesan otomatis berisi desain pilihan. Admin akan meminta data nama mempelai, acara, foto, lokasi, lagu latar bebas, dan rekening. Setelah data dikirim, undangan dikerjakan maksimal 1x24 jam.",
    },
    {
      step: 4,
      title: "Terima Undangan, Baru Bayar",
      description:
        "Undangan selesai dan Anda cek hasilnya. Pembayaran dilakukan setelah undangan selesai dan Anda puas dengan hasilnya.",
    },
  ] as OrderStep[],
  faqs: [
    {
      question: "Kapan saya membayar?",
      answer: "Pembayaran dilakukan setelah undangan selesai dikerjakan",
    },
    {
      question: "Berapa lama pengerjaan?",
      answer: "Maksimal 1x24 jam setelah data lengkap diterima",
    },
    {
      question: "Bagaimana cara mengirim data mempelai dan acara?",
      answer:
        "Semua data seperti nama mempelai, jadwal acara, foto, lokasi Google Maps, request lagu latar (custom bebas), dan nomor rekening dikirim langsung lewat chat WhatsApp admin tanpa mengisi data di website.",
    },
    {
      question: "Apakah bisa custom lagu latar secara bebas?",
      answer:
        "Bisa! Anda bebas memilih lagu latar sesuai selera (pop, akustik, islami, instrumental, atau lagu kenangan Anda). Cukup kirim judul lagu, link musik, atau file audio melalui chat WhatsApp admin.",
    },
    {
      question: "Apakah bisa melakukan revisi setelah undangan jadi?",
      answer:
        "Tentu! Anda dapat memeriksa hasilnya terlebih dahulu dan mengajukan revisi teks, jadwal, atau lokasi sebelum undangan resmi dibagikan.",
    },
    {
      question: "Bagaimana cara membagikan undangan dengan nama tamu berbeda?",
      answer:
        "Anda cukup menggunakan link undangan yang dikirimkan oleh admin, lalu ubah atau tambahkan nama tamu di bagian akhir link (contoh: .../?to=Budi+Santoso) sebelum dibagikan ke masing-masing tamu.",
    },
  ] as FaqItem[],
};

export const ORDER_STEPS: OrderStep[] = ORDER_FLOW_CONFIG.steps;
export const FAQ_ITEMS: FaqItem[] = ORDER_FLOW_CONFIG.faqs;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: DesignCategory[] = [
  "Semua",
  "Elegan",
  "Floral",
  "Minimalis",
  "Islami",
  "Rustic",
  "Modern",
];

export const PRICE_RANGES = [
  { id: "all", label: "Semua Harga", min: 0, max: Infinity },
  { id: "under-100", label: "Di bawah Rp 100rb", min: 0, max: 99999 },
  { id: "100-150", label: "Rp 100rb - Rp 150rb", min: 100000, max: 150000 },
  { id: "above-150", label: "Di atas Rp 150rb", min: 150001, max: Infinity },
] as const;

export const SORT_OPTIONS = [
  { id: "newest", label: "Terbaru" },
  { id: "popular", label: "Terpopuler" },
  { id: "price-asc", label: "Harga terendah" },
  { id: "price-desc", label: "Harga tertinggi" },
] as const;

/**
 * DAFTAR DESAIN UNDANGAN ASLI
 * Ubah nama, kategori, harga, diskon, label, thumbnail, atau demoUrl di array ini.
 * Catatan: Saat ini demoUrl diarahkan ke port lokal (3001 & 3002) agar bisa langsung
 * dibuka tanpa setup virtual host Laragon. Ubah ke domain produksi / .test jika sudah siap.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const RAW_DESIGNS: DesignItem[] = [
  {
    id: "undangan_digital_1",
    name: "Boho Botanical Earth",
    category: "Rustic",
    price: 129000,
    originalPrice: 179000,
    badge: "Terlaris",
    thumbnail: "/images/designs/undangan_digital_1.png",
    demoUrl: "/demos/1/index.html",
    description:
      "Undangan digital bernuansa Warm Earth Tone & Boho Botanical dengan ornamen line art elegan, animasi amplop 3D bersegel lilin, serta kelopak bunga yang berjatuhan lembut.",
    features: [
      "Animasi 3D Buka Amplop (Wax Seal)",
      "Efek Partikel Kelopak Bunga",
      "Custom Nama Tamu (?to=Nama+Tamu)",
      "Musik Latar Piringan Hitam Melayang",
      "Love Story Timeline & Galeri Lightbox",
      "Live Countdown & Google Calendar",
      "Peta Google Maps & Amplop Digital",
      "RSVP & Buku Tamu Interaktif",
    ],
    popularity: 98,
    createdAt: "2026-11-23",
  },
  {
    id: "undangan_digital_2",
    name: "Dusty Lavender Serenity",
    category: "Floral",
    price: 149000,
    originalPrice: 199000,
    badge: "Terlaris",
    thumbnail: "/images/designs/undangan_digital_2.png",
    demoUrl: "/demos/2/index.html",
    description:
      "Undangan digital mobile-first bernuansa biru dusty slate dan bunga lavender romantis dengan sampul pembuka konfeti, foto mempelai full-screen, dan animasi transisi halus.",
    features: [
      "Sampul Pembuka dengan Konfeti Lavender",
      "Custom Nama Tamu (?to=Nama+Tamu)",
      "Simpan Tanggal (Google Calendar & .ics)",
      "Live Countdown Akad & Resepsi",
      "Peta Lokasi Google Maps Tertanam",
      "Galeri Foto Pre-Wedding Lightbox",
      "RSVP & Ucapan Doa + Konfeti Real-time",
      "Amplop Digital & Floating Audio Player",
    ],
    popularity: 96,
    createdAt: "2026-11-24",
  },
  {
    id: "undangan_digital_3",
    name: "Rustic Boho Terracotta",
    category: "Rustic",
    price: 139000,
    originalPrice: 185000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_3.png",
    demoUrl: "/demos/3/index.html",
    description:
      "Tema kertas kraft hangat dengan amplop bertali rami & segel lilin retak, pampas grass bergoyang, ornamen garis tulisan tangan, galeri masking tape, dan countdown tulisan tangan.",
    features: [
      "Gate Amplop Kraft & Segel Lilin Retak",
      "Pampas Grass Bergoyang & Stroke Draw",
      "Galeri Polaroid Jatuh + Masking Tape",
      "Countdown Gaya Tulisan Tangan",
      "Custom Nama Tamu (?to=Nama+Tamu)",
      "Simpan Tanggal Google Calendar",
      "Peta Maps & Amplop Digital",
      "RSVP Langsung ke WhatsApp Mempelai",
    ],
    popularity: 94,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_4",
    name: "Emerald Gold Luxury",
    category: "Elegan",
    price: 179000,
    originalPrice: 239000,
    badge: "Terlaris",
    thumbnail: "/images/designs/undangan_digital_4.png",
    demoUrl: "/demos/4/index.html",
    description:
      "Nuansa royal ballroom emerald & emas dengan pintu ganda 3D pembuka, kilau shimmer sweep, partikel emas melayang, galeri coverflow 3D, serta flip clock emas.",
    features: [
      "Gate Pintu Ganda 3D + Cahaya Hangat",
      "Efek Kilau Emas & Partikel Melayang",
      "Galeri Carousel 3D Coverflow Swipe",
      "Countdown Flip Clock Berwarna Emas",
      "Border Emas Memanjang Saat Scroll",
      "Simpan Tanggal & Peta Google Maps",
      "Amplop Digital & Kirim Kado",
      "RSVP Langsung ke WhatsApp Mempelai",
    ],
    popularity: 97,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_5",
    name: "Blush Rose Garden",
    category: "Floral",
    price: 135000,
    originalPrice: 175000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_5.png",
    demoUrl: "/demos/5/index.html",
    description:
      "Lukisan cat air mawar & peony yang lembut romantis, dilengkapi kuncup mawar mekar di gate, kelopak bunga berjatuhan, galeri masonry mist-to-sharp, dan countdown ring progress.",
    features: [
      "Gate Kuncup Mawar Mekar Kelopak demi Kelopak",
      "Kelopak Mawar Berjatuhan Lembut",
      "Galeri Masonry Muncul Dari Kabut",
      "Countdown Lingkaran Ring Progress",
      "Custom Nama Tamu (?to=Nama+Tamu)",
      "Simpan Tanggal & Peta Google Maps",
      "Amplop Digital & Alamat Kado",
      "RSVP Langsung ke WhatsApp Mempelai",
    ],
    popularity: 91,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_6",
    name: "Minimal Mono Editorial",
    category: "Minimalis",
    price: 119000,
    originalPrice: 155000,
    thumbnail: "/images/designs/undangan_digital_6.png",
    demoUrl: "/demos/6/index.html",
    description:
      "Bergaya majalah fashion modern hitam-putih dengan satu aksen merah tipis, pembuka layar terbelah vertikal, teks marquee berjalan, galeri B&W berubah berwarna, dan odometer countdown.",
    features: [
      "Gate Tipografi Raksasa & Wipe Terbelah",
      "Teks Mask Reveal & Marquee Berjalan",
      "Galeri B&W Menjadi Berwarna di Tengah Layar",
      "Countdown Odometer Berguling",
      "Custom Nama Tamu (?to=Nama+Tamu)",
      "Simpan Tanggal & Peta Google Maps",
      "Gift Registry & Copy Rekening",
      "RSVP Langsung ke WhatsApp Mempelai",
    ],
    popularity: 89,
    createdAt: "2026-11-25",
  },
  {
    id: "undangan_digital_7",
    name: "Javanese Heritage",
    category: "Elegan",
    price: 169000,
    originalPrice: 220000,
    badge: "Terlaris",
    thumbnail: "/images/designs/undangan_digital_7.png",
    demoUrl: "/demos/7/index.html",
    description:
      "Nuansa keraton Jawa yang sakral dengan gapura batik pembuka, parallax motif kawung, ukiran sudut tumbuh, galeri tirai terbuka, medali countdown berputar, dan musik gamelan.",
    features: [
      "Gate Gapura Batik Membelah + Gunungan",
      "Parallax Motif Kawung & Ukiran Sudut",
      "Galeri Bingkai Ukiran Efek Tirai Terbuka",
      "Countdown Medali Batik Berputar",
      "Musik Latar Bernuansa Gamelan",
      "Simpan Tanggal & Peta Google Maps",
      "Tali Asih Digital & Kirim Kado",
      "RSVP Langsung ke WhatsApp Mempelai",
    ],
    popularity: 95,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_8",
    name: "Midnight Starry Night",
    category: "Modern",
    price: 159000,
    originalPrice: 210000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_8.png",
    demoUrl: "/demos/8/index.html",
    description:
      "Langit malam magis navy-indigo dengan bulan sabit naik menembus awan, bintang berkedip dan bintang jatuh, garis rasi bintang saat scroll, serta countdown cincin orbit planet.",
    features: [
      "Gate Langit Berbintang & Bulan Naik",
      "Bintang Berkedip & Bintang Jatuh",
      "Garis Rasi Bintang Saat Scroll",
      "Countdown Cincin Orbit Planet Berputar",
      "Galeri Star Scale Pop + Lightbox",
      "Simpan Tanggal & Peta Google Maps",
      "Amplop Digital & Kirim Kado",
      "RSVP Langsung ke WhatsApp Mempelai",
    ],
    popularity: 93,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_9",
    name: "Tropical Ocean Breeze",
    category: "Modern",
    price: 129000,
    originalPrice: 169000,
    thumbnail: "/images/designs/undangan_digital_9.png",
    demoUrl: "/demos/9/index.html",
    description:
      "Tema pantai ceria teal-aqua & koral dengan ombak pasang surut pembuka, pembatas gelombang SVG bergerak, camar melintas, gelembung naik, galeri mengambang, dan countdown ripple.",
    features: [
      "Gate Senja Pantai & Ombak Pasang Surut",
      "Gelombang SVG & Daun Palem Bergoyang",
      "Gelembung Naik & Camar Melintas",
      "Galeri Mengambang & Countdown Riak Air",
      "Custom Nama Tamu (?to=Nama+Tamu)",
      "Simpan Tanggal & Peta Google Maps",
      "Amplop Digital & Kirim Kado",
      "RSVP Langsung ke WhatsApp Mempelai",
    ],
    popularity: 88,
    createdAt: "2026-11-25",
  },
  {
    id: "undangan_digital_10",
    name: "Vintage Polaroid Film",
    category: "Rustic",
    price: 145000,
    originalPrice: 190000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_10.png",
    demoUrl: "/demos/10/index.html",
    description:
      "Nostalgia album foto film 35mm dengan aperture rana kamera + flash putih pembuka, efek film grain, teks mesin tik (typewriter), tumpukan polaroid swipe, dan LED timer retro.",
    features: [
      "Gate Lensa Kamera Aperture + Flash Putih",
      "Overlay Film Grain & Teks Typewriter",
      "Galeri Tumpukan Polaroid Bisa Di-Swipe",
      "Countdown Segmen LED Retro Berkedip",
      "Kartu Polaroid Miring Jatuh Saat Scroll",
      "Simpan Tanggal & Peta Google Maps",
      "Amplop Digital & Kirim Kado",
      "RSVP Langsung ke WhatsApp Mempelai",
    ],
    popularity: 92,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_11",
    name: "Pearl Champagne Silk",
    category: "Elegan",
    price: 169000,
    originalPrice: 225000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_11.png",
    demoUrl: "/demos/11/index.html",
    description:
      "Kemewahan sutra gading champagne dengan gerbang tirai sutra terbelah & bros mutiara, aksen partikel mutiara lembut, bingkai oval sutra, dan kartu acara minimalis mewah.",
    features: [
      "Gate Tirai Sutra Champagne Terbelah & Bros Mutiara",
      "Kilau Teks Emas Lembut & Partikel Mutiara",
      "Layout Edge-to-Edge Responsif HP & Desktop",
      "Simpan Tanggal Google Calendar & Peta Lokasi",
      "Galeri Foto Modern & Lightbox Penuh",
      "Timeline Kisah Cinta & Amplop Digital",
      "RSVP & Ucapan Langsung ke WhatsApp",
      "Musik Latar Romantis dengan Tombol Melayang",
    ],
    popularity: 96,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_12",
    name: "Royal Burgundy Velvet",
    category: "Elegan",
    price: 179000,
    originalPrice: 239000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_12.png",
    demoUrl: "/demos/12/index.html",
    description:
      "Kemegahan malam teater royal bernuansa beludru burgundy gelap dan rose-gold dengan gerbang lengkung mahkota segel, kelopak beludru melayang, dan countdown kartu teater.",
    features: [
      "Gate Tirai Beludru Lengkung Mahkota Rose-Gold",
      "Tipografi Pinyon Script & Playfair Berkilau",
      "Countdown Gaya Kartu Teater Klasik",
      "Kelopak Beludru Melayang Ringan di Latar",
      "Galeri Potret Full-View & Lightbox Navigasi",
      "Simpan Tanggal & Peta Google Maps Interaktif",
      "Amplop Digital & Alamat Kirim Kado",
      "RSVP & Ucapan Langsung ke WhatsApp Mempelai",
    ],
    popularity: 97,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_13",
    name: "Art Deco Obsidian Gold",
    category: "Elegan",
    price: 185000,
    originalPrice: 249000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_13.png",
    demoUrl: "/demos/13/index.html",
    description:
      "Desain glamor era klasik 1920-an dalam balutan hitam obsidian & emas geometris, menampilkan kipas sunburst Art Deco membelah, bingkai sudut bertingkat, dan countdown berlian.",
    features: [
      "Gate Kipas Sunburst Art Deco Membelah Simetris",
      "Bingkai Sudut Bertingkat & Potret Oktagonal",
      "Countdown Wajik Berlian Berlapis Emas",
      "Partikel Berlian Geometris Mengalir Halus",
      "Galeri Bingkai Ganda Emas + Lightbox",
      "Simpan Tanggal & Peta Lokasi Terintegrasi",
      "Amplop Digital & Kirim Kado Fisik",
      "RSVP Instan Terhubung ke WhatsApp",
    ],
    popularity: 95,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_14",
    name: "Sapphire Silver Palace",
    category: "Elegan",
    price: 175000,
    originalPrice: 230000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_14.png",
    demoUrl: "/demos/14/index.html",
    description:
      "Keagungan istana biru safir malam berpadu kilau perak kristal es dengan pintu kaca terukir & sapuan cahaya perak pembuka, bintang kristal, dan countdown frosted glass.",
    features: [
      "Gate Pintu Kaca Kristal + Sapuan Cahaya Perak",
      "Kartu Kaca Buram Frosted Sapphire Premium",
      "Countdown Kapsul Kristal Es Berkilau",
      "Kilauan Bintang Perak Melayang di Latar",
      "Galeri Bingkai Kristal & Lightbox Interaktif",
      "Simpan Tanggal Kalender & Google Maps",
      "Amplop Digital Multi-Bank & Alamat Kado",
      "RSVP & Doa Restu Langsung ke WhatsApp",
    ],
    popularity: 94,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_15",
    name: "Marble Sage Elegance",
    category: "Elegan",
    price: 165000,
    originalPrice: 215000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_15.png",
    demoUrl: "/demos/15/index.html",
    description:
      "Estetika villa arsitektural terang dengan batu marmer Carrara, aksen olive sage menenangkan, segel plakat kuningan sikat pembuka, dan countdown pil marmer modern.",
    features: [
      "Gate Lempeng Marmer Terbelah & Segel Kuningan",
      "Palet Terang Carrara Marble, Sage & Brass",
      "Countdown Kapsul Travertine Modern",
      "Partikel Debu Emas Lembut Berkilau Tenang",
      "Galeri Paspartu Seni & Lightbox Penuh",
      "Simpan Tanggal & Peta Lokasi Venue",
      "Amplop Digital & Alamat Kado Praktis",
      "Form RSVP & Ucapan Langsung WhatsApp",
    ],
    popularity: 95,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_16",
    name: "Amethyst Dusk Couture",
    category: "Elegan",
    price: 189000,
    originalPrice: 255000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_16.png",
    demoUrl: "/demos/16/index.html",
    description:
      "Sentuhan high-fashion senja ungu amethyst dan emas champagne lembut dengan medallion geometris berputar di sampul, pendar cahaya aurora, serta countdown ring progres emas.",
    features: [
      "Gate Medallion Geometris Berputar & Aurora Senja",
      "Countdown Ring Progres Emas Champagne",
      "Bingkai Lengkung Couture Plum & Lilac",
      "Partikel Cahaya Lilac & Teks Berkilau",
      "Galeri Couture Portfolio + Modal Lightbox",
      "Simpan Tanggal & Embed Peta Google Maps",
      "Amplop Digital & Pengiriman Kado",
      "RSVP Langsung Terkirim ke WhatsApp",
    ],
    popularity: 98,
    createdAt: "2026-11-26",
  },
  {
    id: "undangan_digital_17",
    name: "Madinah Ivory Gold",
    category: "Islami",
    price: 165000,
    originalPrice: 215000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_17.png",
    demoUrl: "/demos/17/index.html",
    description:
      "Nuansa suci Masjid Nabawi bernuansa ivory hangat dan sage lembut dengan gerbang kubah lengkung, kaligrafi Arab Bismillahirrahmanirrahim (font Amiri), segel bintang delapan Rub el Hizb, serta countdown mihrab.",
    features: [
      "Gate Kubah Archway & Kaligrafi Arab Amiri",
      "Segel Geometris Rub el Hizb & Partikel Fajar",
      "Countdown Kapsul Lengkung Mihrab",
      "Doa Keberkahan & Ayat QS. Ar-Rum: 21",
      "Galeri Potret Lengkung + Lightbox Penuh",
      "Simpan Tanggal Google Calendar & Google Maps",
      "Amplop Digital Bank Syariah & Kirim Kado",
      "RSVP & Ucapan Langsung ke WhatsApp",
    ],
    popularity: 97,
    createdAt: "2026-12-12",
  },
  {
    id: "undangan_digital_18",
    name: "Andalusia Zaitun Arch",
    category: "Islami",
    price: 175000,
    originalPrice: 230000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_18.png",
    demoUrl: "/demos/18/index.html",
    description:
      "Terinspirasi taman Al-Hambra Andalusia dalam balutan hijau zaitun hutan tua dan kuningan antik, menampilkan pintu kisi lipat 3D, daun zaitun melayang, serta countdown ubin zellige segi delapan.",
    features: [
      "Gate Gerbang Kisi Lipat 3D Andalusia",
      "Countdown Ubin Zellige Segi Delapan",
      "Lengkung Tapal Kuda & Daun Zaitun Melayang",
      "Kisah Ta'aruf & Kutipan QS. Al-Furqan: 74",
      "Galeri Foto Zaitun + Modal Lightbox",
      "Simpan Tanggal & Peta Google Maps Tertanam",
      "Amplop Digital Multi-Bank & Alamat Kado",
      "RSVP Instan Terhubung ke WhatsApp",
    ],
    popularity: 96,
    createdAt: "2026-12-12",
  },
  {
    id: "undangan_digital_19",
    name: "Qamar Crescent Gold",
    category: "Islami",
    price: 179000,
    originalPrice: 239000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_19.png",
    demoUrl: "/demos/19/index.html",
    description:
      "Keindahan malam syahdu di bawah sinar bulan sabit emas dan langit biru masjid malam, lengkap dengan lentera bulan berayun lembut, bintang berkedip, dan countdown orbit sabit.",
    features: [
      "Gate Bulan Sabit Berayun & Langit Terbelah",
      "Bintang Malam Berkedip & Kilau Emas Sabit",
      "Countdown Orbit Lingkaran Bulan Sabit",
      "Hadis Keberkahan Nikah & Doa Walimah",
      "Galeri Malam Safir + Modal Lightbox",
      "Simpan Tanggal & Embedded Google Maps",
      "Amplop Digital & Pengiriman Kado",
      "RSVP & Doa Restu Langsung ke WhatsApp",
    ],
    popularity: 95,
    createdAt: "2026-12-12",
  },
  {
    id: "undangan_digital_20",
    name: "Safa Pasir & Mutiara",
    category: "Islami",
    price: 159000,
    originalPrice: 209000,
    badge: "Baru",
    thumbnail: "/images/designs/undangan_digital_20.png",
    demoUrl: "/demos/20/index.html",
    description:
      "Desain Islami minimalis modern bernuansa pasir putih gurun Safa, travertine hangat, dan perunggu emas halus dengan gerbang kubah ganda serta doa Barakallahu laka yang menenangkan.",
    features: [
      "Gate Lempeng Travertine Lengkung Ganda",
      "Palet Pasir Gurun Safa & Aksen Perunggu",
      "Countdown Kartu Travertine Sudut Emas",
      "Ayat QS. An-Nur: 26 & Kisah Ta'aruf",
      "Galeri Foto Bersih + Lightbox Interaktif",
      "Simpan Tanggal Kalender & Google Maps",
      "Amplop Digital BSI/BCA & Alamat Kado",
      "RSVP & Ucapan Langsung ke WhatsApp",
    ],
    popularity: 96,
    createdAt: "2026-12-12",
  },
];

export const DESIGNS: DesignItem[] = RAW_DESIGNS.map((item) => ({
  ...item,
  thumbnail: item.thumbnail.startsWith("/")
    ? `${BASE_PATH}${item.thumbnail}`
    : item.thumbnail,
  demoUrl: item.demoUrl.startsWith("/")
    ? `${BASE_PATH}${item.demoUrl}`
    : item.demoUrl,
}));

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
