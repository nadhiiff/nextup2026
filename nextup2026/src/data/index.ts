import type {
  TimelineItem,
  Category,
  FAQItem,
  ContactItem,
  Reason,
} from "../types";

export const NAV_LINKS = [
  "Home",
  "About",
  "Timeline",
  "FAQ",
  "Contact",
] as const;

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    date: "5 Mei",
    title: "Registrasi Peserta",
    description: "Pendaftaran peserta kompetisi dibuka untuk umum.",
    side: "left",
  },
  {
    date: "12 Jun",
    title: "Penutupan Registrasi dan Pengumpulan Karya",
    description: "Peserta wajib mengumpulkan karya sebelum batas waktu.",
    side: "right",
  },
  {
    date: "4 Jul",
    title: "Pengumuman Lolos Abstrak",
    description: "Hasil seleksi abstrak diumumkan kepada peserta.",
    side: "left",
  },
  {
    date: "17 Jul",
    title: "Pengumpulan Full Paper",
    description: "Pengumpulan full paper bagi peserta yang lolos abstrak.",
    side: "right",
  },
  {
    date: "22 Jul",
    title: "Pengumuman Finalis",
    description: "Daftar finalis yang lolos ke babak final diumumkan.",
    side: "left",
  },
  {
    date: "26 Jun",
    title: "Technical Meeting",
    description: "Pertemuan teknis bagi seluruh finalis.",
    side: "right",
  },
  {
    date: "1 Jul",
    title: "Final (Offline)",
    description: "Babak final dilaksanakan secara offline di lokasi acara.",
    side: "left",
  },
  {
    date: "8 Jul",
    title: "Awarding",
    description: "Pengumuman pemenang dan penyerahan penghargaan.",
    side: "right",
  },
];

export const CATEGORIES: Category[] = [
  {
    title: "Business Plan Competition",
    description:
      "Tunjukkan kemampuan bisnis kamu dengan membuat rencana usaha yang inovatif dan berdampak.",
  },
  {
    title: "Paper Competition",
    description:
      "Tuangkan ide dan penelitian kamu dalam karya tulis ilmiah yang berkualitas.",
  },
  {
    title: "Infographic Poster Competition",
    description:
      "Sampaikan informasi penting secara visual melalui desain poster yang menarik.",
  },
  {
    title: "Essay Competition",
    description:
      "Ekspresikan gagasan dan argumen kamu dalam bentuk esai yang tajam dan berbobot.",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Siapa saja yang bisa mendaftar ke NEXT UP?",
    answer:
      "NEXT UP terbuka untuk mahasiswa aktif D3/D4/S1 dari seluruh Indonesia. Setiap tim dapat terdiri dari 2–3 orang.",
  },
  {
    question: "Berapa biaya pendaftaran NEXT UP?",
    answer:
      "Biaya pendaftaran bervariasi tergantung kategori lomba. Silakan cek halaman pendaftaran untuk informasi lebih lanjut.",
  },
  {
    question: "Bagaimana cara mendaftar?",
    answer:
      "Klik tombol Daftar Sekarang, isi formulir pendaftaran, pilih kategori lomba, dan unggah berkas yang diperlukan.",
  },
  {
    question: "Apakah peserta dari luar kota ditanggung akomodasinya?",
    answer:
      "Akomodasi tidak ditanggung panitia. Namun kami menyediakan informasi penginapan terdekat di website ini.",
  },
  {
    question: "Kapan pengumuman pemenang diumumkan?",
    answer:
      "Pemenang akan diumumkan pada tanggal 8 Juli saat acara Awarding berlangsung.",
  },
  {
    question: "Bolehkah satu orang mengikuti lebih dari satu kategori?",
    answer:
      "Boleh, selama persyaratan masing-masing kategori terpenuhi dan tidak ada jadwal yang bentrok.",
  },
];

export const CONTACT_ITEMS: ContactItem[] = [
  { label: "Email", value: "nextup@email.com" },
  { label: "WhatsApp", value: "+62 812-3456-7890" },
  { label: "Lokasi", value: "Fakultas Teknik, Universitas Tadulako" },
];

export const REASONS: Reason[] = [
  {
    icon: "🏆",
    title: "Hadiah Menarik",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
  },
  {
    icon: "🤝",
    title: "Networking Luas",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
  },
  {
    icon: "🎖️",
    title: "Sertifikat Resmi",
    description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
  },
];
