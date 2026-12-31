"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function QrCodeGeneratorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [text, setText] = useState("https://smarthub.example.com");
  const [size, setSize] = useState(256);

  const qrUrl = useMemo(() => {
    const clean = text.trim() || "SmartHub";
    return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(
      clean
    )}`;
  }, [text, size]);

  const handleDownload = async () => {
    try {
      const res = await fetch(qrUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "smarthub-qr.png";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      window.open(qrUrl, "_blank", "noopener,noreferrer");
    }
  };

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "কিউআর কোড জেনারেটর (QR Code Generator)"
        : "QR Code Generator",
    subtitle:
      lang === "bn"
        ? "যেকোনো লিংক, ফোন নম্বর বা টেক্সটের জন্য QR কোড তৈরি করুন ও PNG ডাউনলোড করুন।"
        : "Create a QR code for any URL, phone number, or text and download as PNG.",
    inputLabel: lang === "bn" ? "লিংক বা টেক্সট" : "URL or Text",
    placeholder:
      lang === "bn"
        ? "যেমন: https://example.com বা আপনার লেখা..."
        : "e.g. https://example.com or any text...",
    sizeLabel: lang === "bn" ? "সাইজ" : "Size",
    download: lang === "bn" ? "PNG ডাউনলোড করুন" : "Download PNG",
    clear: lang === "bn" ? "মুছে ফেলুন" : "Clear",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-sm font-medium text-emerald-400 hover:underline">
            {t.back}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                lang === "bn"
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-900"
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                lang === "en"
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-900"
              }`}
            >
              English
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{t.title}</h1>
        <p className="mt-2 text-sm text-slate-400">{t.subtitle}</p>

        <div className="mt-6 grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300">
                {t.inputLabel}
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.placeholder}
                rows={5}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300">
                {t.sizeLabel}: {size}×{size}px
              </label>
              <select
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
              >
                <option value={180}>180×180</option>
                <option value={256}>256×256</option>
                <option value={350}>350×350</option>
                <option value={500}>500×500</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                {t.download}
              </button>
              <button
                type="button"
                onClick={() => setText("")}
                className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900"
              >
                {t.clear}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <img
              src={qrUrl}
              alt="Generated QR Code"
              className="max-h-72 w-auto rounded-lg bg-white p-3"
            />
          </div>
        </div>
      </main>
    </div>
  );
}