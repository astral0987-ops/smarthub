"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
  { id: "AF-AFN", countryEn: "Afghanistan", countryBn: "আফগানিস্তান", code: "AFN", flagCode: "af", rateToUSD: 70.5 },
  { id: "AL-ALL", countryEn: "Albania", countryBn: "আলবেনিয়া", code: "ALL", flagCode: "al", rateToUSD: 93.0 },
  { id: "DZ-DZD", countryEn: "Algeria", countryBn: "আলজেরিয়া", code: "DZD", flagCode: "dz", rateToUSD: 134.0 },
  { id: "AR-ARS", countryEn: "Argentina", countryBn: "আর্জেন্টিনা", code: "ARS", flagCode: "ar", rateToUSD: 1020 },
  { id: "AM-AMD", countryEn: "Armenia", countryBn: "আর্মেনিয়া", code: "AMD", flagCode: "am", rateToUSD: 390 },
  { id: "AU-AUD", countryEn: "Australia", countryBn: "অস্ট্রেলিয়া", code: "AUD", flagCode: "au", rateToUSD: 1.53 },
  { id: "AT-EUR", countryEn: "Austria", countryBn: "অস্ট্রিয়া", code: "EUR", flagCode: "at", rateToUSD: 0.92 },
  { id: "AZ-AZN", countryEn: "Azerbaijan", countryBn: "আজারবাইজান", code: "AZN", flagCode: "az", rateToUSD: 1.7 },
  { id: "BH-BHD", countryEn: "Bahrain", countryBn: "বাহরাইন", code: "BHD", flagCode: "bh", rateToUSD: 0.376 },
  { id: "BD-BDT", countryEn: "Bangladesh", countryBn: "বাংলাদেশ", code: "BDT", flagCode: "bd", rateToUSD: 119.5 },
  { id: "BE-EUR", countryEn: "Belgium", countryBn: "বেলজিয়াম", code: "EUR", flagCode: "be", rateToUSD: 0.92 },
  { id: "BR-BRL", countryEn: "Brazil", countryBn: "ব্রাজিল", code: "BRL", flagCode: "br", rateToUSD: 5.8 },
  { id: "BN-BND", countryEn: "Brunei", countryBn: "ব্রুনাই", code: "BND", flagCode: "bn", rateToUSD: 1.34 },
  { id: "BG-BGN", countryEn: "Bulgaria", countryBn: "বুলগেরিয়া", code: "BGN", flagCode: "bg", rateToUSD: 1.8 },
  { id: "KH-KHR", countryEn: "Cambodia", countryBn: "কম্বোডিয়া", code: "KHR", flagCode: "kh", rateToUSD: 4060 },
  { id: "CA-CAD", countryEn: "Canada", countryBn: "কানাডা", code: "CAD", flagCode: "ca", rateToUSD: 1.39 },
  { id: "CL-CLP", countryEn: "Chile", countryBn: "চিলি", code: "CLP", flagCode: "cl", rateToUSD: 970 },
  { id: "CN-CNY", countryEn: "China", countryBn: "চীন", code: "CNY", flagCode: "cn", rateToUSD: 7.24 },
  { id: "CO-COP", countryEn: "Colombia", countryBn: "কলম্বিয়া", code: "COP", flagCode: "co", rateToUSD: 4350 },
  { id: "HR-EUR", countryEn: "Croatia", countryBn: "ক্রোয়েশিয়া", code: "EUR", flagCode: "hr", rateToUSD: 0.92 },
  { id: "CY-EUR", countryEn: "Cyprus", countryBn: "সাইপ্রাস", code: "EUR", flagCode: "cy", rateToUSD: 0.92 },
  { id: "CZ-CZK", countryEn: "Czechia", countryBn: "চেক প্রজাতন্ত্র", code: "CZK", flagCode: "cz", rateToUSD: 23.5 },
  { id: "DK-DKK", countryEn: "Denmark", countryBn: "ডেনমার্ক", code: "DKK", flagCode: "dk", rateToUSD: 6.87 },
  { id: "EG-EGP", countryEn: "Egypt", countryBn: "মিশর", code: "EGP", flagCode: "eg", rateToUSD: 49.5 },
  { id: "EE-EUR", countryEn: "Estonia", countryBn: "এস্তোনিয়া", code: "EUR", flagCode: "ee", rateToUSD: 0.92 },
  { id: "FI-EUR", countryEn: "Finland", countryBn: "ফিনল্যান্ড", code: "EUR", flagCode: "fi", rateToUSD: 0.92 },
  { id: "FR-EUR", countryEn: "France", countryBn: "ফ্রান্স", code: "EUR", flagCode: "fr", rateToUSD: 0.92 },
  { id: "DE-EUR", countryEn: "Germany", countryBn: "জার্মানি", code: "EUR", flagCode: "de", rateToUSD: 0.92 },
  { id: "GR-EUR", countryEn: "Greece", countryBn: "গ্রিস", code: "EUR", flagCode: "gr", rateToUSD: 0.92 },
  { id: "HK-HKD", countryEn: "Hong Kong", countryBn: "হংকং", code: "HKD", flagCode: "hk", rateToUSD: 7.78 },
  { id: "HU-HUF", countryEn: "Hungary", countryBn: "হাঙ্গেরি", code: "HUF", flagCode: "hu", rateToUSD: 375 },
  { id: "IS-ISK", countryEn: "Iceland", countryBn: "আইসল্যান্ড", code: "ISK", flagCode: "is", rateToUSD: 138 },
  { id: "IN-INR", countryEn: "India", countryBn: "ভারত", code: "INR", flagCode: "in", rateToUSD: 84.5 },
  { id: "ID-IDR", countryEn: "Indonesia", countryBn: "ইন্দোনেশিয়া", code: "IDR", flagCode: "id", rateToUSD: 15850 },
  { id: "IR-IRR", countryEn: "Iran", countryBn: "ইরান", code: "IRR", flagCode: "ir", rateToUSD: 42000 },
  { id: "IQ-IQD", countryEn: "Iraq", countryBn: "ইরাক", code: "IQD", flagCode: "iq", rateToUSD: 1310 },
  { id: "IE-EUR", countryEn: "Ireland", countryBn: "আয়ারল্যান্ড", code: "EUR", flagCode: "ie", rateToUSD: 0.92 },
  { id: "IT-EUR", countryEn: "Italy", countryBn: "ইতালি", code: "EUR", flagCode: "it", rateToUSD: 0.92 },
  { id: "JP-JPY", countryEn: "Japan", countryBn: "জাপান", code: "JPY", flagCode: "jp", rateToUSD: 154.0 },
  { id: "JO-JOD", countryEn: "Jordan", countryBn: "জর্ডান", code: "JOD", flagCode: "jo", rateToUSD: 0.709 },
  { id: "KZ-KZT", countryEn: "Kazakhstan", countryBn: "কাজাখস্তান", code: "KZT", flagCode: "kz", rateToUSD: 495 },
  { id: "KE-KES", countryEn: "Kenya", countryBn: "কেনিয়া", code: "KES", flagCode: "ke", rateToUSD: 129 },
  { id: "KW-KWD", countryEn: "Kuwait", countryBn: "কুয়েত", code: "KWD", flagCode: "kw", rateToUSD: 0.31 },
  { id: "LV-EUR", countryEn: "Latvia", countryBn: "লাটভিয়া", code: "EUR", flagCode: "lv", rateToUSD: 0.92 },
  { id: "LB-LBP", countryEn: "Lebanon", countryBn: "লেবানন", code: "LBP", flagCode: "lb", rateToUSD: 89500 },
  { id: "LT-EUR", countryEn: "Lithuania", countryBn: "লিথুয়ানিয়া", code: "EUR", flagCode: "lt", rateToUSD: 0.92 },
  { id: "LU-EUR", countryEn: "Luxembourg", countryBn: "লুক্সেমবার্গ", code: "EUR", flagCode: "lu", rateToUSD: 0.92 },
  { id: "MY-MYR", countryEn: "Malaysia", countryBn: "মালয়েশিয়া", code: "MYR", flagCode: "my", rateToUSD: 4.47 },
  { id: "MV-MVR", countryEn: "Maldives", countryBn: "মালদ্বীপ", code: "MVR", flagCode: "mv", rateToUSD: 15.4 },
  { id: "MT-EUR", countryEn: "Malta", countryBn: "মাল্টা", code: "EUR", flagCode: "mt", rateToUSD: 0.92 },
  { id: "MX-MXN", countryEn: "Mexico", countryBn: "মেক্সিকো", code: "MXN", flagCode: "mx", rateToUSD: 20.2 },
  { id: "MA-MAD", countryEn: "Morocco", countryBn: "মরক্কো", code: "MAD", flagCode: "ma", rateToUSD: 9.95 },
  { id: "MM-MMK", countryEn: "Myanmar", countryBn: "মিয়ানমার", code: "MMK", flagCode: "mm", rateToUSD: 2100 },
  { id: "NP-NPR", countryEn: "Nepal", countryBn: "নেপাল", code: "NPR", flagCode: "np", rateToUSD: 135.2 },
  { id: "NL-EUR", countryEn: "Netherlands", countryBn: "নেদারল্যান্ডস", code: "EUR", flagCode: "nl", rateToUSD: 0.92 },
  { id: "NZ-NZD", countryEn: "New Zealand", countryBn: "নিউজিল্যান্ড", code: "NZD", flagCode: "nz", rateToUSD: 1.69 },
  { id: "NG-NGN", countryEn: "Nigeria", countryBn: "নাইজেরিয়া", code: "NGN", flagCode: "ng", rateToUSD: 1650 },
  { id: "NO-NOK", countryEn: "Norway", countryBn: "নরওয়ে", code: "NOK", flagCode: "no", rateToUSD: 11.0 },
  { id: "OM-OMR", countryEn: "Oman", countryBn: "ওমান", code: "OMR", flagCode: "om", rateToUSD: 0.385 },
  { id: "PK-PKR", countryEn: "Pakistan", countryBn: "পাকিস্তান", code: "PKR", flagCode: "pk", rateToUSD: 278.5 },
  { id: "PH-PHP", countryEn: "Philippines", countryBn: "ফিলিপাইন", code: "PHP", flagCode: "ph", rateToUSD: 58.6 },
  { id: "PL-PLN", countryEn: "Poland", countryBn: "পোল্যান্ড", code: "PLN", flagCode: "pl", rateToUSD: 4.05 },
  { id: "PT-EUR", countryEn: "Portugal", countryBn: "পর্তুগাল", code: "EUR", flagCode: "pt", rateToUSD: 0.92 },
  { id: "QA-QAR", countryEn: "Qatar", countryBn: "কাতার", code: "QAR", flagCode: "qa", rateToUSD: 3.64 },
  { id: "RO-RON", countryEn: "Romania", countryBn: "রোমানিয়া", code: "RON", flagCode: "ro", rateToUSD: 4.58 },
  { id: "RU-RUB", countryEn: "Russia", countryBn: "রাশিয়া", code: "RUB", flagCode: "ru", rateToUSD: 102.0 },
  { id: "SA-SAR", countryEn: "Saudi Arabia", countryBn: "সৌদি আরব", code: "SAR", flagCode: "sa", rateToUSD: 3.75 },
  { id: "SG-SGD", countryEn: "Singapore", countryBn: "সিঙ্গাপুর", code: "SGD", flagCode: "sg", rateToUSD: 1.34 },
  { id: "SK-EUR", countryEn: "Slovakia", countryBn: "স্লোভাকিয়া", code: "EUR", flagCode: "sk", rateToUSD: 0.92 },
  { id: "SI-EUR", countryEn: "Slovenia", countryBn: "স্লোভেনিয়া", code: "EUR", flagCode: "si", rateToUSD: 0.92 },
  { id: "ZA-ZAR", countryEn: "South Africa", countryBn: "দক্ষিণ আফ্রিকা", code: "ZAR", flagCode: "za", rateToUSD: 17.9 },
  { id: "KR-KRW", countryEn: "South Korea", countryBn: "দক্ষিণ কোরিয়া", code: "KRW", flagCode: "kr", rateToUSD: 1390 },
  { id: "ES-EUR", countryEn: "Spain", countryBn: "স্পেন", code: "EUR", flagCode: "es", rateToUSD: 0.92 },
  { id: "LK-LKR", countryEn: "Sri Lanka", countryBn: "শ্রীলঙ্কা", code: "LKR", flagCode: "lk", rateToUSD: 291.0 },
  { id: "SE-SEK", countryEn: "Sweden", countryBn: "সুইডেন", code: "SEK", flagCode: "se", rateToUSD: 10.9 },
  { id: "CH-CHF", countryEn: "Switzerland", countryBn: "সুইজারল্যান্ড", code: "CHF", flagCode: "ch", rateToUSD: 0.88 },
  { id: "TW-TWD", countryEn: "Taiwan", countryBn: "তাইওয়ান", code: "TWD", flagCode: "tw", rateToUSD: 32.3 },
  { id: "TH-THB", countryEn: "Thailand", countryBn: "থাইল্যান্ড", code: "THB", flagCode: "th", rateToUSD: 34.2 },
  { id: "TR-TRY", countryEn: "Turkey", countryBn: "তুরস্ক", code: "TRY", flagCode: "tr", rateToUSD: 34.5 },
  { id: "AE-AED", countryEn: "United Arab Emirates", countryBn: "সংযুক্ত আরব আমিরাত", code: "AED", flagCode: "ae", rateToUSD: 3.67 },
  { id: "GB-GBP", countryEn: "United Kingdom", countryBn: "যুক্তরাজ্য", code: "GBP", flagCode: "gb", rateToUSD: 0.79 },
  { id: "US-USD", countryEn: "United States", countryBn: "যুক্তরাষ্ট্র", code: "USD", flagCode: "us", rateToUSD: 1.0 },
  { id: "VN-VND", countryEn: "Vietnam", countryBn: "ভিয়েতনাম", code: "VND", flagCode: "vn", rateToUSD: 25400 },
];

