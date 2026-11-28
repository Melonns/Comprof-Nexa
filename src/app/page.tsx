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
import ServiceShowcase from "@/components/ServiceShowcase";
import Reveal from "@/components/Reveal";

const WHATSAPP_URL = "/api/whatsapp";

const PARTNERS = [
  {
    name: "Hotel Santika Gresik",
    location: "Gresik, Jawa Timur",
    image: "/images/logo-santika.jpg",
  },
  {
    name: "KHAS Hotel Gresik",
    location: "Gresik, Jawa Timur",
    image: "/images/logo-khas.png",
  },
  {
    name: "Grab Hotel Gresik",
    location: "Gresik, Jawa Timur",
    image: "/images/logo-grab.jpg",
  },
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
        <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0B1F3F] pt-24 text-white">
          <Image
            src="/images/workshop-clean.jpg"
            alt="Fasilitas workshop commercial laundry Nexa Clean"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F] via-[#0B1F3F]/85 to-[#0B1F3F]/45" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-16 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#00A8E8]">
                NEXA CLEAN • Professional Commercial Laundry
              </p>
              <h1 className="mt-4 font-serif text-[2.25rem] font-extrabold leading-[1.1] tracking-tight text-white sm:mt-5 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
                Standar Kebersihan di Atas Ekspektasi.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:mt-6 sm:text-xl">
                Clean Beyond Standards. Mitra commercial laundry terpercaya
                untuk industri perhotelan, kesehatan, dan kuliner di Gresik &amp;
                Jawa Timur—menggabungkan mesin industri, SOP higienis, dan
                ketepatan waktu.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#kontak"
                  className="inline-flex w-full items-center justify-center rounded-sm bg-[#0099D6] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0082B8] sm:w-auto"
                >
                  Jadwalkan Konsultasi B2B
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#00A8E8]" />
                  <span>WhatsApp Langsung</span>
                </a>
              </div>
            </div>
          </div>

          {/* Partner Hotels Architectural Strip */}
          <div className="relative border-t border-white/15 bg-[#0B1F3F]/80 backdrop-blur-xs">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                Dipercaya oleh Mitra Perhotelan
              </span>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                {PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex items-center gap-2 text-sm font-medium text-white"
                  >
                    <Building2 className="h-4 w-4 text-[#00A8E8]" />
                    <span>{partner.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mitra Perhotelan — Visual Gallery */}
        <section className="border-b border-[#E5E1D8] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0099D6]">
                  Mitra Perhotelan
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0B1F3F] sm:text-4xl lg:text-5xl">
                  Dipercaya Operasional Housekeeping Hotel
                </h2>
              </div>
              <p className="max-w-md text-base text-slate-600">
                Mendukung kebutuhan linen kamar, F&amp;B, hingga guest laundry
                dengan standar kebersihan dan ketepatan waktu yang konsisten.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="flex flex-col justify-between rounded-sm border border-[#E5E1D8] bg-[#F8F7F4] p-6 transition hover:border-[#0B1F3F]/40"
                >
                  <div className="flex h-28 items-center justify-center rounded-sm border border-[#E5E1D8] bg-white px-6 py-4">
                    <Image
                      src={partner.image}
                      alt={`${partner.name} — Mitra Nexa Clean`}
                      width={180}
                      height={80}
                      className="max-h-20 w-auto object-contain"
                    />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-serif text-xl font-bold text-[#0B1F3F]">
                      {partner.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                      {partner.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tentang Kami — Modern B2B Positioning */}
        <section id="tentang" className="bg-[#F8F7F4] py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0099D6]">
                Tentang Nexa Clean
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#0B1F3F] sm:text-5xl">
                Standar Higienis untuk Kenyamanan Tamu Anda.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                Dalam industri perhotelan, kualitas linen dan handuk adalah
                detail pertama yang dirasakan tamu saat memasuki kamar.{" "}
                <strong className="font-semibold text-[#0B1F3F]">
                  NEXA CLEAN
                </strong>{" "}
                hadir sebagai mitra commercial laundry khusus B2B yang menjaga
                kebersihan, kelembutan serat kain, dan ketepatan waktu
                pengiriman agar tim housekeeping Anda dapat bekerja tanpa
                hambatan.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Berbasis di Gresik, Jawa Timur, kami mengoperasikan fasilitas
                terpisah untuk <em>dirty linen</em> dan <em>clean linen</em>{" "}
                dengan mesin industri berkapasitas besar serta sistem kontrol
                kualitas berlapis.
              </p>

              <div className="mt-10 grid gap-6 border-t border-[#E5E1D8] pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1F3F]">
                    Fokus Layanan B2B
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                      <span>Linen kamar hotel (sheet, duvet, pillowcase)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                      <span>Bath towel, hand towel &amp; pool towel</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                      <span>F&amp;B tablecloth, napkin &amp; seragam staf</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1F3F]">
                    Komitmen Operasional
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                      <span>Pemisahan ketat area kotor &amp; bersih</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                      <span>Armada blind van tertutup anti debu &amp; hujan</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                      <span>Jadwal pick-up &amp; delivery tepat waktu</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Studio Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#E5E1D8] bg-white">
                <Image
                  src="/images/real-washer-portrait.jpg"
                  alt="Mesin cuci komersial industri Nexa Clean"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Layanan Kami — Interactive B2B Category Showcase */}
        <section
          id="layanan"
          className="border-t border-[#E5E1D8] bg-white py-20 sm:py-28"
        >
          <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0099D6]">
                Layanan Kami
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#0B1F3F] sm:text-5xl">
                Solusi Laundry Komersial per Kategori
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Setiap jenis tekstil hotel ditangani dengan mesin, suhu, dan
                prosedur finishing yang sesuai.
              </p>
            </div>

            <div className="mt-10">
              <ServiceShowcase />
            </div>
          </Reveal>
        </section>

        {/* Keunggulan Kami — Sticky Editorial List */}
        <section
          id="keunggulan"
          className="border-y border-[#E5E1D8] bg-white py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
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
                    className="flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-8"
                  >
                    <span className="font-serif text-3xl font-bold text-[#0099D6]">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-[#0B1F3F]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-base leading-relaxed text-slate-600">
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
          <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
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
          </Reveal>
        </section>

        {/* Fasilitas & Workshop — Dark Navy Interactive Showcase */}
        <section id="fasilitas" className="bg-[#0B1F3F] py-20 text-white sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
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
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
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
                        className="rounded-sm border border-[#E5E1D8] bg-white px-4 py-3 text-sm font-semibold text-[#0B1F3F]"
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
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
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
                      Area Operasional
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Kebomas, Gresik, Jawa Timur
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1F3F]" />
                  <div>
                    <p className="font-semibold text-[#0B1F3F]">
                      WhatsApp Business
                    </p>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-[#0099D6] hover:underline"
                    >
                      Chat via WhatsApp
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
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/nexa-clean-logo.png"
                alt="Logo NEXA CLEAN"
                width={64}
                height={64}
                className="h-14 w-auto object-contain"
              />
              <div>
                <span className="font-serif text-3xl font-bold tracking-wide">
                  NEXA CLEAN
                </span>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#00A8E8]">
                  Clean Beyond Standards
                </p>
              </div>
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
