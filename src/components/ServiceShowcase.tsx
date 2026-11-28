"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

const SERVICE_CATEGORIES = [
  {
    id: "room-linen",
    label: "Linen Kamar Hotel",
    title: "Linen Kamar & Handuk Standar Hospitality",
    desc: "Penanganan volume tinggi untuk linen kamar tidur dan kamar mandi hotel dengan fokus pada kebersihan higienis, kelembutan serat kain, dan pelipatan presisi.",
    image: "/images/towel-detail.png",
    alt: "Handuk dan linen kamar hotel putih bersih hasil proses Nexa Clean",
    items: [
      "Bed Sheet, Duvet Cover & Pillowcase",
      "Bath Towel, Hand Towel & Face Towel",
      "Bath Mat & Pool Towel",
      "Pemisahan ketat dirty & clean linen",
    ],
  },
  {
    id: "fb-linen",
    label: "F&B & Restoran",
    title: "Tablecloth, Napkin & Banquet Linen",
    desc: "Pencucian khusus noda makanan, minyak, dan minuman menggunakan dosis chemical otomatis serta penyetrikaan flatwork roller berkecepatan tinggi agar kain rata tanpa kerutan.",
    image: "/images/pressing-finishing.png",
    alt: "Proses penyetrikaan roller machine untuk tablecloth dan linen restoran",
    items: [
      "Tablecloth & Table Runner",
      "Guest Napkin & Serviette",
      "Chair Cover & Banquet Skirting",
      "Penanganan noda membandel F&B",
    ],
  },
  {
    id: "guest-uniform",
    label: "Guest & Seragam Staf",
    title: "Guest Laundry & Seragam Operasional Hotel",
    desc: "Perawatan pakaian tamu dan seragam staf menggunakan pressing machine uap bertekanan yang aman dari risiko kain terbakar atau mengilap, siap dikemas eksklusif.",
    image: "/images/workshop-washer.png",
    alt: "Fasilitas mesin cuci komersial Nexa Clean untuk seragam dan guest laundry",
    items: [
      "Seragam Housekeeping & Front Office",
      "Seragam Kitchen & F&B Service",
      "Guest Laundry (Kemeja, Jas, Gaun)",
      "Pengemasan higienis siap pakai",
    ],
  },
];

export default function ServiceShowcase() {
  const [activeId, setActiveId] = useState("room-linen");
  const active =
    SERVICE_CATEGORIES.find((c) => c.id === activeId) ?? SERVICE_CATEGORIES[0];

  return (
    <div>
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-3 border-b border-[#E5E1D8] pb-6">
        {SERVICE_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`rounded-sm border px-5 py-3 text-sm font-semibold transition ${
                isActive
                  ? "border-[#0B1F3F] bg-[#0B1F3F] text-white"
                  : "border-[#E5E1D8] bg-white text-[#0B1F3F] hover:border-[#0B1F3F]/50"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Active Category Content */}
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#E5E1D8] bg-slate-100">
            <Image
              src={active.image}
              alt={active.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0099D6]">
            {active.label}
          </p>
          <h3 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3F] sm:text-4xl">
            {active.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {active.desc}
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {active.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0099D6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href="#kontak"
              className="inline-flex items-center justify-center rounded-sm bg-[#0B1F3F] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#132E5C]"
            >
              Hubungi untuk Kerja Sama
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
