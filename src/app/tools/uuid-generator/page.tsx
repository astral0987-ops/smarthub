"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";

function generateUuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export default function UuidGeneratorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateList = useCallback((qty: number, upper: boolean) => {
    const safeQty = Math.min(50, Math.max(1, qty));
    const list = Array.from({ length: safeQty }, () => {
      const id = generateUuidV4();
      return upper ? id.toUpperCase() : id.toLowerCase();
    });
    setUuids(list);
  }, []);

  useEffect(() => {
    generateList(count, uppercase);
  }, [count, uppercase, generateList]);

  const copySingle = async (idx: number, val: string) => {
    await navigator.clipboard.writeText(val);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const copyAll = async () => {
    if (!uuids.length) return;
    await navigator.clipboard.writeText(uuids.join("\n"));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1800);
  };

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "UUID জেনারেটর (UUID v4 Generator)"
        : "UUID v4 Generator",
    subtitle:
      lang === "bn"
        ? "একসাথে ১ থেকে ৫০টি ইউনিক UUID v4 তৈরি করুন ও কপি করুন।"
        : "Generate 1 to 50 unique UUID v4 identifiers locally in your browser.",
    countLabel: lang === "bn" ? "সংখ্যা" : "Quantity",
    uppercaseLabel: lang === "bn" ? "বড় হাতের অক্ষর (UPPERCASE)" : "UPPERCASE",
    regenerate: lang === "bn" ? "নতুন করে তৈরি করুন" : "Regenerate",
    copyAll: lang === "bn" ? "সব কপি করুন" : "Copy All",
    copiedAll: lang === "bn" ? "সব কপি হয়েছে!" : "All Copied!",
    copy: lang === "bn" ? "কপি" : "Copy",
    copied: lang === "bn" ? "কপি হয়েছে" : "Copied",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link className="text-sm font-medium text-emerald-400 hover:underline" href="/">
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

        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-300">{t.countLabel}:</label>
            <input
              type="number"
              min={1}
              max={50}
              value={count}
              onChange={(e) => setCount(Number(e.target.value) || 1)}
              className="w-20 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="h-4 w-4 accent-emerald-500"
            />
            {t.uppercaseLabel}
          </label>

          <div className="ml-auto flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => generateList(count, uppercase)}
              className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              {t.regenerate}
            </button>
            <button
              type="button"
              onClick={copyAll}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
            >
              {copiedAll ? t.copiedAll : t.copyAll}
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          {uuids.map((id, idx) => (
            <div
              key={`${id}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3"
            >
              <code className="overflow-x-auto font-mono text-sm text-emerald-300">{id}</code>
              <button
                type="button"
                onClick={() => copySingle(idx, id)}
                className="shrink-0 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-400"
              >
                {copiedIndex === idx ? t.copied : t.copy}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}