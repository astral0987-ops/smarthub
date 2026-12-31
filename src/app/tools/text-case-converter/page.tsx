"use client";

import React, { useState } from "react";
import Link from "next/link";

function toTitleCase(text: string): string {
  return text.replace(
    /\w\S*/g,
    (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  );
}

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function TextCaseConverterPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const applyTransform = (mode: "upper" | "lower" | "title" | "slug" | "clean") => {
    if (!text.trim()) return;
    if (mode === "upper") setText(text.toUpperCase());
    if (mode === "lower") setText(text.toLowerCase());
    if (mode === "title") setText(toTitleCase(text));
    if (mode === "slug") setText(toSlug(text));
    if (mode === "clean") setText(text.replace(/\s+/g, " ").trim());
  };

  const handleCopy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "টেক্সট কেস ও স্লাগ কনভার্টার"
        : "Text Case & Slug Converter",
    subtitle:
      lang === "bn"
        ? "ইংরেজি লেখা বড়/ছোট হাতের অক্ষরে বদলান, URL স্লাগ তৈরি করুন বা বাড়তি স্পেস মুছুন।"
        : "Convert text case, generate SEO slugs, or clean extra whitespace in one click.",
    placeholder:
      lang === "bn"
        ? "এখানে আপনার লেখা লিখুন বা পেস্ট করুন..."
        : "Type or paste your text here...",
    upper: "UPPERCASE",
    lower: "lowercase",
    titleCase: "Title Case",
    slug: lang === "bn" ? "URL স্লাগ (Slug)" : "URL Slug",
    clean: lang === "bn" ? "স্পেস পরিষ্কার" : "Clean Spaces",
    copy: lang === "bn" ? "কপি করুন" : "Copy",
    copied: lang === "bn" ? "কপি হয়েছে!" : "Copied!",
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

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => applyTransform("upper")}
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            {t.upper}
          </button>
          <button
            type="button"
            onClick={() => applyTransform("lower")}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            {t.lower}
          </button>
          <button
            type="button"
            onClick={() => applyTransform("title")}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            {t.titleCase}
          </button>
          <button
            type="button"
            onClick={() => applyTransform("slug")}
            className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20"
          >
            {t.slug}
          </button>
          <button
            type="button"
            onClick={() => applyTransform("clean")}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            {t.clean}
          </button>
        </div>

        <div className="mt-5">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.placeholder}
            rows={10}
            className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
          />
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              {copied ? t.copied : t.copy}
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
      </main>
    </div>
  );
}