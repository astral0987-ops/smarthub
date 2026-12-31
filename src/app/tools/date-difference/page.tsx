"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDaysIso(daysToAdd: number): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + daysToAdd);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function DateDifferencePage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [startDate, setStartDate] = useState("");
const [endDate, setEndDate] = useState("");

useEffect(() => {
  setStartDate((prev) => prev || getTodayIso());
  setEndDate((prev) => prev || addDaysIso(7));
}, []);
  const diff = useMemo(() => {
    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return null;
    }

    const msPerDay = 1000 * 60 * 60 * 24;
    const rawDays = Math.round((end.getTime() - start.getTime()) / msPerDay);
    const absDays = Math.abs(rawDays);
    const weeks = Math.floor(absDays / 7);
    const remDays = absDays % 7;
    const approxMonths = (absDays / 30.4375).toFixed(1);

    return {
      rawDays,
      absDays,
      weeks,
      remDays,
      approxMonths,
    };
  }, [startDate, endDate]);

  const fmt = (val: number | string) =>
    typeof val === "number"
      ? val.toLocaleString(lang === "bn" ? "bn-BD" : "en-US")
      : val;

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "তারিখের পার্থক্য ও দিন ক্যালকুলেটর"
        : "Date Difference & Days Calculator",
    subtitle:
      lang === "bn"
        ? "দুটো তারিখের মধ্যে মোট দিন, সপ্তাহ ও আনুমানিক মাস হিসাব করুন।"
        : "Calculate exact days, weeks, and approximate months between two dates.",
    startLabel: lang === "bn" ? "শুরুর তারিখ" : "Start Date",
    endLabel: lang === "bn" ? "শেষের তারিখ" : "End Date",
    totalDays: lang === "bn" ? "মোট দিন" : "Total Days",
    weeksLabel: lang === "bn" ? "সপ্তাহ ও দিন" : "Weeks & Days",
    monthsLabel: lang === "bn" ? "আনুমানিক মাস" : "Approx. Months",
    directionPast:
      lang === "bn" ? "শেষের তারিখ শুরুর আগে" : "End date is before start date",
    directionFuture:
      lang === "bn" ? "শেষের তারিখ শুরুর পরে" : "End date is after start date",
    directionSame: lang === "bn" ? "একই দিন" : "Same day",
    plus7: lang === "bn" ? "+৭ দিন" : "+7 Days",
    plus30: lang === "bn" ? "+৩০ দিন" : "+30 Days",
    plus90: lang === "bn" ? "+৯০ দিন" : "+90 Days",
    daysWord: lang === "bn" ? "দিন" : "days",
    weeksWord: lang === "bn" ? "সপ্তাহ" : "weeks",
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

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.startLabel}</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.endLabel}</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
            <div className="mt-2.5 flex flex-wrap gap-2">
              {[
                { label: t.plus7, days: 7 },
                { label: t.plus30, days: 30 },
                { label: t.plus90, days: 90 },
              ].map((preset) => (
                <button
                  key={preset.days}
                  type="button"
                  onClick={() => {
                    const base = new Date(`${startDate}T00:00:00`);
                    if (Number.isNaN(base.getTime())) return;
                    base.setDate(base.getDate() + preset.days);
                    const y = base.getFullYear();
                    const m = String(base.getMonth() + 1).padStart(2, "0");
                    const d = String(base.getDate()).padStart(2, "0");
                    setEndDate(`${y}-${m}-${d}`);
                  }}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-emerald-400"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {diff && (
          <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
                <div className="text-xs font-medium text-emerald-300">{t.totalDays}</div>
                <div className="mt-2 text-3xl font-extrabold text-white">
                  {fmt(diff.absDays)}
                </div>
                <div className="mt-1 text-xs text-emerald-300/80">{t.daysWord}</div>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
                <div className="text-xs font-medium text-slate-400">{t.weeksLabel}</div>
                <div className="mt-2 text-2xl font-bold text-white">
                  {fmt(diff.weeks)} {t.weeksWord}, {fmt(diff.remDays)} {t.daysWord}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
                <div className="text-xs font-medium text-slate-400">{t.monthsLabel}</div>
                <div className="mt-2 text-2xl font-bold text-emerald-400">
                  ~{fmt(diff.approxMonths)}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-center text-sm text-slate-300">
              {diff.rawDays > 0
                ? t.directionFuture
                : diff.rawDays < 0
                  ? t.directionPast
                  : t.directionSame}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}