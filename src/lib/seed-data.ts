import type { ItineraryDay } from "./types";

export interface SeedPackageInput {
  slug: string;
  title: string;
  subtitle: string;
  category: "Reguler" | "VIP" | "Plus Wisata" | "Ramadhan" | "Hemat";
  badge: string | null;
  durationDays: number;
  departureDate: string;
  departureMonth: string;
  departureCity: string;
  airline: string;
  hotelMakkah: string;
  hotelMakkahStars: number;
  hotelMakkahDistance: string;
  hotelMadinah: string;
  hotelMadinahStars: number;
  hotelMadinahDistance: string;
  priceQuad: number;
  priceTriple: number;
  priceDouble: number;
  dpAmount: number;
  quotaTotal: number;
  quotaRemaining: number;
  imageUrl: string;
  gallery: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  muthawwif: string;
  isFeatured: boolean;
  isActive: boolean;
}

export const SEED_PACKAGES: SeedPackageInput[] = [
  {
    slug: "umroh-reguler-berkah-9-hari",
    title: "Umroh Reguler Berkah 9 Hari",
    subtitle: "Penerbangan langsung Saudia Airlines & hotel pelataran Masjidil Haram",
    category: "Reguler",
    badge: "Best Seller",
    durationDays: 9,
    departureDate: "2027-01-18",
    departureMonth: "Januari 2027",
    departureCity: "Jakarta (CGK)",
    airline: "Saudia Airlines (Direct)",
    hotelMakkah: "Safwah Royale Orchid",
    hotelMakkahStars: 5,
    hotelMakkahDistance: "50m dari Pelataran Masjidil Haram",
    hotelMadinah: "Anwar Al Madinah Mövenpick",
    hotelMadinahStars: 5,
    hotelMadinahDistance: "80m dari Pintu Masjid Nabawi",
    priceQuad: 28900000,
    priceTriple: 31400000,
    priceDouble: 34500000,
    dpAmount: 5000000,
    quotaTotal: 45,
    quotaRemaining: 12,
    imageUrl: "/images/hero-makkah.jpg",
    gallery: [
      "/images/hero-makkah.jpg",
      "/images/madinah-nabawi.jpg",
      "/images/hotel-makkah.jpg",
    ],
    highlights: [
      "Direct Flight Saudia Airlines tanpa transit",
      "Hotel Bintang 5 di Makkah & Madinah (jalan kaki < 2 menit)",
      "2x Kesempatan Umroh dengan Muthawwif bersertifikat",
      "Kereta Cepat Haramain Madinah – Makkah (One Way)",
      "Free Zamzam 5 Liter & Perlengkapan Koper Eksklusif",
    ],
    itinerary: [
      {
        day: 1,
        title: "Keberangkatan Jakarta – Madinah",
        city: "Jakarta → Madinah",
        description:
          "Jamaah berkumpul di Terminal 3 Bandara Soekarno-Hatta 4 jam sebelum keberangkatan. Pembagian dokumen & seragam, lalu penerbangan langsung menuju Madinah dan check-in hotel.",
      },
      {
        day: 2,
        title: "Ziarah Raudhah & Masjid Nabawi",
        city: "Madinah",
        description:
          "Shalat Subuh berjamaah, ziarah makam Rasulullah SAW dan sahabat, serta pendampingan khusus masuk Raudhah sesuai jadwal Tasreh resmi.",
      },
      {
        day: 3,
        title: "City Tour Madinah",
        city: "Madinah",
        description:
          "Mengunjungi Masjid Quba (disunnahkan berwudhu dari hotel), Jabal Uhud, Masjid Qiblatain, dan Kebun Kurma dengan bus executive ber-AC.",
      },
      {
        day: 4,
        title: "Miqat Bir Ali – Perjalanan ke Makkah & Umroh Pertama",
        city: "Madinah → Makkah",
        description:
          "Mandi sunnah ihram, mengambil miqat di Masjid Dzulhulaifah (Bir Ali), perjalanan menuju Makkah via Kereta Cepat Haramain, check-in hotel, lalu melaksanakan Thawaf, Sa'i, dan Tahallul.",
      },
      {
        day: 5,
        title: "Ibadah Mandiri & Kajian Dhuha",
        city: "Makkah",
        description:
          "Fokus memperbanyak shalat berjamaah di Masjidil Haram, thawaf sunnah, dan kajian tadabbur sirah bersama Ustadz pembimbing.",
      },
      {
        day: 6,
        title: "City Tour Makkah & Miqat Ji'ronah (Umroh Kedua)",
        city: "Makkah",
        description:
          "Ziarah ke Jabal Tsur, Padang Arafah, Jabal Rahmah, Muzdalifah, Mina, dan mengambil miqat umroh kedua di Masjid Ji'ronah.",
      },
      {
        day: 7,
        title: "Ziarah Sejarah & Persiapan Kepulangan",
        city: "Makkah",
        description:
          "Memaksimalkan ibadah di Masjidil Haram serta sesi muhasabah dan evaluasi manasik sebelum kepulangan.",
      },
      {
        day: 8,
        title: "Thawaf Wada' – City Tour Jeddah – Kepulangan",
        city: "Makkah → Jeddah",
        description:
          "Melaksanakan Thawaf Wada', perjalanan menuju Jeddah mengunjungi Corniche & Masjid Terapung, lalu menuju Bandara King Abdulaziz untuk penerbangan pulang.",
      },
      {
        day: 9,
        title: "Tiba di Tanah Air",
        city: "Jakarta",
        description:
          "InsyaAllah tiba di Bandara Soekarno-Hatta Jakarta, pembagian air Zamzam 5L, dan penutupan rombongan.",
      },
    ],
    included: [
      "Tiket pesawat PP kelas ekonomi Saudia Airlines (Direct)",
      "Visa Umroh resmi & asuransi perjalanan Saudi",
      "Hotel Bintang 5 di Makkah & Madinah sesuai paket",
      "Makan 3x sehari menu Indonesia prasmanan",
      "Kereta Cepat Haramain Madinah – Makkah",
      "Pembimbing Ibadah (Ustadz) & Muthawwif berpengalaman",
      "Perlengkapan lengkap (Koper 24 inch, kain ihram/mukena, tas paspor, buku manasik)",
      "Air Zamzam 5 liter (sesuai regulasi maskapai)",
    ],
    excluded: [
      "Pembuatan / perpanjangan paspor",
      "Vaksin Meningitis & Polio sesuai ketentuan Kemenkes",
      "Pengeluaran pribadi (laundry, telepon, oleh-oleh)",
      "Kelebihan bagasi di luar ketentuan maskapai (2x23 kg)",
    ],
    muthawwif: "Ust. H. Ahmad Ridwan, Lc., M.A.",
    isFeatured: true,
    isActive: true,
  },
  {
    slug: "umroh-vip-eksekutif-haram-view",
    title: "Umroh VIP Eksekutif Haram View",
    subtitle: "Kemudahan ibadah maksimal dengan hotel tepat di pelataran Ka'bah",
    category: "VIP",
    badge: "VIP Haram",
    durationDays: 10,
    departureDate: "2027-02-12",
    departureMonth: "Februari 2027",
    departureCity: "Jakarta (CGK)",
    airline: "Garuda Indonesia (Direct)",
    hotelMakkah: "Makkah Clock Royal Tower Fairmont",
    hotelMakkahStars: 5,
    hotelMakkahDistance: "0m tepat di Pelataran Masjidil Haram",
    hotelMadinah: "The Oberoi Madinah",
    hotelMadinahStars: 5,
    hotelMadinahDistance: "20m dari Pintu Utama Masjid Nabawi",
    priceQuad: 42500000,
    priceTriple: 46800000,
    priceDouble: 52000000,
    dpAmount: 10000000,
    quotaTotal: 30,
    quotaRemaining: 7,
    imageUrl: "/images/hotel-makkah.jpg",
    gallery: [
      "/images/hotel-makkah.jpg",
      "/images/hero-makkah.jpg",
      "/images/madinah-nabawi.jpg",
    ],
    highlights: [
      "Garuda Indonesia Direct + Lounge Executive Soekarno-Hatta",
      "Hotel Fairmont Clock Tower (akses lift langsung ke pelataran)",
      "The Oberoi Madinah tepat di depan gerbang wanita & pria",
      "Rombongan kecil eksklusif maksimal 25-30 jamaah",
      "Layanan kursi roda & pendampingan pribadi untuk lansia",
    ],
    itinerary: [
      {
        day: 1,
        title: "VIP Lounge & Keberangkatan Jakarta – Madinah",
        city: "Jakarta → Madinah",
        description:
          "Handling bagasi VIP dari pintu kedatangan Terminal 3, akses executive lounge, dan penerbangan langsung Garuda Indonesia menuju Madinah.",
      },
      {
        day: 2,
        title: "Ibadah Masjid Nabawi & Ziarah Raudhah",
        city: "Madinah",
        description:
          "Check-in di The Oberoi Madinah yang berjarak 20 meter dari pelataran. Ziarah makam Nabi & sesi khusus Raudhah.",
      },
      {
        day: 3,
        title: "City Tour Madinah & Kajian Sirah",
        city: "Madinah",
        description:
          "Ziarah ke Masjid Quba, Jabal Uhud, dan Museum Al-Qur'an bersama pembimbing khusus.",
      },
      {
        day: 4,
        title: "Haramain Business Class menuju Makkah",
        city: "Madinah → Makkah",
        description:
          "Mengambil miqat di Bir Ali, lalu perjalanan nyaman dengan Kereta Cepat Haramain kelas Business menuju Makkah & pelaksanaan Umroh pertama.",
      },
      {
        day: 5,
        title: "Fokus Ibadah & Private Tausiyah",
        city: "Makkah",
        description:
          "Shalat fardhu berjamaah dengan akses tercepat dari Clock Tower dan kajian eksklusif di hotel.",
      },
      {
        day: 6,
        title: "Ziarah Makkah & Museum Wahyu Hira",
        city: "Makkah",
        description:
          "Mengunjungi Arafah, Mina, Hira Cultural District, serta miqat Ji'ronah untuk Umroh sunnah kedua.",
      },
      {
        day: 7,
        title: "City Tour Thaif Sejuk",
        city: "Makkah → Thaif",
        description:
          "Perjalanan sehari penuh ke kota pegunungan Thaif: Masjid Abdullah bin Abbas, pabrik parfum mawar, dan santap siang khas Arab.",
      },
      {
        day: 8,
        title: "Ibadah Penutup di Masjidil Haram",
        city: "Makkah",
        description:
          "Khataman doa bersama serta pembekalan istiqamah pasca umroh.",
      },
      {
        day: 9,
        title: "Thawaf Wada' & Kepulangan",
        city: "Makkah → Jeddah",
        description:
          "Thawaf Wada' setelah Subuh, santap siang seafood di tepi Laut Merah Jeddah, lalu penerbangan malam ke Jakarta.",
      },
      {
        day: 10,
        title: "Tiba di Jakarta",
        city: "Jakarta",
        description:
          "Kepulangan di Terminal 3 Bandara Soekarno-Hatta dengan layanan handling bagasi hingga area penjemputan.",
      },
    ],
    included: [
      "Tiket PP Garuda Indonesia Direct + Executive Lounge CGK",
      "Hotel Fairmont Makkah & The Oberoi Madinah",
      "Kereta Cepat Haramain Business Class",
      "Fullboard Buffet Hotel Bintang 5 & Tour Thaif termasuk makan siang",
      "Visa Umroh, Asuransi Syariah & Tasreh Raudhah",
      "Perlengkapan VIP Cabin & Bagasi + Free Al-Baik & Zamzam 5L",
    ],
    excluded: [
      "Upgrade kelas Business pesawat (tersedia sesuai permintaan)",
      "Pembuatan paspor & vaksinasi kesehatan",
      "Kebutuhan pribadi jamaah",
    ],
    muthawwif: "KH. Dr. Syarif Hidayatullah, Lc., M.A.",
    isFeatured: true,
    isActive: true,
  },
  {
    slug: "umroh-plus-turki-istanbul-cappadocia",
    title: "Umroh Plus Turki Istanbul & Cappadocia",
    subtitle: "Perpaduan ibadah khusyuk di Haramain & tadabbur sejarah Utsmani",
    category: "Plus Wisata",
    badge: "Seat Terbatas",
    durationDays: 12,
    departureDate: "2027-02-25",
    departureMonth: "Februari 2027",
    departureCity: "Jakarta (CGK)",
    airline: "Turkish Airlines",
    hotelMakkah: "Swissôtel Al Maqam Makkah",
    hotelMakkahStars: 5,
    hotelMakkahDistance: "60m dari Pelataran Masjidil Haram",
    hotelMadinah: "Pullman Zamzam Madinah",
    hotelMadinahStars: 5,
    hotelMadinahDistance: "100m dari Masjid Nabawi",
    priceQuad: 37900000,
    priceTriple: 40900000,
    priceDouble: 44500000,
    dpAmount: 7500000,
    quotaTotal: 35,
    quotaRemaining: 9,
    imageUrl: "/images/istanbul-turki.jpg",
    gallery: [
      "/images/istanbul-turki.jpg",
      "/images/hero-makkah.jpg",
      "/images/madinah-nabawi.jpg",
    ],
    highlights: [
      "Penerbangan nyaman Turkish Airlines (Free City Tour & Bagasi 30kg)",
      "4 Hari Eksplorasi Istanbul, Bursa & Cappadocia (Bosphorus Cruise)",
      "Hotel Bintang 5 di Turki, Makkah & Madinah",
      "Restoran Halal terjamin di seluruh rute perjalanan",
      "Include Tiket Masuk Museum Topkapi & Underground City",
    ],
    itinerary: [
      {
        day: 1,
        title: "Jakarta – Istanbul",
        city: "Jakarta → Istanbul",
        description:
          "Keberangkatan dari Bandara Soekarno-Hatta menggunakan Turkish Airlines menuju Istanbul.",
      },
      {
        day: 2,
        title: "Eksplorasi Kota Tua Istanbul",
        city: "Istanbul",
        description:
          "Mengunjungi Hagia Sophia, Blue Mosque, Hippodrome Square, Topkapi Palace, dan shalat di Masjid Eyüp Sultan.",
      },
      {
        day: 3,
        title: "Istanbul – Bursa – Cappadocia",
        city: "Bursa → Cappadocia",
        description:
          "Mengunjungi Masjid Agung Ulu Camii Bursa dan Makam Osman Gazi, kemudian menuju wilayah eksotis Cappadocia.",
      },
      {
        day: 4,
        title: "Cappadocia & Bosphorus Experience",
        city: "Cappadocia → Istanbul",
        description:
          "Opsi naik Balon Udara saat fajar, menjelajahi lembah batu Göreme & Kota Bawah Tanah, kembali ke Istanbul untuk Bosphorus Cruise.",
      },
      {
        day: 5,
        title: "Istanbul – Madinah",
        city: "Istanbul → Madinah",
        description:
          "Belanja oleh-oleh di Grand Bazaar lalu penerbangan menuju Madinah Al-Munawwarah dan check-in hotel.",
      },
      {
        day: 6,
        title: "Ibadah Nabawi & Raudhah",
        city: "Madinah",
        description:
          "Memperbanyak ibadah di Masjid Nabawi dan ziarah Raudhah terjadwal.",
      },
      {
        day: 7,
        title: "Ziarah Madinah",
        city: "Madinah",
        description:
          "City tour Masjid Quba, Jabal Uhud, Percetakan Al-Qur'an, dan Pasar Kurma.",
      },
      {
        day: 8,
        title: "Miqat Bir Ali – Umroh di Makkah",
        city: "Madinah → Makkah",
        description:
          "Berihram dari Bir Ali menuju Makkah, lalu melaksanakan rukun Umroh pertama.",
      },
      {
        day: 9,
        title: "Ziarah Makkah & Umroh Kedua",
        city: "Makkah",
        description:
          "City tour kota Makkah dilanjutkan mengambil miqat di Ji'ronah.",
      },
      {
        day: 10,
        title: "Fokus Ibadah di Masjidil Haram",
        city: "Makkah",
        description:
          "Ibadah mandiri, thawaf sunnah, dan muhasabah akhir perjalanan.",
      },
      {
        day: 11,
        title: "Thawaf Wada' – Jeddah – Istanbul",
        city: "Jeddah → Istanbul",
        description:
          "Thawaf Wada', perjalanan ke Jeddah, lalu penerbangan kembali via Istanbul.",
      },
      {
        day: 12,
        title: "Tiba di Jakarta",
        city: "Jakarta",
        description:
          "InsyaAllah tiba kembali di Tanah Air dengan membawa kenangan ibadah yang mabrur.",
      },
    ],
    included: [
      "Tiket pesawat PP Turkish Airlines + penerbangan domestik Turki",
      "Hotel Bintang 5 di Istanbul, Cappadocia, Madinah & Makkah",
      "Private Bosphorus Cruise & Tiket Wisata Sejarah",
      "Visa Umroh & e-Visa / Bebas Visa Turki (sesuai paspor RI)",
      "Tour Leader profesional & Ustadz pembimbing ibadah",
      "Makan 3x sehari + Air Zamzam 5L",
    ],
    excluded: [
      "Tiket naik Balon Udara Cappadocia (opsional sesuai cuaca)",
      "Tipping guide & driver Turki ($5/hari)",
      "Pembuatan paspor & vaksinasi meningitis",
    ],
    muthawwif: "Ust. H. Fahmi Al-Faruq, Lc.",
    isFeatured: true,
    isActive: true,
  },
  {
    slug: "umroh-plus-aqsa-jordan-14-hari",
    title: "Umroh Plus Jejak Rasul Aqsa & Jordan",
    subtitle: "Menghidupkan ziarah 3 Masjid Suci: Haram, Nabawi, dan Al-Aqsa",
    category: "Plus Wisata",
    badge: "Program Khusus",
    durationDays: 14,
    departureDate: "2027-03-14",
    departureMonth: "Maret 2027",
    departureCity: "Jakarta (CGK)",
    airline: "Royal Jordanian",
    hotelMakkah: "Hilton Suites Jabal Omar",
    hotelMakkahStars: 5,
    hotelMakkahDistance: "70m dari Pelataran Masjidil Haram",
    hotelMadinah: "Frontel Al Harithia",
    hotelMadinahStars: 5,
    hotelMadinahDistance: "60m dari Pintu Masjid Nabawi",
    priceQuad: 46900000,
    priceTriple: 50500000,
    priceDouble: 54900000,
    dpAmount: 10000000,
    quotaTotal: 25,
    quotaRemaining: 6,
    imageUrl: "/images/aqsa-jerusalem.jpg",
    gallery: [
      "/images/aqsa-jerusalem.jpg",
      "/images/hero-makkah.jpg",
      "/images/madinah-nabawi.jpg",
    ],
    highlights: [
      "Shalat Jumat penuh berkah di kompleks Masjidil Aqsa",
      "Ziarah Makam Nabi Ibrahim AS (Hebron), Gua Ashabul Kahfi & Laut Mati",
      "Eksplorasi keajaiban dunia Petra di Yordania",
      "Pengurusan Visa Al-Aqsa & Yordania secara resmi dan aman",
      "Pembimbing ahli sejarah kenabian (Sirah Nabawiyah)",
    ],
    itinerary: [
      {
        day: 1,
        title: "Jakarta – Amman",
        city: "Jakarta → Amman",
        description:
          "Penerbangan Royal Jordanian dari Jakarta menuju Bandara Queen Alia Amman.",
      },
      {
        day: 2,
        title: "Amman – Gua Ashabul Kahfi – Jerusalem",
        city: "Amman → Jerusalem",
        description:
          "Mengunjungi Gua Ashabul Kahfi dan Pohon Sahabi, lalu menyeberangi perbatasan menuju Jerusalem.",
      },
      {
        day: 3,
        title: "Ibadah di Masjidil Aqsa & Dome of the Rock",
        city: "Jerusalem",
        description:
          "Shalat Subuh hingga Isya di kompleks Al-Aqsa, Masjid Al-Qibli, Qubbah As-Sakhrah, dan ziarah kota tua Jerusalem.",
      },
      {
        day: 4,
        title: "Hebron – Bethlehem – Jericho",
        city: "Palestina",
        description:
          "Ziarah ke Masjid Ibrahim di Hebron (Makam Nabi Ibrahim, Ishaq, Yaqub AS) serta kota tertua Jericho.",
      },
      {
        day: 5,
        title: "Jerusalem – Laut Mati – Petra",
        city: "Yordania",
        description:
          "Kembali ke Yordania mengunjungi Laut Mati dan Maqam Nabi Syu'aib AS menuju Wadi Musa.",
      },
      {
        day: 6,
        title: "Petra – Amman – Madinah",
        city: "Petra → Madinah",
        description:
          "Mengagumi situs kuno Petra lalu terbang menuju Madinah Al-Munawwarah.",
      },
      {
        day: 7,
        title: "Masjid Nabawi & Raudhah",
        city: "Madinah",
        description:
          "Ziarah makam Rasulullah SAW, Raudhah, dan memperbanyak ibadah di Masjid Nabawi.",
      },
      {
        day: 8,
        title: "City Tour Madinah",
        city: "Madinah",
        description:
          "Masjid Quba, Jabal Uhud, Masjid Khandaq, dan Kebun Kurma.",
      },
      {
        day: 9,
        title: "Miqat Bir Ali – Umroh Pertama",
        city: "Madinah → Makkah",
        description:
          "Berihram di Bir Ali dan melaksanakan rangkaian Umroh pertama setibanya di Makkah.",
      },
      {
        day: 10,
        title: "Ibadah & Kajian Sirah",
        city: "Makkah",
        description:
          "Shalat berjamaah & tadabbur perjalanan 3 masjid suci.",
      },
      {
        day: 11,
        title: "Ziarah Makkah & Miqat Ji'ronah",
        city: "Makkah",
        description:
          "Arafah, Mina, Jabal Rahmah, dan Umroh kedua.",
      },
      {
        day: 12,
        title: "Ibadah Mandiri Makkah",
        city: "Makkah",
        description:
          "Kesempatan thawaf sunnah & i'tikaf di Masjidil Haram.",
      },
      {
        day: 13,
        title: "Thawaf Wada' – Jeddah – Amman",
        city: "Makkah → Amman",
        description:
          "Thawaf Wada' dan penerbangan pulang via Amman.",
      },
      {
        day: 14,
        title: "Tiba di Jakarta",
        city: "Jakarta",
        description:
          "Tiba kembali di Bandara Soekarno-Hatta Jakarta.",
      },
    ],
    included: [
      "Tiket PP Royal Jordanian + Amman-Madinah-Jeddah",
      "Visa Yordania, Izin Masuk Al-Aqsa & Visa Umroh",
      "Hotel Bintang 4/5 di Jerusalem, Amman, Madinah & Makkah",
      "Tiket Masuk Petra & Border Tax keluar masuk negara",
      "Ustadz Sejarawan Islam & Tour Leader berpengalaman",
    ],
    excluded: [
      "Tipping guide lokal Yordania & Palestina ($7/hari)",
      "Pembuatan paspor minimal masa berlaku 8 bulan",
      "Pengeluaran pribadi",
    ],
    muthawwif: "Ust. H. Lukman Hakim, M.Pd.I.",
    isFeatured: false,
    isActive: true,
  },
  {
    slug: "umroh-awal-ramadhan-12-hari",
    title: "Umroh Awal Ramadhan Penuh Maghfirah",
    subtitle: "Rasakan nikmatnya berbuka puasa & tarawih di Masjidil Haram",
    category: "Ramadhan",
    badge: "Best Seller",
    durationDays: 12,
    departureDate: "2027-02-08",
    departureMonth: "Februari 2027",
    departureCity: "Jakarta (CGK)",
    airline: "Saudia Airlines (Direct)",
    hotelMakkah: "Conrad Jabal Omar Makkah",
    hotelMakkahStars: 5,
    hotelMakkahDistance: "60m dari Gerbang King Fahd",
    hotelMadinah: "Dallah Taibah Hotel",
    hotelMadinahStars: 5,
    hotelMadinahDistance: "70m dari Pelataran Nabawi",
    priceQuad: 39500000,
    priceTriple: 43000000,
    priceDouble: 47500000,
    dpAmount: 7500000,
    quotaTotal: 40,
    quotaRemaining: 11,
    imageUrl: "/images/madinah-nabawi.jpg",
    gallery: [
      "/images/madinah-nabawi.jpg",
      "/images/hero-makkah.jpg",
      "/images/hotel-makkah.jpg",
    ],
    highlights: [
      "Pahala umroh di bulan Ramadhan setara dengan pahala haji (HR. Bukhari)",
      "Paket Sahur & Iftar hangat cita rasa Nusantara di hotel dekat masjid",
      "Tarawih & Qiyamul Lail berjamaah langsung bersama Imam Haramain",
      "Hotel sangat dekat demi menjaga stamina berpuasa",
      "Kajian Ramadhan harian & program khataman Al-Qur'an jamaah",
    ],
    itinerary: [
      {
        day: 1,
        title: "Jakarta – Madinah (Menyambut Awal Ramadhan)",
        city: "Jakarta → Madinah",
        description:
          "Berangkat menuju Madinah dengan Saudia Airlines Direct, check-in hotel dan persiapan sahur pertama.",
      },
      {
        day: 2,
        title: "Puasa & Tarawih di Masjid Nabawi",
        city: "Madinah",
        description:
          "Menikmati suasana iftar di pelataran Masjid Nabawi serta shalat Tarawih berjamaah dan ziarah Raudhah.",
      },
      {
        day: 3,
        title: "Ziarah Quba & Tadarus Bersama",
        city: "Madinah",
        description:
          "City tour pagi hari di Madinah agar tetap hemat energi saat berpuasa, dilanjutkan khataman juz siang hari.",
      },
      {
        day: 4,
        title: "I'tikaf Ringan & Kajian Ramadhan",
        city: "Madinah",
        description:
          "Memaksimalkan ibadah di Raudhah dan Masjid Nabawi sebelum bertolak ke Makkah.",
      },
      {
        day: 5,
        title: "Miqat Bir Ali – Umroh Ramadhan",
        city: "Madinah → Makkah",
        description:
          "Mengambil miqat di Bir Ali, tiba di Makkah menjelang sore/malam, lalu menunaikan Umroh setelah berbuka puasa agar lebih bugar.",
      },
      {
        day: 6,
        title: "Puasa & Tarawih di Masjidil Haram",
        city: "Makkah",
        description:
          "Shalat berjamaah, tadarus, berbuka puasa bersama kurma & zamzam di depan Ka'bah.",
      },
      {
        day: 7,
        title: "Ziarah Makkah",
        city: "Makkah",
        description:
          "Mengunjungi Padang Arafah, Jabal Rahmah, dan Mina.",
      },
      {
        day: 8,
        title: "Umroh Kedua dari Tan'im / Ji'ronah",
        city: "Makkah",
        description:
          "Kesempatan melaksanakan umroh sunnah di malam hari agar sejuk dan nyaman.",
      },
      {
        day: 9,
        title: "Program Khataman Al-Qur'an & Doa Bersama",
        city: "Makkah",
        description:
          "Doa khatam Al-Qur'an dan tausiyah penguatan iman.",
      },
      {
        day: 10,
        title: "Ibadah Mandiri di Masjidil Haram",
        city: "Makkah",
        description:
          "Memperbanyak sedekah iftar & i'tikaf di Baitullah.",
      },
      {
        day: 11,
        title: "Thawaf Wada' – Jeddah – Jakarta",
        city: "Jeddah → Jakarta",
        description:
          "Thawaf Wada' lalu perjalanan menuju Bandara Jeddah untuk kepulangan.",
      },
      {
        day: 12,
        title: "Tiba di Indonesia",
        city: "Jakarta",
        description:
          "Tiba di Jakarta dengan selamat dan berkah Ramadhan.",
      },
    ],
    included: [
      "Tiket pesawat PP Saudia Airlines Direct",
      "Hotel Conrad Makkah & Dallah Taibah Madinah",
      "Makan Sahur & Berbuka Puasa (Iftar) menu Indonesia + Takjil",
      "Visa Umroh Ramadhan & Asuransi Perjalanan",
      "Pembimbing ibadah khusus Ramadhan & Air Zamzam 5L",
    ],
    excluded: [
      "Paspor & vaksinasi meningitis",
      "Pengeluaran pribadi & dam/sedekah sukarela",
    ],
    muthawwif: "Ust. H. Muhammad Nasir, Lc.",
    isFeatured: false,
    isActive: true,
  },
  {
    slug: "umroh-keluarga-syawal-ekonomis",
    title: "Umroh Keluarga Syawal Ekonomis",
    subtitle: "Keberangkatan nyaman dari Surabaya dengan biaya ramah keluarga",
    category: "Hemat",
    badge: "Promo Keluarga",
    durationDays: 9,
    departureDate: "2027-04-19",
    departureMonth: "April 2027",
    departureCity: "Surabaya (SUB)",
    airline: "Saudia Airlines (Direct)",
    hotelMakkah: "Azka Al Safa Makkah",
    hotelMakkahStars: 4,
    hotelMakkahDistance: "200m jalan datar ke Masjidil Haram",
    hotelMadinah: "Concorde Dar Al Khair",
    hotelMadinahStars: 4,
    hotelMadinahDistance: "120m dari Masjid Nabawi",
    priceQuad: 24900000,
    priceTriple: 26800000,
    priceDouble: 29200000,
    dpAmount: 3500000,
    quotaTotal: 45,
    quotaRemaining: 19,
    imageUrl: "/images/jamaah-keberangkatan.jpg",
    gallery: [
      "/images/jamaah-keberangkatan.jpg",
      "/images/hero-makkah.jpg",
      "/images/madinah-nabawi.jpg",
    ],
    highlights: [
      "Keberangkatan langsung dari Bandara Juanda Surabaya (SUB)",
      "DP ringan mulai Rp 3,5 Juta & cicilan syariah tanpa riba",
      "Akses jalan hotel datar tanpa tanjakan curam, ramah keluarga & lansia",
      "Diskon grup keluarga minimal 4 orang",
      "Manasik online & tatap muka sebelum berangkat",
    ],
    itinerary: [
      {
        day: 1,
        title: "Surabaya – Jeddah – Madinah",
        city: "Surabaya → Madinah",
        description:
          "Kumpul di Terminal 2 Bandara Juanda Surabaya, penerbangan menuju Jeddah/Madinah dan istirahat di hotel.",
      },
      {
        day: 2,
        title: "Masjid Nabawi & Ziarah Raudhah",
        city: "Madinah",
        description:
          "Shalat berjamaah di Masjid Nabawi dan pendampingan masuk Raudhah.",
      },
      {
        day: 3,
        title: "City Tour Madinah",
        city: "Madinah",
        description:
          "Mengunjungi Masjid Quba, Jabal Uhud, dan Kebun Kurma.",
      },
      {
        day: 4,
        title: "Miqat Bir Ali – Umroh Pertama",
        city: "Madinah → Makkah",
        description:
          "Perjalanan bus executive menuju Makkah setelah mengambil miqat di Bir Ali, lalu melaksanakan Umroh.",
      },
      {
        day: 5,
        title: "Ibadah Mandiri di Masjidil Haram",
        city: "Makkah",
        description:
          "Waktu luang untuk memperbanyak ibadah wajib dan sunnah.",
      },
      {
        day: 6,
        title: "City Tour Makkah & Miqat Ji'ronah",
        city: "Makkah",
        description:
          "Mengunjungi Arafah, Muzdalifah, Mina & Umroh sunnah kedua.",
      },
      {
        day: 7,
        title: "Kajian Keluarga Sakinah & Ibadah",
        city: "Makkah",
        description:
          "Tausiyah keluarga di Tanah Suci dan ibadah mandiri.",
      },
      {
        day: 8,
        title: "Thawaf Wada' – Jeddah – Surabaya",
        city: "Makkah → Surabaya",
        description:
          "Thawaf Wada', city tour Jeddah, dan penerbangan pulang.",
      },
      {
        day: 9,
        title: "Tiba di Surabaya",
        city: "Surabaya",
        description:
          "Tiba di Bandara Juanda Surabaya dengan selamat dan pembagian Zamzam.",
      },
    ],
    included: [
      "Tiket PP Saudia Airlines dari Surabaya (SUB)",
      "Hotel Bintang 4 nyaman dekat masjid di Makkah & Madinah",
      "Makan 3x sehari menu Indonesia",
      "Bus AC Executive, Visa Umroh & Asuransi Perjalanan",
      "Koper, seragam batik Al-Mabrur Wisata, buku doa & Zamzam 5L",
    ],
    excluded: [
      "Paspor & vaksinasi meningitis",
      "Biaya transportasi dari kota asal menuju Surabaya",
    ],
    muthawwif: "Ust. H. Abdurrahman Wahid, S.Ag.",
    isFeatured: false,
    isActive: true,
  },
];

