import type {
  ValuePillar,
  Feature,
  Testimonial,
  FAQItem,
  Module,
  PricingPlan,
  PainPoint,
} from './types'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchValuePillars(): Promise<ValuePillar[]> {
  await delay(1500)
  return [
    {
      id: '1',
      title: 'Eksekusi Presisi',
      description:
        'Terapkan standar operasional proyek dari perencanaan hingga handover dengan alur kerja yang sudah teruji di lapangan.',
      color: 'bg-amber-200',
    },
    {
      id: '2',
      title: 'Kendalikan Biaya',
      description:
        'Lacak RAB, cash flow, dan HPP secara real-time tanpa kebocoran anggaran. Setiap perubahan tercatat dengan audit trail yang jelas.',
      color: 'bg-emerald-200',
    },
    {
      id: '3',
      title: 'Tumbuh Tanpa Batas',
      description:
        'Tambah proyek, tim, dan sub-kontraktor tanpa kerumitan administrasi. Multi-cabang dan multi-gudang terkelola dalam satu sistem.',
      color: 'bg-yellow-100',
    },
    {
      id: '4',
      title: 'Go-Live Cepat',
      description:
        'Implementasi super cepat dengan panduan berbasis data. Migrasi dari spreadsheet selesai dalam hitungan minggu, bukan bulan.',
      color: 'bg-sky-200',
    },
  ]
}

export async function fetchFeatures(): Promise<Feature[]> {
  await delay(2000)
  return [
    {
      id: '1',
      title: 'Ubah Data Menjadi Keputusan',
      description:
        'Visibilitas real-time laporan harian proyek. Pantau progress, biaya, dan sumber daya dalam satu dashboard terpusat tanpa harus menunggu rekap dari masing-masing tim.',
      imagePosition: 'left',
      details: [
        'Dashboard real-time progress proyek dan cash flow',
        'Laporan laba rugi per proyek maupun konsolidasi',
        'Monitoring RAB, realisasi, dan sisa anggaran',
        'Export laporan siap audit dalam satu klik',
      ],
    },
    {
      id: '2',
      title: 'AI untuk Proyek yang Lebih Cerdas',
      description:
        'Prediksi keterlambatan material dan otomatisasi tugas repetitif. Sistem membantu Anda mengantisipasi masalah sebelum terjadi, bukan hanya mencatat setelahnya.',
      imagePosition: 'right',
      details: [
        'Prediksi jadwal keterlambatan material dan alat berat',
        'Otomatisasi pembuatan termin invoice dan purchase order',
        'Rekomendasi penjadwalan ulang sumber daya proyek',
        'Deteksi anomali biaya secara otomatis',
      ],
    },
  ]
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  await delay(2500)
  return [
    {
      id: '1',
      company: 'PT Bangun Karya',
      quote:
        'Meningkatkan efisiensi alat berat dan SDM hingga 40% setelah menggunakan ARKHI untuk manajemen proyek kami.',
      link: '#',
    },
    {
      id: '2',
      company: 'CV Mitra Konstruksi',
      quote:
        'Menghubungkan operasional lapangan dan kantor pusat tanpa delay. Sekarang semua tim pakai data yang sama.',
      link: '#',
    },
    {
      id: '3',
      company: 'PT Infrastruktur Nusantara',
      quote:
        'Skalabilitas bisnis yang lebih lincah dan berorientasi masa depan. Kami bisa tambah proyek baru tanpa khawatir administrasi.',
      link: '#',
    },
  ]
}

export async function fetchFAQ(): Promise<FAQItem[]> {
  await delay(1000)
  return [
    {
      id: '1',
      question: 'Apa bedanya ARKHI dengan software akuntansi biasa?',
      answer:
        'ARKHI adalah sistem operasional yang mencakup manajemen proyek, RAB, progress monitoring, pengelolaan sub-kontraktor, dan integrasi lapangan — bukan sekadar software akuntansi umum. Kami membangun workflow yang sesuai dengan siklus proyek, bukan siklus akuntansi saja.',
    },
    {
      id: '2',
      question: 'Berapa lama waktu implementasi sistem ini?',
      answer:
        'Implementasi rata-rata memakan waktu 4-8 minggu tergantung kompleksitas proyek. Tim kami akan mendampingi Anda dari migrasi data, konfigurasi sistem, pelatihan tim, hingga go-live. Untuk bisnis yang sudah memiliki data spreadsheet, proses migrasi bisa lebih cepat.',
    },
    {
      id: '3',
      question: 'Bisakah sistem ini diintegrasikan dengan aplikasi lain?',
      answer:
        'Ya, ARKHI mendukung integrasi melalui REST API dengan berbagai aplikasi populer seperti software akuntansi (Xero, Accurate), CRM, dan platform kolaborasi tim. Tim teknis kami siap membantu kebutuhan integrasi khusus.',
    },
    {
      id: '4',
      question: 'Apakah ARKHI bisa dipakai untuk lebih dari satu proyek?',
      answer:
        'Bisa. Sistem mendukung multi-proyek, multi-cabang, dan multi-gudang. Setiap proyek memiliki data sendiri tetapi tetap terkonsolidasi di level korporat untuk laporan manajemen.',
    },
    {
      id: '5',
      question: 'Apakah tim bisa pindah bertahap dari spreadsheet?',
      answer:
        'Bisa. Mulai dari master data proyek dan RAB, lalu tambahkan modul purchasing, progress monitoring, penagihan, dan approval ketika workflow sudah siap. Tidak perlu semuanya sekali jadi.',
    },
  ]
}

