"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { useCountry, COUNTRIES } from "@/context/CountryContext";

interface CountrySelectorProps {
  variant?: "deliver" | "currency";
  align?: "left" | "right";
  onDark?: boolean;
}

export default function CountrySelector({
  variant = "deliver",
  align = "left",
  onDark = false,
}: CountrySelectorProps) {
  const { country: selected, setCountry } = useCountry();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // ── Click-outside ──
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Auto-focus search when dropdown opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Filter countries by search query
  const filteredCountries = useMemo(() => {
    if (!search.trim()) return COUNTRIES;
    const q = search.toLowerCase();
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.currency.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [search]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (isOpen) setSearch("");
  };

  const handleSelect = (country: typeof COUNTRIES[0]) => {
    setCountry(country);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger Button */}
      {variant === "currency" ? (
        <button
          type="button"
          onClick={handleToggle}
          className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
            onDark
              ? "text-white hover:bg-white/10"
              : "text-gray-700 hover:bg-gray-200/70"
          }`}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label="Select currency and country"
        >
          <span className="text-sm leading-none">{selected.flag}</span>
          <span className={`font-semibold ${onDark ? "text-white" : "text-gray-800"}`}>
            {selected.currency}
          </span>
          <ChevronDown
            className={`w-3 h-3 transition-transform duration-200 ${
              onDark ? "text-emerald-100" : "text-gray-500"
            } ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      ) : (
        <button
          type="button"
          onClick={handleToggle}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100/85 hover:bg-gray-200/70 border border-gray-200/60 transition-colors cursor-pointer"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label="Select delivery country"
        >
          <MapPin className="w-4 h-4 text-[#084C41] shrink-0" strokeWidth={1.9} />
          <div className="text-left leading-tight">
            <span className="block text-[10px] text-gray-500 font-normal">
              Deliver to
            </span>
            <span className="block text-xs font-bold text-gray-900 whitespace-nowrap">
              {selected.flag} {selected.name}
            </span>
          </div>
          <ChevronDown
            className={`w-3.5 h-3.5 text-gray-500 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      )}

      {/* Dropdown */}
      {isOpen && (
        <div
          className={`absolute top-full mt-1.5 w-64 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-[60] animate-[fadeIn_0.12s_ease-out] ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {/* Search Input */}
          <div className="px-3 pt-3 pb-2">
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#F36A1B]/40 focus:border-[#F36A1B]/50 transition-all"
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setIsOpen(false);
                    setSearch("");
                  }
                }}
              />
            </div>
          </div>

          {/* Country List */}
          <ul role="listbox" className="max-h-[240px] overflow-y-auto pb-1.5">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((c) => {
                const isSelected = c.code === selected.code;
                return (
                  <li
                    key={c.code}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(c)}
                    className={`flex items-center gap-2.5 px-3 py-2 mx-1.5 rounded-lg cursor-pointer transition-colors text-sm ${
                      isSelected
                        ? "bg-[#F36A1B]/5 text-[#F36A1B] font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-base leading-none shrink-0">{c.flag}</span>
                    <span className="flex-1 truncate">{c.name}</span>
                    <span
                      className={`text-[10px] font-mono ${
                        isSelected ? "text-[#F36A1B]/70" : "text-gray-400"
                      }`}
                    >
                      {c.currency}
                    </span>
                    {isSelected && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-3.5 h-3.5 text-[#F36A1B] shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    )}
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-4 text-center text-xs text-gray-400">
                No countries found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