type DropdownProps = {
  label: string;
  selected: CurrencyOption;
  options: CurrencyOption[];
  lang: "bn" | "en";
  onSelect: (id: string) => void;
};

function FlagDropdown({ label, selected, options, lang, onSelect }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? options.filter(
          (c) =>
            c.countryEn.toLowerCase().includes(q) ||
            c.countryBn.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q)
        )
      : [...options];

    // সবসময় ইংরেজি দেশের নাম অনুযায়ী A-Z সাজানো
    return list.sort((a, b) => a.countryEn.localeCompare(b.countryEn, "en"));
  }, [options, query]);

  return (
    <div ref={boxRef} className="relative">
      <label className="mb-1.5 block text-xs text-slate-400">{label}</label>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-left text-sm text-white hover:border-emerald-400"
      >
        <span className="flex items-center gap-2.5 truncate">
          <img
            src={`https://flagcdn.com/w40/${selected.flagCode}.png`}
            alt={selected.code}
            className="h-5 w-7 shrink-0 rounded-sm object-cover"
          />
          <span className="truncate">
            {lang === "bn"
              ? `${selected.countryBn} (${selected.code})`
              : `${selected.countryEn} (${selected.code})`}
          </span>
        </span>
        <span className="text-slate-400">▾</span>
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 p-2 shadow-2xl">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "bn" ? "দেশ বা কোড খুঁজুন..." : "Search country or code..."}
            className="mb-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white outline-none focus:border-emerald-400"
          />
          <div className="max-h-64 overflow-y-auto space-y-1">
            {filtered.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  onSelect(c.id);
                  setOpen(false);
                  setQuery("");
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition ${
                  c.id === selected.id
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "text-slate-200 hover:bg-slate-800"
                }`}
              >
                <img
                  src={`https://flagcdn.com/w40/${c.flagCode}.png`}
                  alt={c.code}
                  className="h-4 w-6 shrink-0 rounded-sm object-cover"
                />
                <span className="truncate">
                  {lang === "bn" ? `${c.countryBn} (${c.code})` : `${c.countryEn} (${c.code})`}
                </span>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="px-3 py-4 text-center text-xs text-slate-400">
                {lang === "bn" ? "কোনো দেশ পাওয়া যায়নি" : "No countries found"}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CurrencyConverterPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [amount, setAmount] = useState<string>("100");
  const [fromId, setFromId] = useState<string>("BD-BDT");
  const [toId, setToId] = useState<string>("US-USD");
  const [customRate, setCustomRate] = useState<string>("");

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
              ? "৮০+ দেশ, প্রতিটির পাশে পতাকা, A–Z সাজানো ও কাস্টম রেট।"
              : "80+ countries, flags on every item, A–Z sorting, and custom rates."}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
            <FlagDropdown
              label={lang === "bn" ? "থেকে (From)" : "From"}
              selected={fromItem}
              options={CURRENCIES}
              lang={lang}
              onSelect={setFromId}
            />

            <button
              type="button"
              onClick={handleSwap}
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-emerald-300 hover:border-emerald-400"
            >
              ⇄ Swap
            </button>

            <FlagDropdown
              label={lang === "bn" ? "এতে (To)" : "To"}
              selected={toItem}
              options={CURRENCIES}
              lang={lang}
              onSelect={setToId}
            />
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