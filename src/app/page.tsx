"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
type CategoryItem = {
  id: string;
  en: string;
  bn: string;
  descEn: string;
  descBn: string;
  sampleEn: string;
  sampleBn: string;
};

const CATEGORIES: CategoryItem[] = [
  {
    id: "pdf",
    en: "PDF Tool",
    bn: "পিডিএফ টুল",
    descEn: "Merge, split, compress, and inspect PDFs cleanly.",
    descBn: "পিডিএফ মার্জ, স্প্লিট, কম্প্রেস ও সহজে দেখুন।",
    sampleEn: "PDF Merger",
    sampleBn: "পিডিএফ মার্জার",
  },
  {
    id: "image",
    en: "Image Tools",
    bn: "ইমেজ টুলস",
    descEn: "Resize, crop, convert, and optimize images.",
    descBn: "ছবির সাইজ বদলানো, ক্রপ, কনভার্ট ও অপ্টিমাইজ।",
    sampleEn: "Image Compressor",
    sampleBn: "ইমেজ কম্প্রেসর",
  },
  {
    id: "generator",
    en: "Generator Tools",
    bn: "জেনারেটর টুলস",
    descEn: "QR codes, passwords, UUIDs, and meta tags.",
    descBn: "কিউআর কোড, পাসওয়ার্ড, ইউইউআইডি ও মেটা ট্যাগ।",
    sampleEn: "Password Generator",
    sampleBn: "পাসওয়ার্ড জেনারেটর",
  },
  {
    id: "calculators",
    en: "Smart Calculators",
    bn: "স্মার্ট ক্যালকুলেটর",
    descEn: "Age, BMI, EMI, percentage, and scientific math.",
    descBn: "বয়স, বিএমআই, ইএমআই, শতাংশ ও হিসাব।",
    sampleEn: "Age & BMI Calc",
    sampleBn: "বয়স ও বিএমআই",
  },
  {
    id: "ai",
    en: "AI Tools",
    bn: "এআই টুলস",
    descEn: "Summaries, rewrites, prompts, and assistants.",
    descBn: "সারসংক্ষেপ, রিরাইট, প্রম্পট ও অ্যাসিস্ট্যান্ট।",
    sampleEn: "Text Summarizer",
    sampleBn: "টেক্সট সামারাইজার",
  },
  {
    id: "finance",
    en: "Currency & Finance",
    bn: "কারেন্সি ও ফাইন্যান্স",
    descEn: "Exchange rates, ROI, VAT/tax, and budget planners.",
    descBn: "মুদ্রা বিনিময়, আরওআই, ভ্যাট ও বাজেট হিসাব।",
    sampleEn: "BDT Converter",
    sampleBn: "টাকা কনভার্টার",
  },
  {
    id: "education",
    en: "Education & Quiz",
    bn: "শিক্ষা ও কুইজ",
    descEn: "Practice quizzes, flashcards, and GPA calculators.",
    descBn: "অনুশীলন কুইজ, ফ্ল্যাশকার্ড ও জিপিএ হিসাব।",
    sampleEn: "CGPA Calculator",
    sampleBn: "সিজিপিএ ক্যালকুলেটর",
  },
  {
    id: "guides",
    en: "Knowledge & Guides",
    bn: "জ্ঞান ও গাইড",
    descEn: "Step-by-step tutorials, checklists, and references.",
    descBn: "ধাপে ধাপে টিউটোরিয়াল, চেকলিস্ট ও তথ্য।",
    sampleEn: "SEO Checklist",
    sampleBn: "এসইও চেকলিস্ট",
  },
  {
    id: "utilities",
    en: "Daily Utilities",
    bn: "দৈনন্দিন ইউটিলিটি",
    descEn: "Word counter, stopwatch, unit converter, notes.",
    descBn: "শব্দ গণনা, স্টপওয়াচ, ইউনিট ও নোটস।",
    sampleEn: "Word Counter",
    sampleBn: "শব্দ গণনা",
  },
  {
    id: "dev",
    en: "Developer Tools",
    bn: "ডেভেলপার টুলস",
    descEn: "JSON formatter, Base64, regex tester, diff view.",
    descBn: "জেসন ফরম্যাটার, বেস৬৪ ও কোড হেল্পার।",
    sampleEn: "JSON Formatter",
    sampleBn: "জেসন ফরম্যাটার",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.filter((item) => {
      const matchesCat = selectedCat === "all" || item.id === selectedCat;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.en.toLowerCase().includes(q) ||
        item.bn.toLowerCase().includes(q) ||
        item.descEn.toLowerCase().includes(q) ||
        item.descBn.toLowerCase().includes(q) ||
        item.sampleEn.toLowerCase().includes(q) ||
        item.sampleBn.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCat]);

  const t = {
    badge: lang === "bn" ? "বাংলা ও ইংরেজি • ১০টি বিভাগ" : "Bilingual • 10 Categories",
    title: "SmartHub",
    tagline: "Everything You Need, All in One Place.",
    subtitle:
      lang === "bn"
        ? "বাংলাদেশ ও আন্তর্জাতিক ব্যবহারকারীদের জন্য দ্রুত, বিনামূল্যে এবং রেসপন্সিভ অনলাইন টুলস।"
        : "Fast, free, and responsive online tools built for Bangladesh and global users.",
    searchPlaceholder:
      lang === "bn"
        ? "টুল বা বিভাগ খুঁজুন (যেমন: PDF, BMI, JSON)..."
        : "Search tools or categories (e.g., PDF, BMI, JSON)...",
    all: lang === "bn" ? "সব বিভাগ" : "All",
    popular: lang === "bn" ? "প্রথম ২০টি টুলের রোডম্যাপ প্রস্তুত" : "First 20 Tools Roadmap Ready",
    openTool: lang === "bn" ? "শীঘ্রই আসছে" : "Coming Soon",
    adsNote:
      lang === "bn"
        ? "AdSense ও SEO উপযোগী পরিচ্ছন্ন লেআউট • Free Tier Stack"
        : "AdSense & SEO-ready clean layout • Free Tier Stack",
    empty: lang === "bn" ? "কোনো বিভাগ মেলেনি।" : "No matching category found.",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 font-bold text-slate-950">
              S
            </div>
            <div>
              <div className="text-lg font-bold tracking-tight text-white">
                {t.title}
              </div>
              <div className="text-xs text-slate-400">{t.tagline}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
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
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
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

      <main className="mx-auto max-w-6xl px-4 py-12">
        <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            {t.badge}
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t.title} — <span className="text-emerald-400">{t.tagline}</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300 sm:text-lg">
            {t.subtitle}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full flex-1 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-emerald-400"
            />
            <span className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-xs text-slate-300">
              {t.popular}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCat === "all"
                  ? "bg-white text-slate-950"
                  : "border border-slate-700 text-slate-300 hover:border-slate-500"
              }`}
            >
              {t.all} ({CATEGORIES.length})
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCat(c.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  selectedCat === c.id
                    ? "bg-emerald-400 text-slate-950"
                    : "border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600"
                }`}
              >
                {lang === "bn" ? c.bn : c.en}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-10">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-slate-400">
              {t.empty}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-emerald-500/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-semibold text-white">
                        {lang === "bn" ? item.bn : item.en}
                      </h2>
                      <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                        {lang === "bn" ? item.en : item.bn}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">
                      {lang === "bn" ? item.descBn : item.descEn}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
                    <span className="text-emerald-300">
                      {lang === "bn" ? item.sampleBn : item.sampleEn}
                    </span>
                    <span className="text-slate-500">{t.openTool}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-400">
        <div>SmartHub • Everything You Need, All in One Place.</div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-5">
          <Link href="/about" className="hover:text-emerald-400">About</Link>
          <Link href="/privacy-policy" className="hover:text-emerald-400">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-emerald-400">Terms</Link>
          <Link href="/contact" className="hover:text-emerald-400">Contact</Link>
        </div>
      </footer>
    </div>
  );
}