export const SEED_ARTICLES = [
  {
    slug: "panduan-lengkap-tata-cara-umroh-sesuai-sunnah",
    title: "Panduan Lengkap Tata Cara Ibadah Umroh Sesuai Sunnah Rasulullah SAW",
    category: "Panduan Manasik",
    excerpt:
      "Pelajari 5 rukun dan wajib umroh mulai dari niat ihram di miqat, thawaf tujuh putaran, sa'i antara Shafa dan Marwah, hingga tahallul dengan tenang.",
    content: `Ibadah umroh merupakan perjalanan spiritual yang membutuhkan persiapan ilmu agar setiap rangkaian ibadah sah dan bernilai pahala maksimal. Berikut ringkasan tata cara umroh sesuai tuntunan sunnah:

1. Persiapan & Ihram dari Miqat
Sebelum melintasi batas miqat (seperti Bir Ali bagi jamaah dari Madinah atau di dalam pesawat saat melintasi Yalamlam), jamaah disunnahkan mandi wajib/sunnah ihram, memakai wewangian di badan (bukan di kain ihram), lalu mengenakan pakaian ihram. Setelah itu berniat: "Labbaikallahumma 'Umratan".

2. Menjaga Larangan Ihram
Selama dalam keadaan ihram, jamaah wajib menjaga diri dari larangan ihram seperti memakai pakaian berjahit (bagi laki-laki), menutup wajah/memakai sarung tangan (bagi wanita), memotong kuku/rambut, memakai parfum, dan berbuat rafats/fusuq/jidal.

3. Thawaf Mengelilingi Ka'bah 7 Putaran
Setibanya di Masjidil Haram dalam keadaan suci dari hadats, jamaah menuju Hajar Aswad dan memulai thawaf 7 putaran berlawanan arah jarum jam dengan Ka'bah di sebelah kiri. Disunnahkan membaca doa sapu jagat antara Rukun Yamani dan Hajar Aswad, serta shalat sunnah 2 rakaat di belakang Maqam Ibrahim.

4. Sa'i Antara Bukit Shafa dan Marwah
Setelah minum air Zamzam, jamaah menuju Bukit Shafa untuk memulai sa'i sebanyak 7 kali perjalanan (berakhir di Bukit Marwah). Di antara dua pilar hijau, jamaah laki-laki disunnahkan berlari-lari kecil.

5. Tahallul (Mencukur atau Memendekkan Rambut)
Sebagai penutup rukun umroh, jamaah melakukan tahallul. Laki-laki lebih utama menggundul habis (halq) atau memendekkan rambut secara merata, sedangkan wanita cukup memotong ujung rambut sepanjang satu ruas jari. Alhamdulillah, rangkaian umroh telah sempurna.`,
    imageUrl: "/images/hero-makkah.jpg",
    author: "Ust. H. Ahmad Ridwan, Lc., M.A.",
    readMinutes: 6,
    publishedAt: "2026-11-18",
    isPublished: true,
  },
  {
    slug: "checklist-dokumen-vaksinasi-umroh-terbaru",
    title: "Checklist Dokumen & Persiapan Vaksinasi Jamaah Umroh Terbaru",
    category: "Persiapan Ibadah",
    excerpt:
      "Pastikan paspor, kartu vaksin meningitis, KTP, KK, dan dokumen pendukung lainnya lengkap sebelum jadwal keberangkatan agar proses visa berjalan lancar.",
    content: `Kelengkapan administrasi adalah kunci kelancaran penerbitan visa umroh melalui sistem SISKOPATUH dan Nusuk. Berikut daftar dokumen yang perlu disiapkan minimal 30 hari sebelum keberangkatan:

• Paspor Asli yang masih berlaku minimal 7 bulan sebelum tanggal kepulangan, dengan nama minimal 2 kata (disarankan 3 kata untuk kelancaran sistem).
• Fotokopi KTP dan Kartu Keluarga (KK) terbaru yang jelas terbaca.
• Pas Foto berwarna ukuran 4x6 sebanyak 4 lembar dengan latar belakang putih, fokus wajah 80%, dan kerudung gelap bagi muslimah.
• Sertifikat Vaksinasi Meningitis (ICV / Buku Kuning) yang berlaku dan Vaksin Polio sesuai edaran terbaru Kementerian Kesehatan RI.
• Fotokopi Buku Nikah bagi pasangan suami istri yang berangkat bersama, atau Akta Kelahiran bagi anak yang berangkat bersama orang tua.

Tim administrasi Al-Mabrur Wisata akan mendampingi proses verifikasi berkas secara digital dan fisik sejak hari pertama pendaftaran melalui fitur Cek Status Dokumen.`,
    imageUrl: "/images/jamaah-keberangkatan.jpg",
    author: "Tim Operasional Al-Mabrur Wisata",
    readMinutes: 4,
    publishedAt: "2026-11-24",
    isPublished: true,
  },
  {
    slug: "tips-nyaman-umroh-bersama-lansia-dan-keluarga",
    title: "7 Tips Nyaman Menjalankan Umroh Bersama Orang Tua Lansia & Keluarga",
    category: "Tips Perjalanan",
    excerpt:
      "Mulai dari pemilihan jarak hotel di pelataran hingga manajemen energi saat thawaf dan sa'i agar orang tua tercinta tetap bugar dan khusyuk beribadah.",
    content: `Mengajak orang tua atau anggota keluarga lanjut usia menunaikan umroh adalah bentuk bakti yang sangat mulia. Agar perjalanan terasa ringan dan membahagiakan, perhatikan beberapa tips berikut:

1. Pilih Hotel Dekat Pelataran Masjid
Jarak hotel yang terlalu jauh menguras tenaga sebelum masuk masjid. Memilih hotel berjarak 0–100 meter membuat orang tua mudah beristirahat di kamar di antara waktu shalat.

2. Manfaatkan Penerbangan Direct & Kereta Cepat
Hindari transit panjang yang melelahkan. Penerbangan langsung Jakarta–Madinah/Jeddah serta Kereta Cepat Haramain memangkas waktu tempuh darat dari 6 jam menjadi sekitar 2,5 jam saja.

3. Gunakan Jasa Kursi Roda Resmi Bila Diperlukan
Jangan memaksakan thawaf dan sa'i berjalan kaki jika lutut orang tua terasa nyeri. Di Masjidil Haram tersedia jalur khusus kursi roda dan skuter elektrik di lantai atas yang sangat aman.

4. Bawa Obat Pribadi & Vitamin
Siapkan obat rutin dengan resep dokter, plester kaki, pelembap bibir/kulit untuk udara kering Saudi, serta minum air Zamzam secara berkala agar terhindar dari dehidrasi.`,
    imageUrl: "/images/hotel-makkah.jpg",
    author: "dr. Siti Rahmah & Tim Muthawwif",
    readMinutes: 5,
    publishedAt: "2026-11-29",
    isPublished: true,
  },
  {
    slug: "mengenal-5-pasti-umroh-kemenag-travel-resmi",
    title: "Mengenal Program 5 Pasti Umroh Kemenag Sebelum Memilih Biro Travel",
    category: "Berita Al-Mabrur",
    excerpt:
      "Hindari risiko penipuan perjalanan ibadah dengan memeriksa izin PPIU resmi, kepastian jadwal terbang, harga wajar, hotel terkonfirmasi, dan visa.",
    content: `Kementerian Agama Republik Indonesia mengimbau calon jamaah untuk selalu berpegang pada prinsip 5 Pasti Umroh:

1. Pasti Travelnya Berizin: Pastikan biro travel mengantongi izin resmi PPIU yang dapat dicek langsung di aplikasi SISKOPATUH Kemenag. PT Al-Mabrur Berkah Haramain (Al-Mabrur Wisata) terdaftar resmi dengan izin PPIU No. U.284 Tahun 2024 berakreditasi A.
2. Pasti Jadwalnya: Tanggal keberangkatan, rute, serta nama maskapai jelas sejak awal pendaftaran (bukan sekadar janji tahun depan tanpa tiket).
3. Pasti Terbangnya: Nomor penerbangan dan booking group maskapai telah dikonfirmasi.
4. Pasti Hotelnya: Nama hotel di Makkah dan Madinah tertulis jelas pada kontrak paket beserta jarak dan standar kamarnya.
5. Pasti Visanya: Visa umroh terbit sebelum jadwal keberangkatan melalui penyelenggara resmi.`,
    imageUrl: "/images/madinah-nabawi.jpg",
    author: "Al-Mabrur Wisata Compliance",
    readMinutes: 4,
    publishedAt: "2026-12-01",
    isPublished: true,
  },
];

