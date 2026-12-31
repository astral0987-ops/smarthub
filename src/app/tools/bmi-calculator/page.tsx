"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function BmiCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [weight, setWeight] = useState("");
  const [heightCm, setHeightCm] = useState("");

  const result = useMemo(() => {
    const w = parseFloat(weight);
    const hCm = parseFloat(heightCm);

    if (!w || !hCm || w <= 0 || hCm <= 0) return null;

    const hM = hCm / 100;
    const bmi = w / (hM * hM);
    const rounded = Math.round(bmi * 10) / 10;

    let categoryEn = "Normal weight";
    let categoryBn = "স্বাভাবিক ওজন";
    let colorClass = "text-emerald-400 border-emerald-500/40 bg-emerald-500/10";

    if (bmi < 18.5) {
      categoryEn = "Underweight";
      categoryBn = "ওজন কম";
      colorClass = "text-sky-400 border-sky-500/40 bg-sky-500/10";
    } else if (bmi >= 25 && bmi < 30) {
      categoryEn = "Overweight";
      categoryBn = "অতিরিক্ত ওজন";
      colorClass = "text-amber-400 border-amber-500/40 bg-amber-500/10";
    } else if (bmi >= 30) {
      categoryEn = "Obese";
      categoryBn = "স্থূলতা";
      colorClass = "text-red-400 border-red-500/40 bg-red-500/10";
    }

    return { bmi: rounded, categoryEn, categoryBn, colorClass };
  }, [weight, heightCm]);

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title: lang === "bn" ? "বিএমআই ক্যালকুলেটর (BMI Calculator)" : "BMI Calculator",
    subtitle:
      lang === "bn"
        ? "আপনার ওজন (কেজি) ও উচ্চতা (সেমি) দিয়ে বডি মাস ইনডেক্স (BMI) ও স্বাস্থ্যের অবস্থা জানুন।"
        : "Enter your weight (kg) and height (cm) to calculate your Body Mass Index (BMI).",
    weightLabel: lang === "bn" ? "ওজন (কেজি)" : "Weight (kg)",
    heightLabel: lang === "bn" ? "উচ্চতা (সেমি)" : "Height (cm)",
    weightPlaceholder: lang === "bn" ? "যেমন: 65" : "e.g. 65",
    heightPlaceholder: lang === "bn" ? "যেমন: 170" : "e.g. 170",
    yourBmi: lang === "bn" ? "আপনার BMI" : "Your BMI",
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
            <label className="block text-sm font-medium text-slate-300">{t.weightLabel}</label>
            <input
              type="number"
              min="1"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={t.weightPlaceholder}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.heightLabel}</label>
            <input
              type="number"
              min="1"
              step="0.1"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              placeholder={t.heightPlaceholder}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
            />
          </div>
        </div>

        {result && (
          <div className={`mt-6 rounded-2xl border p-6 text-center ${result.colorClass}`}>
            <div className="text-sm font-medium opacity-90">{t.yourBmi}</div>
            <div className="mt-1 text-5xl font-extrabold">{result.bmi}</div>
            <div className="mt-2 text-lg font-semibold">
              {lang === "bn" ? result.categoryBn : result.categoryEn}
            </div>
          </div>
        )}

        {(weight || heightCm) && (
          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                setWeight("");
                setHeightCm("");
              }}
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