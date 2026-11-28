"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PHASES = [
  {
    id: 0,
    label: "Phase 01",
    title: "Intake & Preparation",
    steps: [
      {
        step: 1,
        code: "01",
        name: "Collection",
        desc: "Penjemputan linen kotor dari hotel secara terjadwal menggunakan armada blind van tertutup.",
      },
      {
        step: 2,
        code: "02",
        name: "Inspection",
        desc: "Pemeriksaan awal jenis kain, tingkat noda, dan kondisi fisik linen sebelum diproses.",
      },
      {
        step: 3,
        code: "03",
        name: "Sorting",
        desc: "Pemilahan ketat berdasarkan jenis material, warna, dan kategori (kamar, F&B, atau uniform).",
      },
    ],
  },
  {
    id: 1,
    label: "Phase 02",
    title: "Industrial Processing",
    steps: [
      {
        step: 4,
        code: "04",
        name: "Washing",
        desc: "Pencucian dengan mesin komersial berkapasitas besar dan chemical injection otomatis.",
      },
      {
        step: 5,
        code: "05",
        name: "Drying",
        desc: "Pengeringan pada suhu terukur agar linen 100% bebas kelembapan dan handuk tetap lembut.",
      },
      {
        step: 6,
        code: "06",
        name: "Finishing",
        desc: "Penyetrikaan presisi menggunakan roller & pressing machine uap serta pelipatan standar hotel.",
      },
    ],
  },
  {
    id: 2,
    label: "Phase 03",
    title: "Assurance & Dispatch",
    steps: [
      {
        step: 7,
        code: "07",
        name: "Quality Control",
        desc: "Pemeriksaan 6 poin (kebersihan, aroma, kekeringan, kerapian, jumlah, dan kondisi) sebelum dikemas.",
      },
      {
        step: 8,
        code: "08",
        name: "Packaging",
        desc: "Pengemasan higienis di area clean linen yang terpisah total dari area penerimaan kotor.",
      },
      {
        step: 9,
        code: "09",
        name: "Delivery",
        desc: "Pengiriman tepat waktu sesuai jadwal yang disepakati agar operasional hotel tetap lancar.",
      },
    ],
  },
];

const ALL_STEPS = PHASES.flatMap((p) =>
  p.steps.map((s) => ({ ...s, phaseTitle: p.title, phaseId: p.id }))
);

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(1);
  const current = ALL_STEPS.find((s) => s.step === activeStep) ?? ALL_STEPS[0];

  return (
    <div>
      {/* Phase Tabs */}
      <div className="grid gap-3 sm:grid-cols-3">
        {PHASES.map((phase) => {
          const isCurrentPhase = current.phaseId === phase.id;
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => setActiveStep(phase.steps[0].step)}
              className={`rounded-sm border p-4 text-left transition ${
                isCurrentPhase
                  ? "border-[#0B1F3F] bg-[#0B1F3F] text-white"
                  : "border-[#E5E1D8] bg-white text-[#0B1F3F] hover:border-[#0B1F3F]/50"
              }`}
            >
              <span
                className={`block text-[11px] font-semibold uppercase tracking-widest ${
                  isCurrentPhase ? "text-[#00A8E8]" : "text-slate-500"
                }`}
              >
                {phase.label}
              </span>
              <span className="mt-1 block font-serif text-xl font-bold">
                {phase.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* 9-Step Selector Strip */}
      <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-9">
        {ALL_STEPS.map((item) => {
          const isActive = item.step === activeStep;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(item.step)}
              className={`rounded-sm border px-2 py-3 text-center transition ${
                isActive
                  ? "border-[#0099D6] bg-white text-[#0B1F3F] ring-1 ring-[#0099D6]"
                  : "border-[#E5E1D8] bg-white/70 text-slate-600 hover:border-[#0B1F3F]/40 hover:bg-white"
              }`}
            >
              <span className="block text-xs font-bold text-[#0099D6] sm:text-sm">
                {item.code}
              </span>
              <span className="mt-1 block truncate text-xs font-semibold sm:text-sm">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Step Detail */}
      <div className="mt-6 rounded-sm border border-[#E5E1D8] bg-white p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0099D6]">
              {current.phaseTitle} — Step {current.code} dari 09
            </p>
            <h3 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3F] sm:text-4xl">
              {current.name}
            </h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {current.desc}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Langkah sebelumnya"
              disabled={activeStep === 1}
              onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5E1D8] text-[#0B1F3F] transition hover:border-[#0B1F3F] disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Langkah berikutnya"
              disabled={activeStep === 9}
              onClick={() => setActiveStep((s) => Math.min(9, s + 1))}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5E1D8] text-[#0B1F3F] transition hover:border-[#0B1F3F] disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 h-1 w-full bg-[#F8F7F4]">
          <div
            className="h-full bg-[#0099D6] transition-all duration-300"
            style={{ width: `${(activeStep / 9) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
