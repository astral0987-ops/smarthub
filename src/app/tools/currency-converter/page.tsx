"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type CurrencyOption = {
  id: string;
  countryEn: string;
  countryBn: string;
  code: string;
  flagCode: string;
  rateToUSD: number;
};

const CURRENCIES: CurrencyOption[] = [
  { id: "BD-BDT", countryEn: "Bangladesh", countryBn: "বাংলাদেশ", code: "BDT", flagCode: "bd", rateToUSD: 119.5 },
  { id: "US-USD", countryEn: "United States", countryBn: "যুক্তরাষ্ট্র", code: "USD", flagCode: "us", rateToUSD: 1 },
  { id: "IN-INR", countryEn: "India", countryBn: "ভারত", code: "INR", flagCode: "in", rateToUSD: 84.5 },
  { id: "GB-GBP", countryEn: "United Kingdom", countryBn: "যুক্তরাজ্য", code: "GBP", flagCode: "gb", rateToUSD: 0.79 },
  { id: "EU-EUR", countryEn: "Eurozone", countryBn: "ইউরোজোন", code: "EUR", flagCode: "eu", rateToUSD: 0.92 },
  { id: "AE-AED", countryEn: "United Arab Emirates", countryBn: "সংযুক্ত আরব আমিরাত", code: "AED", flagCode: "ae", rateToUSD: 3.67 },
  { id: "SA-SAR", countryEn: "Saudi Arabia", countryBn: "সৌদি আরব", code: "SAR", flagCode: "sa", rateToUSD: 3.75 },
  { id: "MY-MYR", countryEn: "Malaysia", countryBn: "মালয়েশিয়া", code: "MYR", flagCode: "my", rateToUSD: 4.47 },
  { id: "SG-SGD", countryEn: "Singapore", countryBn: "সিঙ্গাপুর", code: "SGD", flagCode: "sg", rateToUSD: 1.34 },
  { id: "CA-CAD", countryEn: "Canada", countryBn: "কানাডা", code: "CAD", flagCode: "ca", rateToUSD: 1.39 },
  { id: "AU-AUD", countryEn: "Australia", countryBn: "অস্ট্রেলিয়া", code: "AUD", flagCode: "au", rateToUSD: 1.53 },
  { id: "JP-JPY", countryEn: "Japan", countryBn: "জাপান", code: "JPY", flagCode: "jp", rateToUSD: 154.0 },
  { id: "CN-CNY", countryEn: "China", countryBn: "চীন", code: "CNY", flagCode: "cn", rateToUSD: 7.24 },
  { id: "QA-QAR", countryEn: "Qatar", countryBn: "কাতার", code: "QAR", flagCode: "qa", rateToUSD: 3.64 },
  { id: "KW-KWD", countryEn: "Kuwait", countryBn: "কুয়েত", code: "KWD", flagCode: "kw", rateToUSD: 0.31 },
  { id: "OM-OMR", countryEn: "Oman", countryBn: "ওমান", code: "OMR", flagCode: "om", rateToUSD: 0.385 },
  { id: "BH-BHD", countryEn: "Bahrain", countryBn: "বাহরাইন", code: "BHD", flagCode: "bh", rateToUSD: 0.376 },
  { id: "TR-TRY", countryEn: "Turkey", countryBn: "তুরস্ক", code: "TRY", flagCode: "tr", rateToUSD: 34.5 },
  { id: "TH-THB", countryEn: "Thailand", countryBn: "থাইল্যান্ড", code: "THB", flagCode: "th", rateToUSD: 34.2 },
  { id: "KR-KRW", countryEn: "South Korea", countryBn: "দক্ষিণ কোরিয়া", code: "KRW", flagCode: "kr", rateToUSD: 1390 },
];

