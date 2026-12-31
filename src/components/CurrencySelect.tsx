"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CurrencyItem } from "@/data/currencies";

type Props = {
  label: string;
  value: string; // CurrencyItem.id
  items: CurrencyItem[];
  lang: "bn" | "en";
  onChange: (id: string) => void;
};

function FlagIcon({ countryCode, alt }: { countryCode: string; alt: string }) {
  const code = countryCode.trim().toLowerCase();
  return (
    <img
      src={`https://flagcdn.com/w40/${code}.png`}
      srcSet={`https://flagcdn.com/w80/${code}.png 2x`}
      width={24}
      height={16}
      alt={alt}
      loading="lazy"
      className="h-4 w-6 shrink-0 rounded-[2px] object-cover ring-1 ring-slate-700"
    />
  );
}

export default function CurrencySelect({ label, value, items, lang, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => items.find((item) => item.id === value) ?? items[0],
    [items, value]
  );

  // ইংরেজি মোডে A-Z এবং বাংলা মোডে বাংলা বর্ণমালা অনুযায়ী সাজানো
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = !q
      ? [...items]
      : items.filter(
          (item) =>
            item.code.toLowerCase().includes(q) ||
            item.countryCode.toLowerCase().includes(q) ||
            item.nameEn.toLowerCase().includes(q) ||
            item.nameBn.toLowerCase().includes(q)
        );

    return list.sort((a, b) =>
      lang === "bn"
        ? a.nameBn.localeCompare(b.nameBn, "bn")
        : a.nameEn.localeCompare(b.nameEn, "en")
    );
  }, [items, query, lang]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-slate-300">{label}</label>

      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setQuery("");
        }}
        className="mt-2 flex w-full items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-3 text-left text-sm text-white outline-none transition hover:border-slate-500 focus:border-emerald-400"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <FlagIcon countryCode={selected.countryCode} alt={selected.nameEn} />
          <span className="truncate font-medium">
            {lang === "bn" ? selected.nameBn : selected.nameEn}{" "}
            <span className="font-mono text-xs text-emerald-400">({selected.code})</span>
          </span>
        </span>
        <span className="text-xs text-slate-400">▾</span>
      </button>

      {open && (
        <div className="absolute z-30 mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 p-2 shadow-2xl">
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "bn"
                ? `দেশ বা কোড খুঁজুন (${items.length} দেশ)...`
                : `Search country or code (${items.length})...`
            }
            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-400"
          />

          <div className="mt-2 max-h-64 space-y-1 overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-slate-500">
                {lang === "bn" ? "কিছু পাওয়া যায়নি" : "No country found"}
              </div>
            ) : (
              filtered.map((item) => {
                const active = item.id === value;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onChange(item.id);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition ${
                      active
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "text-slate-200 hover:bg-slate-900"
                    }`}
                  >
                    <FlagIcon countryCode={item.countryCode} alt={item.nameEn} />
                    <span className="min-w-0 flex-1 truncate">
                      {lang === "bn" ? item.nameBn : item.nameEn}
                    </span>
                    <span className="font-mono font-semibold text-slate-400">{item.code}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}