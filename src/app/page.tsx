import {
  ArrowUpRight,
  Building2,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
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
    desc: "Kapasitas besar untuk menangani volume linen hotel secara konsisten tanpa mengorbankan kualitas serat kain.",
  },
  {
    num: "02",
    title: "Standar Operasional Konsisten",
    desc: "Setiap tahapan mengikuti SOP yang terukur dan terstandarisasi untuk menjaga hasil yang seragam setiap hari.",
  },
  {
    num: "03",
    title: "Proses Higienis Tanpa Kontaminasi Silang",
    desc: "Pemisahan ketat antara area dirty linen dan clean linen mulai dari penjemputan hingga pengiriman kembali.",
  },
  {
    num: "04",
    title: "Sistem Quality Control Berlapis",
    desc: "Pemeriksaan kebersihan, aroma, kekeringan, kerapian, hingga kelengkapan jumlah sebelum dikemas.",
  },
  {
    num: "05",
    title: "Ketepatan Waktu Pengiriman",
    desc: "Jadwal pick-up dan delivery terikat komitmen waktu agar operasional housekeeping hotel tidak pernah terhambat.",
  },
  {
    num: "06",
    title: "Fokus Pada Bisnis B2B",
    desc: "Solusi yang dirancang khusus untuk kebutuhan perhotelan, kesehatan, kuliner, dan sektor komersial.",
  },
];

const PROCESS_PHASES = [
  {
    phase: "Phase 01 — Intake & Prep",
    steps: [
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
    ],
  },
  {
    phase: "Phase 02 — Industrial Processing",
    steps: [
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
    ],
  },
  {
    phase: "Phase 03 — Assurance & Dispatch",
    steps: [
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
    ],
  },
];