export const SEED_TESTIMONIALS = [
  {
    jamaahName: "Hj. Nurhayati & Bpk. Hendra Wijaya",
    originCity: "Jakarta Selatan",
    packageTaken: "Umroh VIP Eksekutif Haram View",
    departureLabel: "Keberangkatan Oktober 2026",
    rating: 5,
    quote:
      "Alhamdulillah berangkat bersama ibu yang berusia 72 tahun sangat terbantu. Dari Fairmont langsung turun ke pelataran Masjidil Haram, muthawwifnya sabar sekali membimbing sampai masuk Raudhah.",
    imageUrl: "/images/jamaah-keberangkatan.jpg",
    isFeatured: true,
  },
  {
    jamaahName: "dr. Rizky Pratama, Sp.PD",
    originCity: "Bandung",
    packageTaken: "Umroh Plus Turki Istanbul & Cappadocia",
    departureLabel: "Keberangkatan September 2026",
    rating: 5,
    quote:
      "Itinerary teratur sekali, tidak terburu-buru, makanan halal di Turki enak dan sesuai lidah Indonesia. Saat masuk fase ibadah di Madinah & Makkah tetap fokus dan khusyuk.",
    imageUrl: "/images/istanbul-turki.jpg",
    isFeatured: true,
  },
  {
    jamaahName: "Ibu Kurniawati & Keluarga",
    originCity: "Surabaya",
    packageTaken: "Umroh Reguler Berkah 9 Hari",
    departureLabel: "Keberangkatan November 2026",
    rating: 5,
    quote:
      "Transparan sejak awal daftar. Kita bisa cek progres paspor dan visa lewat kode booking secara online, jadwal manasik rapi, dan fasilitas kereta cepat sangat menghemat tenaga.",
    imageUrl: "/images/madinah-nabawi.jpg",
    isFeatured: true,
  },
  {
    jamaahName: "H. Muhammad Yusuf",
    originCity: "Makassar",
    packageTaken: "Umroh Plus Jejak Rasul Aqsa & Jordan",
    departureLabel: "Keberangkatan Agustus 2026",
    rating: 5,
    quote:
      "Pengalaman tak terlupakan bisa shalat Jumat di Masjidil Aqsa lalu menyempurnakan umroh di Makkah dan Madinah. Penjelasan sejarah dari Ustadz pembimbing benar-benar menghidupkan hati.",
    imageUrl: "/images/aqsa-jerusalem.jpg",
    isFeatured: true,
  },
];

