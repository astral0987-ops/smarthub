"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

export default function AgeCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [birthDate, setBirthDate] = useState("");
 const [targetDate, setTargetDate] = useState("");

useEffect(() => {
  const today = new Date().toISOString().split("T")[0];
  setTargetDate((prev) => prev || today);
}, []);

  const result = useMemo(() => {
    if (!birthDate || !targetDate) return null;

    const start = new Date(birthDate);
    const end = new Date(targetDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime()) || end < start) {
      return { error: true as const };
    }

    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const diffMs = end.getTime() - start.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    return {
      error: false as const,
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
    };
  }, [birthDate, targetDate]);

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title: lang === "bn" ? "বয়স ক্যালকুলেটর (Age Calculator)" : "Age Calculator",
    subtitle:
      lang === "bn"
        ? "জন্ম তারিখ দিয়ে আপনার সঠিক বয়স (বছর, মাস, দিন) ও মোট দিন সংখ্যা হিসাব করুন।"
        : "Calculate your exact age in years, months, days, weeks, and total days.",
    dob: lang === "bn" ? "জন্ম তারিখ (Date of Birth)" : "Date of Birth",
    asOf: lang === "bn" ? "কোন তারিখ পর্যন্ত (Age at the Date of)" : "Age at the Date of",
    invalid:
      lang === "bn"
        ? "জন্ম তারিখ অবশ্যই লক্ষ্য তারিখের আগে হতে হবে।"
        : "Birth date must be earlier than the target date.",
    years: lang === "bn" ? "বছর" : "Years",
    months: lang === "bn" ? "মাস" : "Months",
    days: lang === "bn" ? "দিন" : "Days",
    totalMonths: lang === "bn" ? "মোট মাস" : "Total Months",
    totalWeeks: lang === "bn" ? "মোট সপ্তাহ" : "Total Weeks",
    totalDays: lang === "bn" ? "মোট দিন" : "Total Days",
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

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.dob}</label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.asOf}</label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
        </div>

        {birthDate && result && result.error && (
          <div className="mt-6 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
            {t.invalid}
          </div>
        )}

        {result && !result.error && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-3xl font-bold text-emerald-400">{result.years}</div>
              <div className="mt-1 text-xs text-slate-300">{t.years}</div>
            </div>
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-3xl font-bold text-emerald-400">{result.months}</div>
              <div className="mt-1 text-xs text-slate-300">{t.months}</div>
            </div>
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-3xl font-bold text-emerald-400">{result.days}</div>
              <div className="mt-1 text-xs text-slate-300">{t.days}</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
              <div className="text-xl font-bold text-white">{result.totalMonths}</div>
              <div className="mt-1 text-xs text-slate-400">{t.totalMonths}</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
              <div className="text-xl font-bold text-white">{result.totalWeeks}</div>
              <div className="mt-1 text-xs text-slate-400">{t.totalWeeks}</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
              <div className="text-xl font-bold text-white">{result.totalDays}</div>
              <div className="mt-1 text-xs text-slate-400">{t.totalDays}</div>
            </div>
          </div>
        )}

        {birthDate && (
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setBirthDate("")}
              className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900"
            >
              {t.clear}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}