export async function fetchModules(): Promise<Module[]> {
  await delay(1500)
  return [
    {
      id: '1',
      title: 'Manajemen Proyek',
      icon: '🏗️',
      items: [
        'RAB dan anggaran proyek',
        'Progress monitoring dan kurva S',
        'Dokumentasi dan gambar proyek',
        'Jadwal dan milestone proyek',
      ],
    },
    {
      id: '2',
      title: 'Pengadaan & Inventory',
      icon: '📦',
      items: [
        'Purchase order dan goods receipt',
        'Manajemen stok material dan alat',
        'Kartu stok dan opname gudang',
        'Transfer material antar proyek',
      ],
    },
    {
      id: '3',
      title: 'Penjualan & Penagihan',
      icon: '💰',
      items: [
        'Sales order dan delivery order',
        'Termin invoice dan progress billing',
        'Monitoring piutang pelanggan',
        'Retur dan koreksi penjualan',
      ],
    },
    {
      id: '4',
      title: 'Keuangan & Kas',
      icon: '🏦',
      items: [
        'Cash in dan cash out proyek',
        'Monitoring cash flow real-time',
        'Rekonsiliasi bank dan kas',
        'Expense request dan approval',
      ],
    },
    {
      id: '5',
      title: 'Alur Persetujuan',
      icon: '✅',
      items: [
        'Workflow approval yang dapat diatur',
        'Approval inbox untuk setiap level',
        'Approve, reject, dan cancel',
        'Catatan keputusan dan audit trail',
      ],
    },
    {
      id: '6',
      title: 'Sub-Kontraktor',
      icon: '👥',
      items: [
        'Database sub-kontraktor terpusat',
        'Kontrak dan progress sub-kontraktor',
        'Tagihan dan pembayaran sub-kon',
        'Rating dan histori kinerja',
      ],
    },
    {
      id: '7',
      title: 'Dashboard & Laporan',
      icon: '📊',
      items: [
        'Dashboard bisnis real-time',
        'Laporan laba rugi per proyek',
        'Aging piutang dan hutang',
        'Export data siap audit',
      ],
    },
    {
      id: '8',
      title: 'Akses & Keamanan',
      icon: '🔒',
      items: [
        'User dan role management',
        'Akses berdasarkan proyek dan cabang',
        'Menu dan aksi berbasis permission',
        'Audit log lengkap',
      ],
    },
  ]
}

export async function fetchPainPoints(): Promise<PainPoint[]> {
  await delay(800)
  return [
    {
      id: '1',
      title: 'Banyak file spreadsheet terpisah',
      description:
        'Data proyek, RAB, stok material, dan tagihan sering dimulai dari file sederhana, lalu perlahan tersebar ke banyak orang dan versi.',
      icon: '📋',
    },
    {
      id: '2',
      title: 'Persetujuan di percakapan chat',
      description:
        'Keputusan pembelian material dan perubahan anggaran sering terjadi di chat, tetapi alasannya mudah hilang ketika ingin diperiksa kembali.',
      icon: '💬',
    },
    {
      id: '3',
      title: 'Perubahan biaya sulit dilacak',
      description:
        'Saat RAB berubah, tim perlu mengetahui bukan hanya jumlahnya, tetapi juga alasan, siapa yang menyetujui, dan dampaknya ke jadwal.',
      icon: '📈',
    },
    {
      id: '4',
      title: 'Laporan butuh waktu lama',
      description:
        'Pemilik proyek sering harus menunggu data operasional dirapikan dari masing-masing tim sebelum dapat mengambil keputusan berikutnya.',
      icon: '⏰',
    },
  ]
}

export async function fetchPricingPlans(): Promise<PricingPlan[]> {
  await delay(1000)
  return [
    {
      id: '1',
      name: 'Starter',
      price: 'Rp350.000',
      users: 'Hingga 3 user',
      description: 'Cocok untuk kontraktor kecil dengan 1-2 proyek aktif.',
      featured: false,
      details: [
        '1-2 proyek aktif',
        'Fitur lengkap ARKHI',
        'Dukungan via WhatsApp',
        'Gratis 14 hari untuk 1 user',
      ],
    },
    {
      id: '2',
      name: 'Tim',
      price: 'Rp750.000',
      users: 'Hingga 10 user',
      description: 'Untuk tim proyek yang membutuhkan kolaborasi penuh.',
      featured: true,
      details: [
        'Multi proyek tanpa batas',
        'Fitur lengkap ARKHI',
        'Prioritas support',
        'Dedicated CS representative',
      ],
    },
    {
      id: '3',
      name: 'Bisnis',
      price: 'Rp1.500.000',
      users: 'Hingga 25 user',
      description:
        'Untuk perusahaan dengan banyak proyek dan cabang aktif.',
      featured: false,
      details: [
        'Multi proyek & multi cabang',
        'Fitur lengkap ARKHI',
        'Dukungan prioritas 24/7',
        'Konsultasi implementasi',
      ],
    },
    {
      id: '4',
      name: 'Enterprise',
      price: 'Hubungi Kami',
      users: 'Unlimited user',
      description:
        'Untuk kebutuhan khusus dengan dukungan dedicated dan kustomisasi.',
      featured: false,
      details: [
        'Unlimited proyek & cabang',
        'Full kustomisasi sistem',
        'Dedicated account manager',
        'SLA terjamin & on-premise opsional',
      ],
    },
  ]
}
