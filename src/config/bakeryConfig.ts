export type MenuCategory = 'Semua' | 'Roti Sobek' | 'Roti Manis' | 'Bolen';

export type PriceType = 'fixed' | 'starting' | 'contact';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Semua'>;
  priceType: PriceType;
  /** Harga dalam Rupiah untuk kalkulator. Untuk Bolen ('contact'), bernilai null. */
  price: number | null;
  priceLabel: string;
  unitLabel: string;
  description: string;
  /**
   * Path atau URL gambar menu.
   * Mudah diganti dengan file lokal di folder public/images/, misalnya:
   * '/images/roti-sobek-polos.jpg'
   */
  imageSrc: string;
  fallbackFilename: string;
}

export interface MediaSlot {
  src: string;
  alt: string;
  fallbackFilename: string;
  fallbackLabel: string;
}

/**
 * KONFIGURASI UTAMA FOLAJOJO BAKERY
 * Ubah nomor WhatsApp, jam buka, alamat, atau path file gambar di sini.
 */
export const STORE_INFO = {
  brandName: 'Folajojo Bakery',
  tagline: 'Roti hangat setiap hari dari Kios Kontainer Merah',
  address: 'Jl. Soa Siu No. 17, Dok IV, Jayapura',
  landmark: 'Kios Kontainer Merah',
  openHours: 'Senin–Sabtu, 08.00–20.40 WIT',
  closedNote: 'Minggu Tutup',
  /**
   * Ganti dengan nomor WhatsApp Admin Folajojo Bakery (format internasional tanpa '+', diawali 62).
   * Contoh: '6281248001234'
   */
  whatsappNumber: '6281234567890',
  whatsappDisplay: '0812-3456-7890 (Placeholder Admin)',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Soa+Siu+No.+17+Dok+IV+Jayapura',
} as const;

/**
 * SLOT GAMBAR BRAND & KIOS
 * Jika ingin memakai file lokal sendiri, taruh file di folder `public/images/`
 * lalu ganti nilai `src` menjadi '/images/logo.png' dan '/images/kios-merah.jpg'.
 * Jika file belum ada atau gagal dimuat, bingkai placeholder hangat akan tampil otomatis.
 */
export const MEDIA_SLOTS: {
  logo: MediaSlot;
  kiosk: MediaSlot;
} = {
  logo: {
    src: '/src/assets/images/folajojo_logo_1796366047569.jpg', // Ganti ke '/images/logo.png' jika sudah ada file logo sendiri
    alt: 'Logo Folajojo Bakery',
    fallbackFilename: 'logo.png',
    fallbackLabel: 'Logo Folajojo Bakery',
  },
  kiosk: {
    src: '/images/kios-merah.jpg', // Ganti atau taruh foto asli kios di public/images/kios-merah.jpg
    alt: 'Kios Kontainer Merah Folajojo Bakery di Jl. Soa Siu No. 17, Dok IV, Jayapura',
    fallbackFilename: 'kios-merah.jpg',
    fallbackLabel: 'Foto Kios Kontainer Merah',
  },
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Semua',
  'Roti Sobek',
  'Roti Manis',
  'Bolen',
];

/**
 * KATALOG MENU FOLAJOJO BAKERY
 * Ganti `imageSrc` ke path lokal (mis. '/images/roti-sobek-polos.jpg') kapan saja.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'roti-sobek-polos',
    name: 'Roti Sobek Polos',
    category: 'Roti Sobek',
    priceType: 'fixed',
    price: 15000,
    priceLabel: 'Rp15.000',
    unitLabel: 'per loyang',
    description:
      'Roti sobek susu bertekstur empuk dan lembut, pas dinikmati hangat polos atau dengan olesan selai favorit keluarga.',
    imageSrc: '/src/assets/images/roti_sobek_polos_1796366049524.jpg', // atau '/images/roti-sobek-polos.jpg'
    fallbackFilename: 'roti-sobek-polos.jpg',
  },
  {
    id: 'roti-sobek-rasa',
    name: 'Roti Sobek Aneka Rasa',
    category: 'Roti Sobek',
    priceType: 'fixed',
    price: 25000,
    priceLabel: 'Rp25.000',
    unitLabel: 'per loyang',
    description:
      'Roti sobek lembut dengan pilihan isian cokelat, keju parut, dan rasa favorit lainnya dalam satu loyang hangat.',
    imageSrc: '/src/assets/images/roti_sobek_aneka_rasa_1796366049207.jpg', // atau '/images/roti-sobek-rasa.jpg'
    fallbackFilename: 'roti-sobek-rasa.jpg',
  },
  {
    id: 'roti-manis',
    name: 'Roti Manis Satuan',
    category: 'Roti Manis',
    priceType: 'starting',
    price: 3500,
    priceLabel: 'Mulai Rp3.500',
    unitLabel: 'per pcs',
    description:
      'Pilihan roti satuan praktis untuk sarapan, bekal sekolah, atau teman minum teh sore dengan beragam topping manis dan gurih.',
    imageSrc: '/src/assets/images/roti_manis_satuan_1796366049580.jpg', // atau '/images/roti-manis.jpg'
    fallbackFilename: 'roti-manis.jpg',
  },
  {
    id: 'bolen',
    name: 'Bolen',
    category: 'Bolen',
    priceType: 'contact',
    price: null,
    priceLabel: 'Hubungi Admin',
    unitLabel: 'cek stok & harga',
    description:
      'Pastry bolen panggang berlapis renyah dengan isian manis legit. Hubungi admin untuk info harga harian dan ketersediaan loyang.',
    imageSrc: '/src/assets/images/bolen_pisang_1796366050131.jpg', // atau '/images/bolen.jpg'
    fallbackFilename: 'bolen.jpg',
  },
];