export default function CurrencyConverterPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [amount, setAmount] = useState<string>("100");
  const [fromId, setFromId] = useState<string>("BD-BDT");
  const [toId, setToId] = useState<string>("US-USD");
  const [search, setSearch] = useState<string>("");
  const [customRate, setCustomRate] = useState<string>("");

  const sortedCurrencies = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? CURRENCIES.filter(
          (c) =>
            c.countryEn.toLowerCase().includes(q) ||
            c.countryBn.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q)
        )
      : [...CURRENCIES];

    return list.sort((a, b) =>
      lang === "bn"
        ? a.countryBn.localeCompare(b.countryBn, "bn")
        : a.countryEn.localeCompare(b.countryEn, "en")
    );
  }, [lang, search]);

  const fromItem = useMemo(
    () => CURRENCIES.find((c) => c.id === fromId) ?? CURRENCIES[0],
    [fromId]
  );
  const toItem = useMemo(
    () => CURRENCIES.find((c) => c.id === toId) ?? CURRENCIES[1],
    [toId]
  );

  const rate = useMemo(() => {
    const manual = parseFloat(customRate);
    if (!Number.isNaN(manual) && manual > 0) return manual;
    return toItem.rateToUSD / fromItem.rateToUSD;
  }, [customRate, fromItem, toItem]);

  const converted = useMemo(() => {
    const val = parseFloat(amount);
    if (Number.isNaN(val)) return 0;
    return val * rate;
  }, [amount, rate]);

  const handleSwap = () => {
    setFromId(toItem.id);
    setToId(fromItem.id);
    setCustomRate("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-4 py-6">
        <Link href="/" className="text-sm text-emerald-400 hover:underline">
          {lang === "bn" ? "← সব টুল (হোম)" : "← All Tools (Home)"}
        </Link>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setLang("bn")}
            className={`rounded-lg px-3 py-1.5 text-sm ${
              lang === "bn" ? "bg-emerald-500 font-semibold text-slate-950" : "bg-slate-800"
            }`}
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-lg px-3 py-1.5 text-sm ${
              lang === "en" ? "bg-emerald-500 font-semibold text-slate-950" : "bg-slate-800"
            }`}
          >
            English
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-16">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <h1 className="text-2xl font-bold text-white">
            {lang === "bn" ? "কারেন্সি কনভার্টার" : "Currency Converter"}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {lang === "bn"
              ? "আসল পতাকা, বর্ণানুক্রমিক সাজানো ও কাস্টম রেট (রেফারেন্স হার)।"
              : "SVG flags, A–Z sorting, and custom rates (reference rates)."}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">
                {lang === "bn" ? "পরিমাণ" : "Amount"}
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-slate-400">
                {lang === "bn" ? "দেশ/কোড খুঁজুন" : "Search country / code"}
              </label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={lang === "bn" ? "BDT, ভারত, USD..." : "BDT, India, USD..."}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-slate-400">
                {lang === "bn" ? "কাস্টম রেট (ঐচ্ছিক)" : "Custom Rate (Optional)"}
              </label>
              <input
                type="number"
                step="any"
                value={customRate}
                onChange={(e) => setCustomRate(e.target.value)}
                placeholder={rate.toFixed(4)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
            <div>
              <label className="mb-1.5 block text-xs text-slate-400">
                {lang === "bn" ? "থেকে (From)" : "From"}
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2">
                <img
                  src={`https://flagcdn.com/w40/${fromItem.flagCode}.png`}
                  alt={fromItem.code}
                  className="h-5 w-7 rounded-sm object-cover"
                />
                <select
                  value={fromItem.id}
                  onChange={(e) => setFromId(e.target.value)}
                  className="w-full bg-transparent text-sm text-white outline-none"
                >
                  {sortedCurrencies.map((c) => (
                    <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                      {lang === "bn" ? `${c.countryBn} (${c.code})` : `${c.countryEn} (${c.code})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSwap}
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-emerald-300 hover:border-emerald-400"
            >
              ⇄ Swap
            </button>

            <div>
              <label className="mb-1.5 block text-xs text-slate-400">
                {lang === "bn" ? "এতে (To)" : "To"}
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2">
                <img
                  src={`https://flagcdn.com/w40/${toItem.flagCode}.png`}
                  alt={toItem.code}
                  className="h-5 w-7 rounded-sm object-cover"
                />
                <select
                  value={toItem.id}
                  onChange={(e) => setToId(e.target.value)}
                  className="w-full bg-transparent text-sm text-white outline-none"
                >
                  {sortedCurrencies.map((c) => (
                    <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                      {lang === "bn" ? `${c.countryBn} (${c.code})` : `${c.countryEn} (${c.code})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-emerald-500/30 bg-slate-950 p-5">
            <div className="text-xs text-slate-400">
              {lang === "bn" ? "রূপান্তরিত ফলাফল" : "Converted Result"}
            </div>
            <div className="mt-1 text-3xl font-bold text-emerald-400">
              {converted.toLocaleString(undefined, { maximumFractionDigits: 4 })}{" "}
              <span className="text-lg text-slate-200">{toItem.code}</span>
            </div>
            <div className="mt-2 text-xs text-slate-400">
              1 {fromItem.code} ≈ {rate.toFixed(4)} {toItem.code}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}