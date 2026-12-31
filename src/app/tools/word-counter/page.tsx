"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function WordCounterPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s+/g, "").length;
    const sentences = trimmed
      ? trimmed.split(/[.!?।]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length
      : 0;
    const readingTime = Math.max(1, Math.ceil(words / 200));

    return { words, chars, charsNoSpaces, sentences, paragraphs, readingTime };
  }, [text]);

  const handleCopy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    alert(lang === "bn" ? "টেক্সট কপি হয়েছে!" : "Text copied!");
  };

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title: lang === "bn" ? "শব্দ ও অক্ষর গণনা (Word Counter)" : "Word & Character Counter",
    subtitle:
      lang === "bn"
        ? "যেকোনো বাংলা বা ইংরেজি লেখা পেস্ট করুন—সাথে সাথে শব্দ, অক্ষর, বাক্য ও পড়ার সময় জানুন।"
        : "Paste any Bangla or English text to instantly count words, characters, sentences, and reading time.",
    placeholder: lang === "bn" ? "এখানে আপনার লেখা লিখুন বা পেস্ট করুন..." : "Type or paste your text here...",
    words: lang === "bn" ? "শব্দ" : "Words",
    chars: lang === "bn" ? "অক্ষর (স্পেসসহ)" : "Characters (with spaces)",
    charsNoSpaces: lang === "bn" ? "অক্ষর (স্পেস ছাড়া)" : "Characters (no spaces)",
    sentences: lang === "bn" ? "বাক্য" : "Sentences",
    paragraphs: lang === "bn" ? "অনুচ্ছেদ" : "Paragraphs",
    readingTime: lang === "bn" ? "পড়ার সময়" : "Reading Time",
    min: lang === "bn" ? "মিনিট" : "min",
    copy: lang === "bn" ? "কপি করুন" : "Copy Text",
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

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
            <div className="text-2xl font-bold text-emerald-400">{stats.words}</div>
            <div className="mt-1 text-xs text-slate-400">{t.words}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
            <div className="text-2xl font-bold text-white">{stats.chars}</div>
            <div className="mt-1 text-xs text-slate-400">{t.chars}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
            <div className="text-2xl font-bold text-white">{stats.charsNoSpaces}</div>
            <div className="mt-1 text-xs text-slate-400">{t.charsNoSpaces}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
            <div className="text-2xl font-bold text-white">{stats.sentences}</div>
            <div className="mt-1 text-xs text-slate-400">{t.sentences}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
            <div className="text-2xl font-bold text-white">{stats.paragraphs}</div>
            <div className="mt-1 text-xs text-slate-400">{t.paragraphs}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
            <div className="text-2xl font-bold text-emerald-300">
              {stats.words === 0 ? 0 : stats.readingTime} {t.min}
            </div>
            <div className="mt-1 text-xs text-slate-400">{t.readingTime}</div>
          </div>
        </div>

        <div className="mt-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.placeholder}
            rows={10}
            className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
          />
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              {t.copy}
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