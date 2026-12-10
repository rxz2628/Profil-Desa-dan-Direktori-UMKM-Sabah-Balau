// Data UMKM asli Desa Sabah Balau (hasil survei lapangan kelompok).
// Data contoh/karangan sudah dihapus. Bagian yang belum diketahui dibiarkan
// kosong ('' atau null) sampai dikonfirmasi langsung ke pemilik usaha.
export const umkmData = [
  {
    id: 1,
    slug: "apotek-sabah-balau",
    name: "Apotek Sabah Balau",
    owner: "",
    ownerSince: null,
    address: "Desa Sabah Balau, Kec. Tanjung Bintang, Lampung Selatan",
    mapsUrl: null,
    whatsapp: "",
    priceMin: 15000,
    openingHours: null,
    description:
      "Apotek di Desa Sabah Balau yang menyediakan obat-obatan dan kebutuhan kesehatan sehari-hari, serta melayani konsultasi dan pemeriksaan kesehatan sederhana.",
    images: ["/images/umkm/apotek-sabah-balau.jpg"],
    // Dari papan layanan di etalase apotek (difoto 10 Desember 2026).
    // Tensi darah dan berat badan: gratis.
    products: [
      { name: "Cek Gula Darah", description: "Pemeriksaan kadar gula darah", price: 15000 },
      { name: "Cek Asam Urat", description: "Pemeriksaan kadar asam urat", price: 15000 },
      { name: "Cek Kolesterol", description: "Pemeriksaan kadar kolesterol", price: 30000 },
    ],
  },
  {
    id: 2,
    slug: "bakso-balungan-pak-to",
    name: "Bakso Balungan Pak To",
    owner: "Pak To",
    ownerSince: null,
    address: "Desa Sabah Balau, Kec. Tanjung Bintang, Lampung Selatan",
    mapsUrl: null,
    whatsapp: "",
    priceMin: null,
    openingHours: null,
    description:
      "Bakso balungan dan tetelan \"Cita Rasa Keluarga\", juga menyediakan mie ayam. Bersertifikat halal dan bisa dipesan lewat GoFood, GrabFood, dan ShopeeFood. Instagram: @baksobalunganpakto.",
    images: ["/images/umkm/bakso-balungan-pak-to.jpg"],
    // Harga menu belum diketahui, jadi daftar produk dikosongkan dulu.
    products: [],
  },
  {
    id: 3,
    slug: "gorengan-08",
    name: "Gorengan 08",
    owner: "",
    ownerSince: null,
    address: "Desa Sabah Balau, Kec. Tanjung Bintang, Lampung Selatan",
    mapsUrl: null,
    whatsapp: "",
    priceMin: null,
    openingHours: null,
    description:
      "Gerobak gorengan di pinggir jalan Desa Sabah Balau yang menjual aneka gorengan yang digoreng langsung di tempat.",
    images: ["/images/umkm/gorengan-08.jpg"],
    // Nama pemilik, menu dan harga belum diketahui.
    products: [],
  },
];
