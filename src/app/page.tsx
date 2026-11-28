import {
  Award,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Droplets,
  Flame,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Wind,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/6281335279080?text=Halo%20Nexa%20Clean%2C%20saya%20ingin%20konsultasi%20layanan%20commercial%20laundry%20untuk%20hotel%2Fbisnis%20kami.";

const PARTNERS = [
  "Hotel Santika Gresik",
  "KHAS Hotel Gresik",
  "Grab Hotel Gresik",
];

const ADVANTAGES = [
  {
    num: "01",
    title: "Mesin Laundry Komersial",
    desc: "Kapasitas besar untuk kebutuhan volume tinggi secara konsisten.",
    icon: Layers,
  },
  {
    num: "02",
    title: "Standar Operasional Konsisten",
    desc: "Setiap proses mengikuti SOP yang terukur dan terstandarisasi.",
    icon: ClipboardCheck,
  },
  {
    num: "03",
    title: "Proses Higienis",
    desc: "Menjaga kebersihan linen dari penjemputan hingga pengiriman.",
    icon: ShieldCheck,
  },
  {
    num: "04",
    title: "Sistem Quality Control",
    desc: "Pemeriksaan kualitas pada setiap tahapan sebelum dikirim.",
    icon: CheckCircle2,
  },
  {
    num: "05",
    title: "Ketepatan Waktu",
    desc: "Pengiriman tepat waktu sesuai jadwal yang disepakati.",
    icon: Clock,
  },
  {
    num: "06",
    title: "Fokus Pada Bisnis",
    desc: "Solusi dirancang khusus untuk kebutuhan pelanggan komersial.",
    icon: Building2,
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    name: "Collection",
    desc: "Penjemputan linen sesuai jadwal.",
  },
  {
    step: "02",
    name: "Inspection",
    desc: "Pemeriksaan jenis kain & kondisi.",
  },
  {
    step: "03",
    name: "Sorting",
    desc: "Pemilahan berdasarkan jenis & warna.",
  },
  {
    step: "04",
    name: "Washing",
    desc: "Pencucian dengan mesin komersial.",
  },
  {
    step: "05",
    name: "Drying",
    desc: "Pengeringan pada suhu yang tepat.",
  },
  {
    step: "06",
    name: "Finishing",
    desc: "Setrika, lipat, dan rapikan.",
  },
  {
    step: "07",
    name: "Quality Control",
    desc: "Pemeriksaan hasil sebelum dikemas.",
  },
  {
    step: "08",
    name: "Packaging",
    desc: "Pengemasan secara higienis.",
  },
  {
    step: "09",
    name: "Delivery",
    desc: "Pengiriman tepat waktu.",
  },
];

const FACILITIES = [
  {
    title: "Washer Machine",
    icon: Droplets,
    points: [
      "Mesin cuci kapasitas besar untuk volume linen tinggi.",
      "Dosis bahan kimia (chemical injection) otomatis untuk menjaga kualitas kain.",
      "Efektif mengangkat noda membandel pada linen kamar & F&B.",
    ],
  },
  {
    title: "Dryer Machine",
    icon: Wind,
    points: [
      "Pengeringan suhu terukur untuk hasil 100% bebas kelembapan.",
      "Menjaga tekstur handuk (bath towel) tetap lembut, halus, dan mengembang.",
      "Proses efisien untuk mengejar turnaround time pengiriman.",
    ],
  },
  {
    title: "Pressing Machine",
    icon: Flame,
    points: [
      "Sistem uap bertekanan yang aman dari risiko kain terbakar atau mengilap.",
      "Khusus penanganan Guest Laundry dan seragam staf hotel.",
      "Menghasilkan kerapian presisi dan siap dikemas eksklusif.",
    ],
  },
  {
    title: "Roller Machine",
    icon: Sparkles,
    points: [
      "Penyetrikaan berkecepatan tinggi khusus linen berukuran besar.",
      "Tekanan dan suhu roll presisi agar kain rata dan bebas kerutan instan.",
      "Memudahkan pelipatan presisi sesuai standar ketat housekeeping hotel.",
    ],
  },
  {
    title: "Transportasi Blind Van",
    icon: Truck,
    points: [
      "Pemisahan ketat dirty dan clean linen mencegah kontaminasi silang.",
      "Armada blind van tertutup melindungi linen dari debu dan hujan.",
      "Jadwal pick-up dan delivery tepat waktu.",
    ],
  },
];

const QUALITY_POINTS = [
  "Bersih dari noda",
  "Bebas bau tidak sedap",
  "Kering sempurna",
  "Rapi dan terlipat dengan baik",
  "Tidak mengalami kerusakan akibat proses pencucian",
  "Dikemas secara higienis",
];

const HYGIENE_POINTS = [
  "Kebersihan area kerja",
  "Kebersihan mesin dan peralatan",
  "Penggunaan bahan kimia sesuai prosedur",
  "Pencegahan kontaminasi silang",
  "Penggunaan alat pelindung diri sesuai kebutuhan",
];

const QC_CHECKS = [
  "Kebersihan",
  "Aroma",
  "Kekeringan",
  "Kerapian",
  "Kelengkapan Jumlah",
  "Kondisi Linen",
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2B5B] text-sm font-bold tracking-tight text-white">
              NC
            </span>
            <div>
              <span className="block text-lg font-bold leading-none tracking-tight text-[#0F2B5B]">
                nexa clean
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-[#00A8E8]">
                Clean Beyond Standards
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#tentang" className="transition hover:text-[#0F2B5B]">
              Tentang
            </a>
            <a href="#keunggulan" className="transition hover:text-[#0F2B5B]">
              Keunggulan
            </a>
            <a href="#proses" className="transition hover:text-[#0F2B5B]">
              Proses
            </a>
            <a href="#fasilitas" className="transition hover:text-[#0F2B5B]">
              Fasilitas
            </a>
            <a href="#standar" className="transition hover:text-[#0F2B5B]">
              Standar
            </a>
            <a href="#kontak" className="transition hover:text-[#0F2B5B]">
              Kontak
            </a>
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F2B5B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#163a78]"
          >
            <MessageCircle className="h-4 w-4 text-[#00A8E8]" />
            <span>Hubungi Kami</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0F2B5B] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,168,232,0.22),transparent_55%)]" />
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#00A8E8]/40 bg-[#00A8E8]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00A8E8]">
                Professional Commercial Laundry Solutions
              </p>
              <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Clean Beyond Standards.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-200 sm:text-xl">
                Mitra laundry komersial terpercaya untuk industri perhotelan,
                kesehatan, kuliner, dan sektor komersial. Sistem operasional
                terstruktur, mesin industri berkapasitas besar, dan hasil
                higienis tepat waktu.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#00A8E8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0095cf]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Konsultasi via WhatsApp
                </a>
                <a
                  href="#proses"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Lihat 9-Step Process
                </a>
              </div>
            </div>

            {/* Hotel Partners */}
            <div className="mt-16 border-t border-white/15 pt-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                Dipercaya oleh Mitra Perhotelan
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
                {PARTNERS.map((partner) => (
                  <div
                    key={partner}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white"
                  >
                    <Building2 className="h-4 w-4 text-[#00A8E8]" />
                    <span>{partner}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tentang Kami & Visi Misi */}
        <section id="tentang" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                Tentang Perusahaan
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2B5B] sm:text-4xl">
                Sekilas Tentang Kami
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                <strong className="font-semibold text-slate-900">
                  Nexa Clean
                </strong>{" "}
                merupakan identitas baru yang merepresentasikan transformasi
                menuju perusahaan{" "}
                <strong className="font-semibold text-slate-900">
                  Professional Commercial Laundry
                </strong>
                . Kami hadir untuk memenuhi kebutuhan layanan laundry modern
                bagi industri hospitality, kesehatan, kuliner, dan sektor
                komersial lainnya.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Melalui penerapan sistem operasional yang terstruktur, teknologi
                laundry komersial, dan sumber daya manusia yang kompeten, Nexa
                Clean berkomitmen memberikan hasil laundry yang higienis,
                berkualitas, dan tepat waktu—menjadikan kami mitra tepercaya,
                bukan sekadar penyedia jasa.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-5">
              <h3 className="text-lg font-bold text-[#0F2B5B]">
                Profil Perusahaan
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="border-b border-slate-200 pb-3">
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Nama Usaha
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-900">
                    Nexa Clean
                  </dd>
                </div>
                <div className="border-b border-slate-200 pb-3">
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Bidang Usaha
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-900">
                    Professional Commercial Laundry
                  </dd>
                </div>
                <div className="border-b border-slate-200 pb-3">
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Pemilik / Penanggung Jawab
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-900">
                    Hj. Supiyani
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Alamat Workshop
                  </dt>
                  <dd className="mt-1 font-medium text-slate-700">
                    Jl. Alam Bukit Raya E11, Dahanrejo, Kec. Kebomas, Kabupaten
                    Gresik, Jawa Timur 61124
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Visi & Misi */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2B5B]/10 text-[#0F2B5B]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#0F2B5B]">Visi</h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                Menjadi perusahaan commercial laundry tepercaya yang menghadirkan
                standar pelayanan profesional bagi industri hospitality dan
                pelanggan komersial di Indonesia.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#00A8E8]/10 text-[#00A8E8]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#0F2B5B]">Misi</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                <li>
                  • Memberikan layanan laundry yang higienis, berkualitas, dan
                  konsisten.
                </li>
                <li>
                  • Mengutamakan ketepatan waktu dalam setiap proses pelayanan.
                </li>
                <li>
                  • Memanfaatkan teknologi modern untuk efisiensi dan kualitas.
                </li>
                <li>
                  • Mengembangkan SDM yang profesional, kompeten, dan
                  berintegritas.
                </li>
                <li>
                  • Menjalin hubungan jangka panjang yang saling menguntungkan
                  dan terus berinovasi.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Keunggulan Kami */}
        <section id="keunggulan" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                Keunggulan Kami
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2B5B] sm:text-4xl">
                Mengapa Memilih Nexa Clean
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ADVANTAGES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#00A8E8]/60 hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2B5B] text-white">
                        <Icon className="h-5 w-5 text-[#00A8E8]" />
                      </span>
                      <span className="font-mono text-sm font-bold text-slate-300">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0F2B5B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9-Step Process */}
        <section id="proses" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
              9-Step Process • 1–9
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2B5B] sm:text-4xl">
              Terkontrol Penuh dari Penjemputan hingga Pengiriman
            </h2>
            <p className="mt-3 text-slate-600">
              From collection to clean, fully controlled. Quality secured before
              every delivery.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#00A8E8]/10 font-mono text-sm font-bold text-[#0F2B5B]">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-bold text-[#0F2B5B]">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Fasilitas & Workshop */}
        <section id="fasilitas" className="bg-[#0F2B5B] py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                Fasilitas & Workshop
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Kapasitas Industri & Standar Operasional Higienis
              </h2>
              <p className="mt-4 text-slate-200">
                Nexa Clean mengoperasikan fasilitas commercial laundry dengan
                tata letak berstandar higienis tinggi. Alur kerja memisahkan
                area <em>dirty linen</em> dan <em>clean linen</em> secara ketat
                untuk mencegah kontaminasi silang.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FACILITIES.map((facility) => {
                const Icon = facility.icon;
                return (
                  <div
                    key={facility.title}
                    className="rounded-2xl border border-white/15 bg-white/5 p-6"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#00A8E8]/20 text-[#00A8E8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold">{facility.title}</h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate-200">
                      {facility.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A8E8]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Standar Kualitas, Higienitas & QC */}
        <section id="standar" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
              Quality & Hygiene Standards
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2B5B] sm:text-4xl">
              Kepercayaan Dibangun Melalui Konsistensi
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-[#0F2B5B]">
                Standar Kualitas
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {QUALITY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00A8E8]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-[#0F2B5B]">
                Standar Higienitas
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {HYGIENE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00A8E8]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-bold text-[#0F2B5B]">
                Quality Control Sebelum Kirim
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Setiap pesanan diperiksa sebelum diserahkan. Apabila ditemukan
                ketidaksesuaian, produk diproses ulang sesuai standar.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {QC_CHECKS.map((check) => (
                  <div
                    key={check}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F2B5B]"
                  >
                    ✓ {check}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Kontak / CTA */}
        <section id="kontak" className="border-t border-slate-200 bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl bg-[#0F2B5B] p-8 text-white sm:p-12">
              <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                    Hubungi Kami
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                    Siap Menjadi Mitra Laundry Hotel & Bisnis Anda
                  </h2>
                  <p className="mt-4 text-slate-200">
                    Diskusikan kebutuhan volume linen, jadwal pick-up & delivery,
                    serta penawaran kerja sama B2B bersama tim Nexa Clean.
                  </p>
                  <div className="mt-7">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#00A8E8] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0095cf]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat WhatsApp: 0813-3527-9080
                    </a>
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#00A8E8]" />
                    <div>
                      <p className="font-semibold text-white">Alamat</p>
                      <p className="mt-1 text-slate-200">
                        Jl. Alam Bukit Raya E11, Dahanrejo, Kec. Kebomas,
                        Kabupaten Gresik, Jawa Timur, 61124
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#00A8E8]" />
                    <div>
                      <p className="font-semibold text-white">
                        Telepon / WhatsApp
                      </p>
                      <p className="mt-1 text-slate-200">0813-3527-9080</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6">
          <p>
            © 2026 <strong className="text-[#0F2B5B]">Nexa Clean</strong> — Professional Commercial Laundry Solutions.
          </p>
          <p>Clean Beyond Standards</p>
        </div>
      </footer>
    </div>
  );
}
