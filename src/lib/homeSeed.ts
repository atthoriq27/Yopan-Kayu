import { Category, Product, GalleryItem, BusinessProfile } from '../types';

export const INITIAL_BUSINESS_PROFILE: BusinessProfile = {
  "id": "yopan-kayu-main",
  "business_name": "Yopan Kayu",
  "tagline": "Spesialis Mebel Kayu Jati Belanda dan Kayu Solid Custom",
  "description": "Workshop spesialis mebel kayu jati belanda (pinus) solid di Tigaraksa. Melayani meja kerja, rak, lemari, kitchen set, dan perabot kafe/rumah dengan ukuran custom, amplas halus, dan harga terjangkau.",
  "phone": "628131082261",
  "whatsapp": "628131082261",
  "address": "Jalan Kp. Pabuaran asem No.003, RT.002, Pete, Kec. Tigaraksa, Kabupaten Tangerang, Banten 15720",
  "google_maps_url": "https://maps.app.goo.gl/asat73UmjKZ6zYN49",
  "instagram": "yopankayu",
  "email": "kontak@yopankayu.com",
  "logo_url": "/logo/logo-only.svg",
  "opening_hours": "Senin - Sabtu: 08.00 - 17.00 WIB",
  "updated_at": "2026-10-26T11:39:49.52+00:00",
  "about_image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/business/1793014785724_hfv6ns.jpg",
  "about_badge_text": "Pak Heri • Owner",
  "about_title": "Spesialis Mebel Kayu Jati Belanda dan Kayu Solid Berkualitas",
  "about_story": "Kami di Yopan Kayu merupakan workshop mebel yang berfokus pada pengolahan kayu jati belanda (pinus solid) dan berbagai kayu solid pilihan, dikelola langsung oleh Pak Suheri (akrab disapa Pak Heri) di Tigaraksa. Nama Yopan Kayu kami ambil dari nama putra tercinta kami, sebagai wujud kesungguhan dan ketulusan kami dalam menghasilkan perabot yang rapi dan kuat untuk setiap keluarga.\n\nFokus utama kami adalah membuat aneka perabot kayu jati belanda solid, seperti meja kerja, meja makan, rak dinding, kitchen set, hingga set meja kursi kafe. Kayu jati belanda memiliki keunggulan warna cerah alami yang bersih, alur serat yang estetik, kuat, dan harganya jauh lebih bersahabat di kantong. Kami selalu memastikan setiap sambungan kayu dibuat kokoh, kayu diserut dan diamplas halus, serta difinishing rapi agar nyaman dipakai sehari-hari.\n\nSelain kayu jati belanda, kami juga siap melayani pembuatan mebel dengan jenis kayu solid lain (seperti Jati Jepara, Sungkai, atau Mahoni) sesuai permintaan Anda. Lewat website resmi ini, Anda bisa melihat hasil karya kami dan langsung berdiskusi santai lewat WhatsApp untuk konsultasi ukuran maupun pemesanan."
};

export const INITIAL_CATEGORIES: Category[] = [
  {
    "id": "cat-kursi-sofa",
    "name": "Kursi dan Sofa",
    "slug": "kursi-sofa",
    "created_at": "2026-09-29T06:28:40.708855+00:00",
    "updated_at": "2026-09-29T06:28:40.708855+00:00"
  },
  {
    "id": "cat-custom",
    "name": "Pesanan Kustom",
    "slug": "pesanan-kustom",
    "created_at": "2026-09-29T06:28:40.708855+00:00",
    "updated_at": "2026-09-29T06:28:40.708855+00:00"
  },
  {
    "id": "cat-1790739688832",
    "name": "Mimbar",
    "slug": "mimbar",
    "created_at": "2026-09-30T03:41:28.832+00:00",
    "updated_at": "2026-09-30T03:41:28.832+00:00"
  },
  {
    "id": "cat-1790740402525",
    "name": "Stand Toko",
    "slug": "stand-toko",
    "created_at": "2026-09-30T03:53:22.525+00:00",
    "updated_at": "2026-09-30T03:53:22.525+00:00"
  },
  {
    "id": "cat-1792490344688",
    "name": "Perlengkapan Makanan",
    "slug": "perlengkapan-makanan",
    "created_at": "2026-10-20T09:59:04.688+00:00",
    "updated_at": "2026-10-20T09:59:04.688+00:00"
  },
  {
    "id": "cat-1792491853295",
    "name": "Tempat Tidur",
    "slug": "tempat-tidur",
    "created_at": "2026-10-20T10:24:13.295+00:00",
    "updated_at": "2026-10-20T10:24:13.295+00:00"
  },
  {
    "id": "cat-meja",
    "name": "Ruang Tamu & Keluarga",
    "slug": "Ruang-Tamu-Keluarga",
    "created_at": "2026-09-29T06:28:40.708855+00:00",
    "updated_at": "2026-10-26T11:41:35.204+00:00"
  },
  {
    "id": "cat-1793015018053",
    "name": "Ruang Kerja",
    "slug": "ruang-kerja",
    "created_at": "2026-10-26T11:43:38.053+00:00",
    "updated_at": "2026-10-26T11:43:38.053+00:00"
  },
  {
    "id": "cat-lemari-rak",
    "name": "Penyimpanan dan Rak",
    "slug": "Meja-Lemari-Rak-Kabinet",
    "created_at": "2026-09-29T06:28:40.708855+00:00",
    "updated_at": "2026-10-26T11:55:49.215+00:00"
  }
];

