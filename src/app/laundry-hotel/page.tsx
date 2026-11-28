import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle, ShieldCheck, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Jasa Laundry Hotel & Linen Komersial | NEXA CLEAN",
  description:
    "Layanan laundry hotel B2B di Gresik & Jawa Timur untuk pencucian bed sheet, duvet cover, handuk, dan seragam staf hotel dengan standar higienis dan ketepatan waktu.",
  keywords: [
    "jasa laundry hotel",
    "laundry linen hotel",
    "laundry hotel gresik",
    "laundry hotel jawa timur",
    "commercial laundry hotel",
    "nexa clean",
  ],
};

const HOTEL_ITEMS = [
  "Bed Sheet, Duvet Cover & Pillowcase",
  "Bath Towel, Hand Towel & Face Towel",
  "Bath Mat & Pool Towel",
  "Guest Laundry & Seragam Staf Hotel",
  "Kebutuhan linen & tekstil hotel lainnya sesuai permintaan kontrak",
];

const STANDARDS = [
  "Pemisahan ketat area dirty linen dan clean linen untuk mencegah kontaminasi silang.",
  "Mesin cuci & dryer industri berkapasitas besar dengan chemical injection otomatis.",
  "Penyetrikaan flatwork roller ironer untuk linen lebar agar rata tanpa kerutan.",
  "Pemeriksaan Quality Control 6 poin (kebersihan, aroma, kekeringan, kerapian, jumlah, kondisi).",
  "Pengiriman terjadwal menggunakan armada blind van tertutup anti debu dan hujan.",
];

export default function LaundryHotelPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#0B1F3F]">
      <header className="border-b border-[#E5E1D8] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/nexa-clean-logo.png"
              alt="Logo NEXA CLEAN"
              width={56}
              height={56}
              className="h-10 w-auto object-contain sm:h-12"
            />
            <span className="font-serif text-xl font-extrabold tracking-tight text-[#0B1F3F]">
              NEXA CLEAN
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3F] transition hover:text-[#0099D6]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-[#0B1F3F] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#00A8E8]">
              Layanan B2B Perhotelan • Gresik &amp; Jawa Timur
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Jasa Laundry Hotel &amp; Linen Komersial
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              NEXA CLEAN melayani kontrak pencucian linen hotel secara rutin
              untuk menjaga kebersihan, kelembutan serat kain, dan ketepatan
              jadwal operasional housekeeping—seperti yang telah dipercaya oleh{" "}
              <strong className="text-white">Hotel Santika Gresik</strong>,{" "}
              <strong className="text-white">KHAS Hotel Gresik</strong>, dan{" "}
              <strong className="text-white">Grab Hotel Gresik</strong>.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="/api/whatsapp"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#0099D6] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0082B8]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Hubungi via WhatsApp</span>
              </a>
              <Link
                href="/#kontak"
                className="inline-flex items-center justify-center rounded-sm border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Isi Form Konsultasi B2B
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl font-bold text-[#0B1F3F]">
                Cakupan Linen Hotel yang Ditangani
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Setiap kategori kain dipilah dan diproses dengan suhu serta
                formulasi chemical yang sesuai agar umur pakai linen hotel tetap
                panjang.
              </p>
              <ul className="mt-6 space-y-3">
                {HOTEL_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base font-medium text-slate-700"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#0099D6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-[#E5E1D8] bg-white p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2.5 text-[#0B1F3F]">
                <ShieldCheck className="h-5 w-5 text-[#0099D6]" />
                <h2 className="font-serif text-2xl font-bold">
                  Standar Operasional &amp; Logistik
                </h2>
              </div>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {STANDARDS.map((std) => (
                  <li key={std} className="flex items-start gap-3">
                    <Truck className="mt-1 h-4 w-4 shrink-0 text-[#0099D6]" />
                    <span>{std}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1F3F] py-8 text-center text-xs text-slate-400">
        © 2026 Nexa Clean — Jasa Laundry Hotel &amp; Commercial Laundry Solutions.
      </footer>
    </div>
  );
}