const FACILITIES = [
  {
    title: "Washer Machine",
    tag: "Heavy-Duty Washing",
    points: [
      "Mesin cuci kapasitas besar untuk volume linen tinggi.",
      "Dosis bahan kimia (chemical injection) otomatis menjaga kualitas kain.",
      "Efektif mengangkat noda membandel pada linen kamar & F&B.",
    ],
  },
  {
    title: "Dryer Machine",
    tag: "Controlled Temperature",
    points: [
      "Pengeringan suhu terukur untuk hasil 100% bebas kelembapan.",
      "Menjaga tekstur handuk (bath towel) tetap lembut dan mengembang.",
      "Proses efisien untuk mengejar turnaround time pengiriman.",
    ],
  },
  {
    title: "Pressing Machine",
    tag: "Guest & Uniform Care",
    points: [
      "Sistem uap bertekanan yang aman dari risiko kain terbakar atau mengilap.",
      "Khusus penanganan Guest Laundry dan seragam staf hotel.",
      "Menghasilkan kerapian presisi dan siap dikemas eksklusif.",
    ],
  },
  {
    title: "Roller Machine",
    tag: "Flatwork Ironer",
    points: [
      "Penyetrikaan berkecepatan tinggi khusus linen berukuran besar.",
      "Tekanan dan suhu roll presisi agar kain rata dan bebas kerutan instan.",
      "Memudahkan pelipatan presisi sesuai standar ketat housekeeping hotel.",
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
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0F2B5B] font-mono text-xs font-semibold tracking-wider text-white">
              NC
            </span>
            <div>
              <span className="block text-base font-extrabold tracking-tight text-[#0F2B5B]">
                nexa clean
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                Commercial Laundry
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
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
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#0F2B5B] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#163a78]"
          >
            <span>Hubungi Kami</span>
            <ArrowUpRight className="h-4 w-4 text-[#00A8E8]" />
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Editorial Split Hero */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:py-24">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                Professional Commercial Laundry Solutions
              </p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0F2B5B] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Clean Beyond Standards.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Mitra laundry komersial untuk industri perhotelan, kesehatan,
                dan kuliner. Kami menggabungkan mesin industri berkapasitas
                besar, SOP terukur, dan pengiriman tepat waktu.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0F2B5B] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#163a78]"
                >
                  <MessageCircle className="h-4 w-4 text-[#00A8E8]" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
                <a
                  href="#proses"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-[#0F2B5B] hover:text-[#0F2B5B]"
                >
                  <span>Lihat 9-Step Process</span>
                </a>
              </div>
            </div>

            {/* Operational Spec Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#0F2B5B] p-6 text-white sm:p-8">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#00A8E8]">
                    Operational Snapshot
                  </span>
                  <span className="text-xs font-medium text-slate-300">
                    Gresik, Jawa Timur
                  </span>
                </div>

                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Mitra Perhotelan Aktif
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {PARTNERS.map((partner) => (
                        <span
                          key={partner}
                          className="inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                        >
                          <Building2 className="h-3.5 w-3.5 text-[#00A8E8]" />
                          {partner}
                        </span>
                      ))}
                    </dd>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">
                        Alur Kerja
                      </dt>
                      <dd className="mt-1 font-semibold text-white">
                        9-Step Controlled
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">
                        Higienitas
                      </dt>
                      <dd className="mt-1 font-semibold text-white">
                        Dirty–Clean Segregated
                      </dd>
                    </div>
                  </div>

                  <div className="border-t border-white/15 pt-5">
                    <dt className="text-xs uppercase tracking-wider text-slate-400">
                      Armada Logistik
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 font-medium text-slate-200">
                      <Truck className="h-4 w-4 text-[#00A8E8]" />
                      <span>Blind Van Tertutup (Anti Debu & Hujan)</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Tentang Kami & Visi Misi */}
        <section id="tentang" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                Tentang Perusahaan
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2B5B]">
                Sekilas Tentang Nexa Clean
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

              {/* Visi Pull-Quote */}
              <blockquote className="mt-8 border-l-4 border-[#00A8E8] pl-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Visi Kami
                </p>
                <p className="mt-1.5 text-lg font-semibold leading-snug text-[#0F2B5B]">
                  &ldquo;Menjadi perusahaan commercial laundry tepercaya yang
                  menghadirkan standar pelayanan profesional bagi industri
                  hospitality dan pelanggan komersial di Indonesia.&rdquo;
                </p>
              </blockquote>
            </div>

            {/* Profil & Misi */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F2B5B]">
                  Profil Usaha
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-2.5">
                    <dt className="text-slate-500">Nama Usaha</dt>
                    <dd className="font-semibold text-slate-900">Nexa Clean</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-2.5">
                    <dt className="text-slate-500">Penanggung Jawab</dt>
                    <dd className="font-semibold text-slate-900">
                      Hj. Supiyani
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-200 pb-2.5">
                    <dt className="text-slate-500">Bidang</dt>
                    <dd className="font-semibold text-slate-900">
                      Commercial Laundry
                    </dd>
                  </div>
                  <div className="pt-1">
                    <dt className="text-slate-500">Alamat Workshop</dt>
                    <dd className="mt-1 font-medium text-slate-800">
                      Jl. Alam Bukit Raya E11, Dahanrejo, Kec. Kebomas,
                      Kabupaten Gresik, Jawa Timur 61124
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F2B5B]">
                  Misi Perusahaan
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A8E8]" />
                    <span>
                      Memberikan layanan laundry yang higienis, berkualitas, dan
                      konsisten.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A8E8]" />
                    <span>
                      Mengutamakan ketepatan waktu dan teknologi modern untuk
                      efisiensi.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A8E8]" />
                    <span>
                      Mengembangkan SDM profesional, kompeten, dan menjalin
                      kemitraan jangka panjang.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Keunggulan Kami — Asymmetric Numbered List */}
        <section
          id="keunggulan"
          className="border-y border-slate-200 bg-slate-50 py-20"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                Keunggulan Kami
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2B5B]">
                Mengapa Memilih Nexa Clean
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Dirancang khusus untuk menjawab tantangan operasional
                housekeeping hotel: volume tinggi, standar kebersihan ketat, dan
                ketepatan waktu.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white lg:col-span-8">
              {ADVANTAGES.map((item) => (
                <div
                  key={item.num}
                  className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:gap-6"
                >
                  <span className="font-mono text-sm font-semibold text-[#00A8E8]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0F2B5B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9-Step Process — Grouped into 3 Operational Phases */}
        <section id="proses" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
              9-Step Process • 1–9
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2B5B]">
              Terkontrol Penuh dari Penjemputan hingga Pengiriman
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {PROCESS_PHASES.map((group) => (
              <div
                key={group.phase}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="border-b border-slate-200 pb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#00A8E8]">
                  {group.phase}
                </p>
                <div className="mt-5 space-y-5">
                  {group.steps.map((item) => (
                    <div key={item.step} className="flex items-start gap-3.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[#0F2B5B] font-mono text-xs font-semibold text-white">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[#0F2B5B]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-sm text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Fasilitas & Workshop */}
        <section id="fasilitas" className="bg-[#0F2B5B] py-20 text-white">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                  Fasilitas & Workshop
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight">
                  Kapasitas Industri & Tata Letak Higienis
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-200 lg:col-span-5">
                Alur kerja memisahkan area <em>dirty linen</em> dan{" "}
                <em>clean linen</em> secara ketat untuk mencegah kontaminasi
                silang, didukung armada blind van tertutup.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {FACILITIES.map((facility) => (
                <div
                  key={facility.title}
                  className="rounded-xl border border-white/15 bg-white/5 p-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">{facility.title}</h3>
                    <span className="font-mono text-xs text-[#00A8E8]">
                      {facility.tag}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-200">
                    {facility.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A8E8]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Standar Kualitas, Higienitas & QC */}
        <section id="standar" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
              Quality & Hygiene Standards
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2B5B]">
              Kepercayaan Dibangun Melalui Konsistensi
            </h2>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            <div>
              <h3 className="border-b border-slate-200 pb-3 text-base font-bold text-[#0F2B5B]">
                Standar Kualitas
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {QUALITY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A8E8]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="border-b border-slate-200 pb-3 text-base font-bold text-[#0F2B5B]">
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

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-base font-bold text-[#0F2B5B]">
                Quality Control Sebelum Kirim
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Apabila ditemukan ketidaksesuaian pada 6 poin di bawah, produk
                akan diproses ulang sesuai standar perusahaan.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {QC_CHECKS.map((check) => (
                  <div
                    key={check}
                    className="rounded border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F2B5B]"
                  >
                    ✓ {check}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Kontak / CTA */}
        <section id="kontak" className="border-t border-slate-200 bg-slate-50 py-16">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
                Hubungi Kami
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2B5B] sm:text-3xl">
                Siap Menjadi Mitra Laundry Hotel & Bisnis Anda
              </h2>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2B5B]" />
                  <span>
                    Jl. Alam Bukit Raya E11, Dahanrejo, Kec. Kebomas, Kabupaten
                    Gresik, Jawa Timur, 61124
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#0F2B5B]" />
                  <span>0813-3527-9080</span>
                </p>
              </div>
            </div>

            <div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F2B5B] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#163a78]"
              >
                <MessageCircle className="h-4 w-4 text-[#00A8E8]" />
                <span>Chat WhatsApp: 0813-3527-9080</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-xs text-slate-500 sm:flex-row sm:px-8">
          <p>
            © 2026 <strong className="text-[#0F2B5B]">Nexa Clean</strong> —
            Professional Commercial Laundry Solutions.
          </p>
          <p>Clean Beyond Standards</p>
        </div>
      </footer>
    </div>
  );
}