export const SEED_BOOKINGS = [
  {
    bookingCode: "HTU-2612-1042",
    packageSlug: "umroh-reguler-berkah-9-hari",
    roomType: "Triple" as const,
    jamaahCount: 3,
    unitPrice: 31400000,
    totalPrice: 94200000,
    dpRequired: 15000000,
    amountPaid: 45000000,
    leaderName: "Hj. Siti Aminah",
    leaderNik: "3174010000000001",
    leaderPhone: "080000000001",
    leaderEmail: "siti.aminah@email.id",
    leaderGender: "Perempuan" as const,
    leaderBirthDate: "1974-08-12",
    leaderCity: "Jakarta Selatan",
    passportNumber: "C4829104",
    passportExpiry: "2030-05-14",
    hasPassport: true,
    passengers: [
      {
        fullName: "H. Bambang Sutrisno",
        nik: "3174011004700002",
        gender: "Laki-laki" as const,
        relation: "Suami",
        passportStatus: "Sudah Ada" as const,
      },
      {
        fullName: "Nadia Putri Sutrisno",
        nik: "3174016503010008",
        gender: "Perempuan" as const,
        relation: "Anak",
        passportStatus: "Sudah Ada" as const,
      },
    ],
    notes: "Mohon kamar berdekatan dengan lift hotel karena membawa orang tua.",
    paymentStatus: "Cicilan Berjalan" as const,
    documentStatus: "Dokumen Lengkap" as const,
    checklist: {
      ktp: true,
      kk: true,
      paspor: true,
      vaksinMeningitis: true,
      bukuNikah: true,
      pasFoto: true,
    },
  },
  {
    bookingCode: "HTU-2612-2089",
    packageSlug: "umroh-vip-eksekutif-haram-view",
    roomType: "Double" as const,
    jamaahCount: 2,
    unitPrice: 52000000,
    totalPrice: 104000000,
    dpRequired: 20000000,
    amountPaid: 104000000,
    leaderName: "Bpk. Ahmad Fauzan",
    leaderNik: "3273020000000002",
    leaderPhone: "080000000002",
    leaderEmail: "ahmad.fauzan@company.id",
    leaderGender: "Laki-laki" as const,
    leaderBirthDate: "1982-03-18",
    leaderCity: "Bandung",
    passportNumber: "X9012441",
    passportExpiry: "2029-11-20",
    hasPassport: true,
    passengers: [
      {
        fullName: "Ibu Dewi Anggraini",
        nik: "3273025509850003",
        gender: "Perempuan" as const,
        relation: "Istri",
        passportStatus: "Sudah Ada" as const,
      },
    ],
    notes: "Request high floor dengan pemandangan pelataran Ka'bah.",
    paymentStatus: "Lunas" as const,
    documentStatus: "Visa Terbit" as const,
    checklist: {
      ktp: true,
      kk: true,
      paspor: true,
      vaksinMeningitis: true,
      bukuNikah: true,
      pasFoto: true,
    },
  },
  {
    bookingCode: "HTU-2612-3155",
    packageSlug: "umroh-plus-turki-istanbul-cappadocia",
    roomType: "Quad" as const,
    jamaahCount: 1,
    unitPrice: 37900000,
    totalPrice: 37900000,
    dpRequired: 7500000,
    amountPaid: 0,
    leaderName: "Ratna Dewi Kusuma",
    leaderNik: "3578040000000003",
    leaderPhone: "080000000003",
    leaderEmail: "ratna.kusuma@mail.com",
    leaderGender: "Perempuan" as const,
    leaderBirthDate: "1992-11-09",
    leaderCity: "Surabaya",
    passportNumber: "",
    passportExpiry: "",
    hasPassport: false,
    passengers: [],
    notes: "Mohon dibantu surat rekomendasi pembuatan paspor umroh.",
    paymentStatus: "Menunggu DP" as const,
    documentStatus: "Verifikasi Admin" as const,
    checklist: {
      ktp: true,
      kk: true,
      paspor: false,
      vaksinMeningitis: false,
      bukuNikah: false,
      pasFoto: true,
    },
  },
];

export const SEED_INQUIRIES = [
  {
    name: "H. Ridwan Kamiluddin",
    phone: "080000000004",
    email: "ridwan.majelis@gmail.com",
    topic: "Grup Majelis / Kantor",
    preferredMonth: "Maret 2027",
    estimatedPax: 22,
    message:
      "Assalamu'alaikum, kami dari Majelis Ta'lim Al-Hidayah Bekasi berencana memberangkatkan 22 jamaah di bulan Maret. Mohon penawaran paket private grup & jadwal manasik.",
    status: "Baru" as const,
  },
  {
    name: "Nabila Azzahra",
    phone: "080000000005",
    email: "nabila.az@yahoo.com",
    topic: "Tabungan Umroh",
    preferredMonth: "Oktober 2027",
    estimatedPax: 2,
    message:
      "Ingin tanya mekanisme setoran tabungan umroh untuk 2 orang dengan target berangkat akhir tahun 2027.",
    status: "Dihubungi" as const,
  },
];
