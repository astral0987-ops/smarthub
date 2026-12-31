"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split("")
      .map((ch) => ch + ch)
      .join("");
    return `#${expanded.toLowerCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }
  return null;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));

  return {
    h,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export default function ColorConverterPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [hexInput, setHexInput] = useState("#10b981");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const validHex = useMemo(() => normalizeHex(hexInput) ?? "#10b981", [hexInput]);
  const rgb = useMemo(() => hexToRgb(validHex), [validHex]);
  const hsl = useMemo(() => rgbToHsl(rgb.r, rgb.g, rgb.b), [rgb]);

  const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslStr = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

  const copyValue = async (key: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const randomColor = () => {
    const rand = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0");
    setHexInput(`#${rand}`);
  };

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "কালার পিকার ও কনভার্টার (Color Converter)"
        : "Color Picker & Converter",
    subtitle:
      lang === "bn"
        ? "HEX, RGB ও HSL কালার কোড সহজে দেখুন, বাছাই করুন এবং কপি করুন।"
        : "Pick colors and convert between HEX, RGB, and HSL formats instantly.",
    pickerLabel: lang === "bn" ? "রং বাছাই করুন" : "Pick a Color",
    hexLabel: lang === "bn" ? "HEX কোড লিখুন" : "Enter HEX Code",
    random: lang === "bn" ? "র‍্যান্ডম রঙ" : "Random Color",
    copy: lang === "bn" ? "কপি" : "Copy",
    copied: lang === "bn" ? "কপি হয়েছে" : "Copied",
    preview: lang === "bn" ? "প্রিভিউ" : "Live Preview",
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

        <div className="mt-6 grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300">{t.pickerLabel}</label>
              <input
                type="color"
                value={validHex}
                onChange={(e) => setHexInput(e.target.value)}
                className="mt-2 h-14 w-full cursor-pointer rounded-xl border border-slate-700 bg-slate-950 p-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300">{t.hexLabel}</label>
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={hexInput}
                  onChange={(e) => setHexInput(e.target.value)}
                  placeholder="#10b981"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none focus:border-emerald-400"
                />
                <button
                  type="button"
                  onClick={randomColor}
                  className="shrink-0 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
                >
                  {t.random}
                </button>
              </div>
            </div>
          </div>

          <div
            className="flex min-h-[180px] flex-col items-center justify-center rounded-2xl border border-slate-700 p-6 text-center"
            style={{ backgroundColor: validHex }}
          >
            <span className="rounded-full bg-slate-950/70 px-3 py-1 text-xs font-medium text-white">
              {t.preview}
            </span>
            <span className="mt-3 rounded-lg bg-slate-950/75 px-4 py-1.5 font-mono text-lg font-bold text-white">
              {validHex.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { key: "hex", label: "HEX", value: validHex.toUpperCase() },
            { key: "rgb", label: "RGB", value: rgbStr },
            { key: "hsl", label: "HSL", value: hslStr },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
            >
              <div>
                <div className="text-xs font-medium text-slate-400">{item.label}</div>
                <div className="mt-1 font-mono text-sm font-semibold text-white">{item.value}</div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(item.key, item.value)}
                className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                {copiedKey === item.key ? t.copied : t.copy}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}