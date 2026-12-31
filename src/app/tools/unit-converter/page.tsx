"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type Category = "length" | "weight" | "temperature";

const LENGTH_TO_METER: Record<string, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  inch: 0.0254,
  ft: 0.3048,
  yard: 0.9144,
  mile: 1609.344,
};

const WEIGHT_TO_KG: Record<string, number> = {
  mg: 0.000001,
  g: 0.001,
  kg: 1,
  lb: 0.45359237,
  oz: 0.028349523125,
};

const TEMP_UNITS = ["C", "F", "K"] as const;

export default function UnitConverterPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [category, setCategory] = useState<Category>("length");
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("ft");

  const units = useMemo(() => {
    if (category === "length") return Object.keys(LENGTH_TO_METER);
    if (category === "weight") return Object.keys(WEIGHT_TO_KG);
    return [...TEMP_UNITS];
  }, [category]);

  const handleCategoryChange = (next: Category) => {
    setCategory(next);
    if (next === "length") {
      setFromUnit("m");
      setToUnit("ft");
    } else if (next === "weight") {
      setFromUnit("kg");
      setToUnit("lb");
    } else {
      setFromUnit("C");
      setToUnit("F");
    }
  };

  const converted = useMemo(() => {
    const num = parseFloat(value);
    if (isNaN(num)) return "";

    if (category === "length") {
      const meters = num * (LENGTH_TO_METER[fromUnit] ?? 1);
      const out = meters / (LENGTH_TO_METER[toUnit] ?? 1);
      return String(Math.round(out * 1000000) / 1000000);
    }

    if (category === "weight") {
      const kg = num * (WEIGHT_TO_KG[fromUnit] ?? 1);
      const out = kg / (WEIGHT_TO_KG[toUnit] ?? 1);
      return String(Math.round(out * 1000000) / 1000000);
    }

    // Temperature
    let celsius = num;
    if (fromUnit === "F") celsius = ((num - 32) * 5) / 9;
    if (fromUnit === "K") celsius = num - 273.15;

    let out = celsius;
    if (toUnit === "F") out = (celsius * 9) / 5 + 32;
    if (toUnit === "K") out = celsius + 273.15;

    return String(Math.round(out * 10000) / 10000);
  }, [category, value, fromUnit, toUnit]);

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title: lang === "bn" ? "একক রূপান্তরকারী (Unit Converter)" : "Unit Converter",
    subtitle:
      lang === "bn"
        ? "দৈর্ঘ্য, ওজন এবং তাপমাত্রার একক মুহূর্তেই রূপান্তর করুন।"
        : "Convert length, weight, and temperature units instantly.",
    length: lang === "bn" ? "দৈর্ঘ্য" : "Length",
    weight: lang === "bn" ? "ওজন" : "Weight",
    temp: lang === "bn" ? "তাপমাত্রা" : "Temperature",
    from: lang === "bn" ? "থেকে" : "From",
    to: lang === "bn" ? "এ" : "To",
    result: lang === "bn" ? "রূপান্তরিত মান" : "Converted Value",
    swap: lang === "bn" ? "উল্টে দিন (Swap)" : "Swap Units",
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

        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              ["length", t.length],
              ["weight", t.weight],
              ["temperature", t.temp],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleCategoryChange(key)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                category === key
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-700 bg-slate-900/70 text-slate-300 hover:bg-slate-900"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-slate-400">{t.from}</label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-emerald-400"
            >
              {units.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="mt-3 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>

          <div className="flex items-end justify-center pb-1">
            <button
              type="button"
              onClick={() => {
                const prevFrom = fromUnit;
                setFromUnit(toUnit);
                setToUnit(prevFrom);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-medium text-emerald-300 transition hover:bg-slate-800"
            >
              ⇄ {t.swap}
            </button>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400">{t.to}</label>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-emerald-400"
            >
              {units.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
            <div className="mt-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-lg font-bold text-emerald-300">
              {converted || "0"} {toUnit}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}