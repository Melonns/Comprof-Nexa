"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";

const SERVICES = [
  "Linen Kamar Hotel (Sheet, Duvet, Towel)",
  "F&B Tablecloth & Napkin",
  "Guest Laundry & Seragam Staf",
  "Paket Commercial Laundry Lengkap",
];

export default function ConsultationForm() {
  const [company, setCompany] = useState("");
  const [picName, setPicName] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !picName.trim()) {
      setError("Mohon lengkapi nama hotel/bisnis dan nama PIC terlebih dahulu.");
      return;
    }

    setError("");
    const text = [
      "Halo Nexa Clean, saya ingin konsultasi layanan commercial laundry.",
      `• Perusahaan/Hotel: ${company.trim()}`,
      `• Nama PIC: ${picName.trim()}`,
      `• Kebutuhan: ${service}`,
      notes.trim() ? `• Catatan: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/6281335279080?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-sm border border-[#E5E1D8] bg-white p-8">
        <CheckCircle2 className="h-8 w-8 text-[#0099D6]" />
        <h3 className="mt-4 font-serif text-2xl font-bold text-[#0B1F3F]">
          Pesan Siap Dikirim via WhatsApp
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Terima kasih, <strong>{picName}</strong>. Tab WhatsApp telah dibuka
          untuk terhubung langsung dengan tim Nexa Clean.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-sm border border-[#0B1F3F] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B1F3F] transition hover:bg-[#0B1F3F] hover:text-white"
        >
          Kirim Pertanyaan Lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-[#E5E1D8] bg-white p-6 sm:p-8"
    >
      <h3 className="font-serif text-2xl font-bold text-[#0B1F3F] sm:text-3xl">
        Jadwalkan Konsultasi B2B
      </h3>
      <p className="mt-1.5 text-base text-slate-600">
        Isi detail singkat di bawah untuk terhubung langsung via WhatsApp.
      </p>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-sm border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          {error}
        </p>
      )}

      <div className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Nama Hotel / Perusahaan *
          </label>
          <input
            id="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Contoh: Hotel Santika Gresik"
            className="mt-1.5 w-full rounded-sm border border-[#E5E1D8] bg-[#F8F7F4]/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <div>
          <label
            htmlFor="picName"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Nama PIC / Jabatan *
          </label>
          <input
            id="picName"
            type="text"
            value={picName}
            onChange={(e) => setPicName(e.target.value)}
            placeholder="Contoh: Budi — Executive Housekeeper"
            className="mt-1.5 w-full rounded-sm border border-[#E5E1D8] bg-[#F8F7F4]/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Layanan yang Dibutuhkan
          </label>
          <select
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-[#E5E1D8] bg-[#F8F7F4]/50 px-3.5 py-2.5 text-sm text-slate-900"
          >
            {SERVICES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="notes"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Estimasi Volume / Jadwal (Opsional)
          </label>
          <textarea
            id="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: Pick-up rutin setiap pagi jam 09.00 WIB"
            className="mt-1.5 w-full rounded-sm border border-[#E5E1D8] bg-[#F8F7F4]/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0B1F3F] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#132E5C]"
      >
        <MessageCircle className="h-4 w-4 text-[#00A8E8]" />
        <span>Kirim via WhatsApp</span>
      </button>
    </form>
  );
}
