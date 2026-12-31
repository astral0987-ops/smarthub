"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function DiscountCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [price, setPrice] = useState("2500");
  const [discountPercent, setDiscountPercent] = useState("20");
  const [taxPercent, setTaxPercent] = useState("0");

  const result = useMemo(() => {
    const p = parseFloat(price);
    const d = parseFloat(discountPercent);
    const tax = parseFloat(taxPercent);

    if (isNaN(p) || p < 0 || isNaN(d) || d < 0 || isNaN(tax) || tax < 0) {
      return null;
    }

    const saved = (p * d) / 100;
    const afterDiscount = Math.max(0, p - saved);
    const taxAmount = (afterDiscount * tax) / 100;
    const finalPrice = afterDiscount + taxAmount;

    return {
      saved: Math.round(saved * 100) / 100,
      afterDiscount: Math.round(afterDiscount * 100) / 100,
      taxAmount: Math.round(taxAmount * 100) / 100,
      finalPrice: Math.round(finalPrice * 100) / 100,
    };
  }, [price, discountPercent, taxPercent]);

  const fmt = (val: number) =>
    val.toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "ছাড় ক্যালকুলেটর (Discount Calculator)"
        : "Discount Calculator",
    subtitle:
      lang === "bn"
        ? "মূল দাম, ছাড়ের হার ও ট্যাক্স/ভ্যাট দিয়ে চূড়ান্ত মূল্য ও সাশ্রয় হিসাব করুন।"
        : "Calculate savings, discounted price, tax, and final payable amount.",
    price: lang === "bn" ? "মূল দাম" : "Original Price",
    discount: lang === "bn" ? "ছাড় (%)" : "Discount (%)",
    tax: lang === "bn" ? "ভ্যাট / ট্যাক্স (%)" : "Tax / VAT (%)",
    finalPrice: lang === "bn" ? "চূড়ান্ত দাম" : "Final Price",
    saved: lang === "bn" ? "মোট সাশ্রয়" : "You Save",
    afterDiscount: lang === "bn" ? "ছাড়ের পর দাম" : "Price After Discount",
    taxAmount: lang === "bn" ? "ট্যাক্স / ভ্যাট" : "Tax Amount",
    currency: lang === "bn" ? "৳" : "",
    reset: lang === "bn" ? "ডিফল্টে ফেরান" : "Reset",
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

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.price}</label>
            <input
              type="number"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.discount}</label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["10", "20", "30", "50"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setDiscountPercent(preset)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                    discountPercent === preset
                      ? "bg-emerald-500 text-slate-950"
                      : "border border-slate-700 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.tax}</label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={taxPercent}
              onChange={(e) => setTaxPercent(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
        </div>

        {result && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-xs font-medium text-emerald-300">{t.finalPrice}</div>
              <div className="mt-2 text-2xl font-extrabold text-white">
                {t.currency}
                {fmt(result.finalPrice)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.saved}</div>
              <div className="mt-2 text-2xl font-bold text-emerald-400">
                {t.currency}
                {fmt(result.saved)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.afterDiscount}</div>
              <div className="mt-2 text-2xl font-bold text-white">
                {t.currency}
                {fmt(result.afterDiscount)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.taxAmount}</div>
              <div className="mt-2 text-2xl font-bold text-amber-300">
                {t.currency}
                {fmt(result.taxAmount)}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setPrice("2500");
              setDiscountPercent("20");
              setTaxPercent("0");
            }}
            className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900"
          >
            {t.reset}
          </button>
        </div>
      </main>
    </div>
  );
}