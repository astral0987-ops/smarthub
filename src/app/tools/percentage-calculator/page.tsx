"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function PercentageCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");

  // 1) What is X% of Y?
  const [p1, setP1] = useState("");
  const [v1, setV1] = useState("");

  // 2) X is what % of Y?
  const [x2, setX2] = useState("");
  const [y2, setY2] = useState("");

  // 3) Percentage increase/decrease from X to Y
  const [from3, setFrom3] = useState("");
  const [to3, setTo3] = useState("");

  const r1 = useMemo(() => {
    const p = parseFloat(p1);
    const v = parseFloat(v1);
    if (isNaN(p) || isNaN(v)) return null;
    return Math.round(((p / 100) * v) * 100) / 100;
  }, [p1, v1]);

  const r2 = useMemo(() => {
    const x = parseFloat(x2);
    const y = parseFloat(y2);
    if (isNaN(x) || isNaN(y) || y === 0) return null;
    return Math.round(((x / y) * 100) * 100) / 100;
  }, [x2, y2]);

  const r3 = useMemo(() => {
    const f = parseFloat(from3);
    const t = parseFloat(to3);
    if (isNaN(f) || isNaN(t) || f === 0) return null;
    const diff = ((t - f) / Math.abs(f)) * 100;
    return Math.round(diff * 100) / 100;
  }, [from3, to3]);

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "শতাংশ ক্যালকুলেটর (Percentage Calculator)"
        : "Percentage Calculator",
    subtitle:
      lang === "bn"
        ? "ডিসকাউন্ট, শতকরা হার এবং বৃদ্ধি/হ্রাসের হিসাব মুহূর্তেই বের করুন।"
        : "Quickly calculate percentages, ratios, and percentage increase or decrease.",
    c1Title: lang === "bn" ? "১. X এর Y% কত?" : "1. What is X% of Y?",
    c1Percent: lang === "bn" ? "শতাংশ (%)" : "Percentage (%)",
    c1Value: lang === "bn" ? "সংখ্যা (Y)" : "Number (Y)",
    c2Title: lang === "bn" ? "২. X সংখ্যাটি Y এর কত শতাংশ?" : "2. X is what % of Y?",
    c2Part: lang === "bn" ? "অংশ (X)" : "Part (X)",
    c2Total: lang === "bn" ? "মোট (Y)" : "Total (Y)",
    c3Title:
      lang === "bn"
        ? "৩. বৃদ্ধি বা হ্রাসের হার (X থেকে Y)"
        : "3. Percentage Change (from X to Y)",
    c3From: lang === "bn" ? "প্রাথমিক মান (X)" : "Initial Value (X)",
    c3To: lang === "bn" ? "নতুন মান (Y)" : "New Value (Y)",
    result: lang === "bn" ? "ফলাফল:" : "Result:",
    increase: lang === "bn" ? "বৃদ্ধি" : "increase",
    decrease: lang === "bn" ? "হ্রাস" : "decrease",
    clear: lang === "bn" ? "সব মুছে ফেলুন" : "Clear All",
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

        <div className="mt-6 space-y-5">
          {/* Card 1 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">{t.c1Title}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input
                type="number"
                value={p1}
                onChange={(e) => setP1(e.target.value)}
                placeholder={t.c1Percent}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
              />
              <input
                type="number"
                value={v1}
                onChange={(e) => setV1(e.target.value)}
                placeholder={t.c1Value}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
              />
            </div>
            {r1 !== null && (
              <div className="mt-4 text-sm text-slate-300">
                {t.result}{" "}
                <span className="text-xl font-bold text-emerald-400">{r1}</span>
              </div>
            )}
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">{t.c2Title}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input
                type="number"
                value={x2}
                onChange={(e) => setX2(e.target.value)}
                placeholder={t.c2Part}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
              />
              <input
                type="number"
                value={y2}
                onChange={(e) => setY2(e.target.value)}
                placeholder={t.c2Total}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
              />
            </div>
            {r2 !== null && (
              <div className="mt-4 text-sm text-slate-300">
                {t.result}{" "}
                <span className="text-xl font-bold text-emerald-400">{r2}%</span>
              </div>
            )}
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">{t.c3Title}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input
                type="number"
                value={from3}
                onChange={(e) => setFrom3(e.target.value)}
                placeholder={t.c3From}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
              />
              <input
                type="number"
                value={to3}
                onChange={(e) => setTo3(e.target.value)}
                placeholder={t.c3To}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
              />
            </div>
            {r3 !== null && (
              <div className="mt-4 text-sm text-slate-300">
                {t.result}{" "}
                <span
                  className={`text-xl font-bold ${
                    r3 >= 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {r3 > 0 ? `+${r3}%` : `${r3}%`}{" "}
                  {r3 >= 0 ? t.increase : t.decrease}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setP1("");
              setV1("");
              setX2("");
              setY2("");
              setFrom3("");
              setTo3("");
            }}
            className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900"
          >
            {t.clear}
          </button>
        </div>
      </main>
    </div>
  );
}