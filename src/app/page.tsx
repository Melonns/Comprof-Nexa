import Image from "next/image";
import {
  Building2,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProcessTimeline from "@/components/ProcessTimeline";
import FacilityShowcase from "@/components/FacilityShowcase";
import ConsultationForm from "@/components/ConsultationForm";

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
    desc: "Kapasitas besar untuk menangani volume linen hotel secara konsisten tanpa mengorbankan kekuatan dan kelembutan serat kain.",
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
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0B1F3F]">
      <Navbar />

      <main className="flex-1">
        {/* Full-Bleed Editorial Hero */}
        <section className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden bg-[#0B1F3F] pt-24 text-white">
          <Image
            src="/images/hero-linen.png"
            alt="Linen hotel putih bersih dan handuk mewah hasil proses Nexa Clean"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F] via-[#0B1F3F]/85 to-[#0B1F3F]/45" />

          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-16 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00A8E8]">
                NEXA CLEAN • Professional Commercial Laundry
              </p>
              <h1 className="mt-5 font-serif text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Standar Kebersihan di Atas Ekspektasi.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Clean Beyond Standards. Mitra commercial laundry terpercaya
                untuk industri perhotelan, kesehatan, dan kuliner di Gresik &
                Jawa Timur—menggabungkan mesin industri, SOP higienis, dan
                ketepatan waktu.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#kontak"
                  className="inline-flex items-center justify-center rounded-sm bg-[#0099D6] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0082B8]"
                >
                  Jadwalkan Konsultasi B2B
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#00A8E8]" />
                  <span>WhatsApp Langsung</span>
                </a>
              </div>
            </div>
          </div>

          {/* Partner Hotels Architectural Strip */}
          <div className="relative border-t border-white/15 bg-[#0B1F3F]/80 backdrop-blur-xs">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                Dipercaya oleh Mitra Perhotelan
              </span>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                {PARTNERS.map((partner) => (
                  <div
                    key={partner}
                    className="flex items-center gap-2 text-sm font-medium text-white"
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
        <section id="tentang" className="bg-[#F8F7F4] py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099D6]">
                Tentang Perusahaan
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#0B1F3F] sm:text-5xl">
                Mitra Operasional, Bukan Sekadar Penyedia Jasa.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                <strong className="font-semibold text-[#0B1F3F]">
                  NEXA CLEAN
                </strong>{" "}
                merupakan identitas baru yang merepresentasikan transformasi
                menuju perusahaan{" "}
                <strong className="font-semibold text-[#0B1F3F]">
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
                berkualitas, dan tepat waktu.
              </p>

              {/* Visi Pull-Quote */}
              <blockquote className="mt-9 border-l-2 border-[#0099D6] pl-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Visi Perusahaan
                </p>
                <p className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#0B1F3F]">
                  &ldquo;Menjadi perusahaan commercial laundry tepercaya yang
                  menghadirkan standar pelayanan profesional bagi industri
                  hospitality dan pelanggan komersial di Indonesia.&rdquo;
                </p>
              </blockquote>

              {/* Misi */}
              <div className="mt-10 border-t border-[#E5E1D8] pt-8">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3F]">
                  Misi Kami
                </h3>
                <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-slate-600 sm:grid-cols-2">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                    <span>
                      Layanan laundry higienis, berkualitas, dan konsisten.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                    <span>
                      Ketepatan waktu dalam setiap proses pelayanan.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                    <span>
                      Pemanfaatan teknologi modern untuk efisiensi & kualitas.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                    <span>
                      Pengembangan SDM profesional, kompeten, dan berintegritas.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Studio Photo + Company Ledger */}
            <div className="space-y-6 lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#E5E1D8] bg-white">
                <Image
                  src="/images/towel-detail.png"
                  alt="Tumpukan handuk hotel putih lembut hasil proses Nexa Clean"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-sm border border-[#E5E1D8] bg-white p-6">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3F]">
                  Profil Usaha
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#E5E1D8] pb-2.5">
                    <dt className="text-slate-500">Nama Usaha</dt>
                    <dd className="font-semibold text-[#0B1F3F]">Nexa Clean</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E5E1D8] pb-2.5">
                    <dt className="text-slate-500">Penanggung Jawab</dt>
                    <dd className="font-semibold text-[#0B1F3F]">
                      Hj. Supiyani
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E5E1D8] pb-2.5">
                    <dt className="text-slate-500">Bidang</dt>
                    <dd className="font-semibold text-[#0B1F3F]">
                      Commercial Laundry
                    </dd>
                  </div>
                  <div className="pt-1">
                    <dt className="text-slate-500">Alamat Workshop</dt>
                    <dd className="mt-1 font-medium text-slate-700">
                      Jl. Alam Bukit Raya E11, Dahanrejo, Kec. Kebomas,
                      Kabupaten Gresik, Jawa Timur 61124
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Keunggulan Kami — Sticky Editorial List */}
        <section
          id="keunggulan"
          className="border-y border-[#E5E1D8] bg-white py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099D6]">
                Keunggulan Kami
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#0B1F3F]">
                Mengapa Memilih Nexa Clean
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Dirancang khusus untuk menjawab tantangan operasional
                housekeeping hotel: volume tinggi, standar kebersihan ketat, dan
                ketepatan waktu.
              </p>
            </div>

            <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8] lg:col-span-8">
              {ADVANTAGES.map((item) => (
                <div
                  key={item.num}
                  className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:gap-8"
                >
                  <span className="font-serif text-2xl font-bold text-[#0099D6]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#0B1F3F]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9-Step Process — Interactive */}
        <section id="proses" className="bg-[#F8F7F4] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099D6]">
                9-Step Process • 1–9
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#0B1F3F]">
                Terkontrol Penuh dari Penjemputan hingga Pengiriman
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Pilih fase atau langkah di bawah untuk melihat standar kontrol
                kualitas pada setiap tahapan.
              </p>
            </div>

            <div className="mt-12">
              <ProcessTimeline />
            </div>
          </div>
        </section>

        {/* Fasilitas & Workshop — Dark Navy Interactive Showcase */}
        <section id="fasilitas" className="bg-[#0B1F3F] py-20 text-white sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00A8E8]">
                  Fasilitas & Workshop
                </p>
                <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight">
                  Kapasitas Industri & Tata Letak Higienis
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-300 lg:col-span-5">
                Alur kerja memisahkan area <em>dirty linen</em> dan{" "}
                <em>clean linen</em> secara ketat untuk mencegah kontaminasi
                silang, didukung mesin industri dan armada blind van tertutup.
              </p>
            </div>

            <div className="mt-12">
              <FacilityShowcase />
            </div>
          </div>
        </section>

        {/* Standar Kualitas, Higienitas & QC */}
        <section id="standar" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099D6]">
                Quality & Hygiene Standards
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#0B1F3F]">
                Kepercayaan Dibangun Melalui Konsistensi
              </h2>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              <div className="border-t border-[#E5E1D8] pt-6">
                <h3 className="font-serif text-2xl font-bold text-[#0B1F3F]">
                  Standar Kualitas
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-600">
                  {QUALITY_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E5E1D8] pt-6">
                <h3 className="font-serif text-2xl font-bold text-[#0B1F3F]">
                  Standar Higienitas
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-600">
                  {HYGIENE_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quality Control Gate */}
            <div className="mt-12 rounded-sm border border-[#E5E1D8] bg-[#F8F7F4] p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#0099D6]">
                    Quality Control Gate
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#0B1F3F]">
                    Diperiksa Sebelum Dikirim
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Apabila ditemukan ketidaksesuaian pada 6 poin pemeriksaan,
                    produk akan diproses ulang sesuai standar perusahaan.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
                  {QC_CHECKS.map((check) => (
                    <div
                      key={check}
                      className="rounded-sm border border-[#E5E1D8] bg-white px-4 py-3 text-xs font-semibold text-[#0B1F3F]"
                    >
                      ✓ {check}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Kontak & B2B Consultation */}
        <section
          id="kontak"
          className="border-t border-[#E5E1D8] bg-[#F8F7F4] py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099D6]">
                Hubungi Kami
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#0B1F3F]">
                Siap Menjadi Mitra Laundry Hotel & Bisnis Anda
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Diskusikan kebutuhan volume linen, jadwal pick-up & delivery,
                serta penawaran kerja sama B2B bersama tim Nexa Clean.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#E5E1D8] pt-6 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1F3F]" />
                  <div>
                    <p className="font-semibold text-[#0B1F3F]">
                      Alamat Workshop
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Jl. Alam Bukit Raya E11, Dahanrejo, Kec. Kebomas,
                      Kabupaten Gresik, Jawa Timur, 61124
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1F3F]" />
                  <div>
                    <p className="font-semibold text-[#0B1F3F]">
                      Telepon / WhatsApp
                    </p>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-[#0099D6] hover:underline"
                    >
                      0813-3527-9080
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ConsultationForm />
            </div>
          </div>
        </section>
      </main>

      {/* Architectural Footer */}
      <footer className="bg-[#0B1F3F] py-12 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-serif text-3xl font-bold tracking-wide">
                NEXA CLEAN
              </span>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#00A8E8]">
                Clean Beyond Standards
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-slate-300">
              <a href="#tentang" className="hover:text-white">
                Tentang
              </a>
              <a href="#keunggulan" className="hover:text-white">
                Keunggulan
              </a>
              <a href="#proses" className="hover:text-white">
                Proses
              </a>
              <a href="#fasilitas" className="hover:text-white">
                Fasilitas
              </a>
              <a href="#standar" className="hover:text-white">
                Standar
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              © 2026 Nexa Clean — Professional Commercial Laundry Solutions.
            </p>
            <p>Kebomas, Gresik, Jawa Timur</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
