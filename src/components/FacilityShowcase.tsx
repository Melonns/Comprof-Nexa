"use client";

import { useState } from "react";
import Image from "next/image";

const FACILITIES = [
  {
    id: "washer",
    title: "Washer Machine",
    tag: "Heavy-Duty Washing",
    image: "/images/washer-machine.jpg",
    alt: "Fasilitas mesin cuci industri stainless-steel Nexa Clean",
    points: [
      "Mesin cuci kapasitas besar untuk volume linen hotel tinggi.",
      "Dosis bahan kimia (chemical injection) otomatis untuk menjaga kekuatan serat kain.",
      "Efektif mengangkat noda membandel pada linen kamar & F&B.",
    ],
  },
  {
    id: "dryer",
    title: "Dryer Machine",
    tag: "Controlled Temperature",
    image: "/images/dryer-machine.jpg",
    alt: "Area pengeringan dan mesin industri higienis Nexa Clean",
    points: [
      "Pengeringan suhu terukur untuk hasil 100% bebas kelembapan.",
      "Menjaga tekstur handuk (bath towel) tetap lembut, halus, dan mengembang.",
      "Proses efisien untuk mengejar turnaround time pengiriman.",
    ],
  },
  {
    id: "pressing",
    title: "Pressing Machine",
    tag: "Guest & Uniform Care",
    image: "/images/pressing-machine.jpg",
    alt: "Proses finishing dan pressing uap presisi Nexa Clean",
    points: [
      "Sistem uap bertekanan yang aman dari risiko kain terbakar atau mengilap.",
      "Khusus penanganan Guest Laundry dan seragam staf hotel.",
      "Menghasilkan kerapian presisi dan siap dikemas eksklusif.",
    ],
  },
  {
    id: "roller",
    title: "Roller Machine",
    tag: "Flatwork Ironer",
    image: "/images/roller-machine.jpg",
    alt: "Mesin roller flatwork ironer untuk linen hotel berukuran besar",
    points: [
      "Penyetrikaan berkecepatan tinggi khusus linen berukuran besar.",
      "Tekanan dan suhu roll presisi agar kain rata dan bebas kerutan instan.",
      "Memudahkan pelipatan presisi sesuai standar ketat housekeeping hotel.",
    ],
  },
  {
    id: "transport",
    title: "Armada Blind Van",
    tag: "Hygienic Logistics",
    image: "/images/real-van.jpg",
    alt: "Armada blind van tertutup Nexa Clean untuk pengiriman linen higienis",
    points: [
      "Pemisahan ketat dirty dan clean linen mencegah kontaminasi silang.",
      "Armada blind van tertutup melindungi linen dari debu dan hujan.",
      "Jadwal pick-up dan delivery tepat waktu.",
    ],
  },
];

export default function FacilityShowcase() {
  const [selectedId, setSelectedId] = useState("washer");
  const active = FACILITIES.find((f) => f.id === selectedId) ?? FACILITIES[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Selector */}
      <div className="space-y-2 lg:col-span-5">
        {FACILITIES.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`flex w-full flex-col items-start gap-1 rounded-sm border px-5 py-4 text-left transition sm:flex-row sm:items-center sm:justify-between ${
                isSelected
                  ? "border-[#00A8E8] bg-white/10 text-white"
                  : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/30 hover:text-white"
              }`}
            >
              <span className="font-serif text-xl font-bold">
                {item.title}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#00A8E8]">
                {item.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Preview & Specs */}
      <div className="rounded-sm border border-white/15 bg-white/5 p-6 lg:col-span-7">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#07152B]">
          <Image
            src={active.image}
            alt={active.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="select-none object-cover"
            draggable={false}
          />
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
            {active.tag}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
            {active.title}
          </h3>
          <ul className="mt-4 space-y-2.5 text-base text-slate-200">
            {active.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A8E8]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
