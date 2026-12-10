/**
 * Konten sementara untuk halaman milik FE A (Beranda & Profil Desa).
 *
 * Catatan pembagian kerja: `src/data/profil.js` dan `src/api/profil.js`
 * adalah milik FE B dan belum diisi. Supaya halaman FE A bisa jalan tanpa
 * menyentuh file FE B, konten placeholder ditaruh di sini dengan bentuk
 * sedekat mungkin dengan `docs/api-contract.md` bagian GET /api/profil.
 *
 * Nanti, setelah `getProfil()` tersedia, halaman cukup mengganti sumber data
 * dari modul ini ke `src/api/profil.js`.
 */

export const profilDesa = {
  nama: 'Desa Sabah Balau',
  kecamatan: 'Kecamatan Tanjung Bintang, Lampung Selatan',
  // Data yang belum dikonfirmasi pemerintah desa sengaja dikosongkan (null / [])
  // supaya halaman menampilkan "Belum tersedia", bukan data karangan.
  periode: '2026',

  ringkasan:
    'Mengenal lebih dekat tata kelola desa, arah visi pembangunan desa serta pemberdayaan UMKM masyarakat di Desa Sabah Balau.',

  jargon: null,

  // Sumber: lampungnetwork.com (4 Feb 2021) dan sriwijayatoday.com (1 Apr 2022).
  sejarah:
    'Desa Sabah Balau berada di Kecamatan Tanjung Bintang, Kabupaten Lampung Selatan, dan telah berdiri sejak tahun 1908. Kantor desa yang baru diresmikan pada 1 April 2022.',

  visi: null,

  misi: [],

  // Sumber: papan Struktur Kepemerintahan Desa Sabah Balau di kantor desa (difoto 15 November 2026).
  // Foto perangkat dipotong dari papan struktur yang sama; pemakaian di website sudah diizinkan.
  struktur: {
    pimpinan: {
      nama: 'Pujianto, S.E.',
      jabatan: 'Kepala Desa',
      unit: 'Pimpinan Desa',
      deskripsi:
        'Memimpin penyelenggaraan pemerintahan, pembangunan, dan pemberdayaan masyarakat Desa Sabah Balau.',
      email: null,
      photoUrl: '/images/perangkat/01-pujianto-kepala-desa.jpg',
    },
    perangkat: [
      {
        nama: 'Erpandi, S.Ag.',
        jabatan: 'Sekretaris Desa',
        unit: 'Sekretariat',
        deskripsi:
          'Mengelola administrasi, perencanaan, dan keuangan desa bersama seluruh perangkat.',
        photoUrl: '/images/perangkat/02-erpandi-sekretaris-desa.jpg',
      },
      {
        nama: 'Yunita Nurul Septiana',
        jabatan: 'Kaur Umum',
        unit: 'Sekretariat',
        deskripsi:
          'Mengelola surat-menyurat, arsip, inventaris, dan administrasi umum desa.',
        photoUrl: '/images/perangkat/06-yunita-nurul-septiana-kaur-umum.jpg',
      },
      {
        nama: 'Muhamad Jainal Aripin',
        jabatan: 'Kaur Perencanaan',
        unit: 'Sekretariat',
        deskripsi:
          'Menyusun rencana kerja dan anggaran desa serta evaluasi program.',
        photoUrl: '/images/perangkat/07-muhamad-jamal-aripin-kaur-perencanaan.jpg',
      },
      {
        nama: 'Ois Widyawati',
        jabatan: 'Kaur Keuangan',
        unit: 'Sekretariat',
        deskripsi:
          'Menatausahakan anggaran, laporan keuangan, dan pertanggungjawaban APBDes.',
        photoUrl: '/images/perangkat/08-ois-widyawati-kaur-keuangan.jpg',
      },
      {
        nama: 'Heriansyah, A.Md.',
        jabatan: 'Kasi Kepemerintahan',
        unit: 'Pelaksana Teknis',
        deskripsi:
          'Membina administrasi kewilayahan, ketenteraman, dan ketertiban masyarakat.',
        photoUrl: '/images/perangkat/03-heriansyah-kasi-kepemerintahan.jpg',
      },
      {
        nama: 'Agus Setiawan',
        jabatan: 'Kasi Kesra',
        unit: 'Pelaksana Teknis',
        deskripsi:
          'Menangani pembangunan, pemberdayaan, dan program kesejahteraan warga.',
        photoUrl: '/images/perangkat/04-agus-setiawan-kasi-kesra.jpg',
      },
      {
        nama: 'Putri Endriana',
        jabatan: 'Kasi Pelayanan',
        unit: 'Pelaksana Teknis',
        deskripsi:
          'Memberikan layanan administrasi dan pendampingan kepada warga.',
        photoUrl: '/images/perangkat/05-putri-endriana-kasi-pelayanan.jpg',
      },
      {
        nama: 'Bambang Priyanto',
        jabatan: 'Kepala Dusun 1A',
        unit: 'Kewilayahan',
        deskripsi:
          'Penghubung pemerintah desa dengan warga Dusun 1A.',
        photoUrl: '/images/perangkat/09-bambang-priyanto-kadus-1a.jpg',
      },
      {
        nama: 'Sunardi',
        jabatan: 'Kepala Dusun 1B',
        unit: 'Kewilayahan',
        deskripsi:
          'Penghubung pemerintah desa dengan warga Dusun 1B.',
        photoUrl: '/images/perangkat/10-sunardi-kadus-1b.jpg',
      },
      {
        nama: 'Hanafi Maulanasyah',
        jabatan: 'Kepala Dusun 1C',
        unit: 'Kewilayahan',
        deskripsi:
          'Penghubung pemerintah desa dengan warga Dusun 1C.',
        photoUrl: '/images/perangkat/11-hanafi-maulanasyah-kadus-1c.jpg',
      },
      {
        nama: 'Febri Yusnanto',
        jabatan: 'Kepala Dusun 2A',
        unit: 'Kewilayahan',
        deskripsi:
          'Penghubung pemerintah desa dengan warga Dusun 2A.',
        photoUrl: '/images/perangkat/12-febri-yusanto-kadus-2a.jpg',
      },
      {
        nama: 'Basuki Santoso',
        jabatan: 'Kepala Dusun 2B',
        unit: 'Kewilayahan',
        deskripsi:
          'Penghubung pemerintah desa dengan warga Dusun 2B.',
        photoUrl: '/images/perangkat/13-basuki-santoso-kadus-2b.jpg',
      },
      {
        nama: 'Supandi',
        jabatan: 'Kepala Dusun 3A',
        unit: 'Kewilayahan',
        deskripsi:
          'Penghubung pemerintah desa dengan warga Dusun 3A.',
        photoUrl: '/images/perangkat/14-supandi-kadus-3a.jpg',
      },
      {
        nama: 'Anton Andriansyah',
        jabatan: 'Kepala Dusun 3B',
        unit: 'Kewilayahan',
        deskripsi:
          'Penghubung pemerintah desa dengan warga Dusun 3B.',
        photoUrl: '/images/perangkat/15-anton-andriansyah-kadus-3b.jpg',
      },
    ],
  },

  // Luas, jumlah penduduk dan dusun: BPS, Kecamatan Tanjung Bintang Dalam Angka 2025
  // (estimasi penduduk pertengahan 2024) dan Wikipedia desa Sabah Balau (7 dusun).
  // Data lain belum tersedia dari desa; sengaja null/[] agar halaman menampilkan
  // "Belum tersedia", bukan angka contoh.
  geografis: {
    luas: '16,45 km²',
    jumlahDusun: 7,
    batasUtara: null,
    batasSelatan: null,
    batasTimur: null,
    batasBarat: null,
  },

  demografi: {
    jumlahPenduduk: 7131,
    jumlahKK: null,
    lakiLaki: null,
    perempuan: null,
    sebaranDusun: [],
    mataPencaharian: [],
  },

  kontak: {
    alamat:
      'Kantor Desa Sabah Balau, Jl. M. Azizy, Kec. Tanjung Bintang, Kab. Lampung Selatan, Lampung 35361',
    telepon: null,
    email: null,
    jamLayanan: '07.30 – 15.30 WIB',
  },
}