export const HOME_INITIAL_PRODUCTS: Product[] = [
  {
    "id": "prod-1792491664181",
    "category_id": "cat-1793015018053",
    "name": "Meja Kerja",
    "slug": "meja-kerja",
    "description": "Tingkatkan kenyamanan dan produktivitas kerja Anda dengan Meja Kerja Kayu Mahoni berkualitas tinggi. Dibuat dari kayu mahoni solid pilihan yang terkenal dengan kepadatan dan keindahan seratnya, meja ini menawarkan perpaduan sempurna antara kekuatan struktural dan estetika hangat yang membuat ruang kerja atau kamar Anda tampak lebih berkelas.",
    "price": 2000000,
    "image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792491624311_pxl4ht.jpg",
    "is_active": true,
    "is_featured": false,
    "material": "Kayu Mahoni",
    "dimensions": "",
    "finish": "Finishing Halus & Rapi",
    "created_at": "2026-10-26T11:49:31.448+00:00",
    "updated_at": "2026-10-26T11:49:31.448+00:00"
  },
  {
    "id": "prod-1792749030733",
    "category_id": "cat-1793015018053",
    "name": "Meja Belajar Anak Kayu Jati Belanda",
    "slug": "meja-belajar-anak-kayu-jati-belanda",
    "description": "Meja belajar anak berbahan kayu jati Belanda dengan desain sederhana dan kokoh. Memiliki permukaan meja yang luas untuk mendukung kegiatan belajar, membaca, dan menulis. Cocok digunakan di rumah sebagai meja belajar anak dengan tampilan kayu alami yang memberikan kesan hangat dan rapi.",
    "price": 200000,
    "image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792749026318_ekwlwb.jpg",
    "is_active": true,
    "is_featured": false,
    "material": "Kayu Jati Belanda",
    "dimensions": "",
    "finish": "",
    "created_at": "2026-10-26T11:49:12.355+00:00",
    "updated_at": "2026-11-05T09:13:48.86+00:00"
  },
  {
    "id": "prod-1792749974455",
    "category_id": "cat-1793015018053",
    "name": "Meja Kerja Kayu Jati Belanda Finishing Bakar",
    "slug": "meja-kerja-kayu-jati-belanda-finishing-bakar",
    "description": "Meja kerja berbahan kayu jati Belanda dengan desain fungsional dan perpaduan warna kayu alami serta finishing bakar pada bagian laci. Dilengkapi tiga laci penyimpanan, satu rak terbuka di bagian tengah, dan rak samping bertingkat untuk membantu menata perlengkapan kerja. Meja ini cocok digunakan untuk menunjang aktivitas bekerja atau belajar di rumah dengan ruang penyimpanan yang praktis dan tampilan kayu yang menarik.",
    "price": 1800000,
    "image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792749971496_nhioej.jpg",
    "is_active": true,
    "is_featured": true,
    "material": "Kayu Jati Belanda",
    "dimensions": "",
    "finish": "Kombinasi warna alami dan finishing bakar",
    "created_at": "2026-10-26T11:48:48.786+00:00",
    "updated_at": "2026-11-05T09:13:54.617+00:00"
  },
  {
    "id": "prod-1792747402195",
    "category_id": "cat-meja",
    "name": "Tempat Tisu Kayu Jati Belanda Finishing Bakar",
    "slug": "tempat-tisu-kayu-jati-belanda-finishing-bakar",
    "description": "Tempat tisu ini terbuat dari kayu jati Belanda dengan finishing bakar yang memberi warna gelap dan corak serat yang khas. Tampilannya elegan dan mudah dipadukan dengan berbagai gaya interior. Produk ini sesuai untuk dipakai di meja makan, ruang tamu, maupun ruang kerja.",
    "price": 50000,
    "image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792747393570_7lt0yu.jpg",
    "is_active": true,
    "is_featured": false,
    "material": "Kayu Jati Belanda",
    "dimensions": "",
    "finish": "Bakar",
    "created_at": "2026-10-26T11:46:15.17+00:00",
    "updated_at": "2026-10-26T11:46:15.17+00:00"
  },
  {
    "id": "prod-1792746784625",
    "category_id": "cat-meja",
    "name": "Tempat Sendok Kayu Mahoni",
    "slug": "tempat-sendok-kayu-mahoni",
    "description": "Tempat sendok berbahan kayu mahoni ini dilengkapi laci kecil untuk menyimpan sendok, garpu, dan perlengkapan makan lainnya. Permukaannya halus dengan warna kayu yang cerah dan alami. Produk ini membantu menjaga meja makan atau dapur tetap rapi dan teratur.",
    "price": 100000,
    "image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792746779340_jjo7r5.jpg",
    "is_active": true,
    "is_featured": false,
    "material": "Kayu Mahoni",
    "dimensions": "",
    "finish": "",
    "created_at": "2026-10-26T11:46:06.895+00:00",
    "updated_at": "2026-10-26T11:46:06.895+00:00"
  },
  {
    "id": "prod-1792607058649",
    "category_id": "cat-meja",
    "name": "Asbak Kayu Jati Belanda",
    "slug": "asbak-kayu-jati-belanda",
    "description": "Asbak ini terbuat dari kayu jati Belanda dengan bingkai berfinishing bakar yang memberi corak gelap dan khas pada tepiannya. Bagian dalamnya berwarna terang sehingga tampak kontras dengan bingkainya. Bentuknya persegi panjang dan cukup lebar, cocok diletakkan di meja teras, ruang tamu, atau area santai.",
    "price": 50000,
    "image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792607043014_x3im8y.jpg",
    "is_active": true,
    "is_featured": false,
    "material": "Kayu Jati Belanda",
    "dimensions": "",
    "finish": "",
    "created_at": "2026-10-26T11:45:57.668+00:00",
    "updated_at": "2026-10-26T11:45:57.668+00:00"
  },
  {
    "id": "prod-1792607283670",
    "category_id": "cat-lemari-rak",
    "name": "Backdrop TV Kayu Jati",
    "slug": "backdrop-tv-kayu-jati",
    "description": "Backdrop TV ini terbuat dari kayu jati dengan desain yang menyatukan area televisi, rak pajangan, dan ruang penyimpanan dalam satu rangkaian. Penataan raknya membantu mengatur perangkat elektronik serta hiasan ruangan agar tampak rapi. Warna kayu yang hangat memberi kesan mewah pada ruang keluarga atau ruang tamu.",
    "price": 5000000,
    "image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792607280108_01jkyl.jpg",
    "is_active": true,
    "is_featured": true,
    "material": "Kayu Jati",
    "dimensions": "",
    "finish": "",
    "created_at": "2026-10-23T10:12:53.155+00:00",
    "updated_at": "2026-11-05T09:13:59.776+00:00"
  },
  {
    "id": "prod-1792749875312",
    "category_id": "cat-1790739688832",
    "name": "Mimbar Musala Kayu Jati Belanda",
    "slug": "mimbar-musala-kayu-jati-belanda",
    "description": "Mimbar musala berbahan kayu jati Belanda dengan desain klasik yang dilengkapi detail profil pada bagian atas, tiang samping, dan alas untuk memberikan tampilan yang elegan. Bagian tengah dihiasi panel kayu dengan finishing bakar berwarna gelap yang memberikan kontras dengan warna alami kayu. Produk ini cocok digunakan sebagai mimbar untuk menyampaikan ceramah, memberikan pengumuman, maupun menunjang kegiatan keagamaan di musala.",
    "price": 2000000,
    "image_url": "https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792749872432_6o5da4.jpg",
    "is_active": true,
    "is_featured": true,
    "material": "Kayu Jati Belanda",
    "dimensions": "",
    "finish": "Kombinasi warna alami dan finishing bakar",
    "created_at": "2026-10-23T10:04:35.312+00:00",
    "updated_at": "2026-11-05T09:14:02.974+00:00"
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Meja Kerja Kayu Jati Belanda',
    description: 'Pengerjaan meja kerja custom dari kayu jati belanda solid dengan finishing bakar untuk ruang kerja di Tigaraksa.',
    image_url: 'https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792749971496_nhioej.jpg',
    category: 'Ruang Kerja',
    location: 'Tigaraksa, Tangerang',
    created_at: new Date().toISOString()
  },
  {
    id: 'gal-2',
    title: 'Rak Kayu Jati Belanda Modular',
    description: 'Instalasi rak dinding ambalan kayu jati belanda dengan finishing natural untuk ruang baca dan koleksi.',
    image_url: 'https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792747534993_5q7qgg.jpg',
    category: 'Penyimpanan dan Rak',
    location: 'BSD City, Tangerang',
    created_at: new Date().toISOString()
  },
  {
    id: 'gal-3',
    title: 'Kursi Bulat Kayu Jati Belanda',
    description: 'Pengerjaan set kursi bulat berbahan kayu jati belanda solid finishing bakar tahan air untuk kafe dan ruang santai.',
    image_url: 'https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792749276641_3wtv4i.jpg',
    category: 'Kursi dan Sofa',
    location: 'Gading Serpong, Tangerang',
    created_at: new Date().toISOString()
  },
  {
    id: 'gal-4',
    title: 'Meja Bar Kayu Solid',
    description: 'Meja bar kayu solid bertekstur urat halus dipadu konstruksi kokoh untuk dapur bersih dan komersial.',
    image_url: 'https://unknmfxhuitptaeytzvf.supabase.co/storage/v1/object/public/products/1792491105406_ij1l1x.jpg',
    category: 'Penyimpanan dan Rak',
    location: 'Bintaro Jaya, Tangerang Selatan',
    created_at: new Date().toISOString()
  }
];
