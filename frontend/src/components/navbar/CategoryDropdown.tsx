"use client";

import React, { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Menu, ChevronRight } from "lucide-react";
import { getAllCategoriesSync } from "@/lib/data";

function CategoryDropdownInner() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const categories = getAllCategoriesSync();
  const rawCat = searchParams.get("category");
  const activeCategory = rawCat ? decodeURIComponent(rawCat) : null;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (category: string | null) => {
    setIsOpen(false);
    if (category) {
      router.push(`/?category=${encodeURIComponent(encodeURIComponent(category))}#products`);
    } else {
      router.push("/#products");
    }
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Deep Forest Green Hamburger Category Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Browse categories"
        title="Categories"
        className="flex items-center justify-center bg-[#084C41] hover:bg-[#05342a] text-white w-8 h-8 rounded-lg transition-colors cursor-pointer shadow-xs shrink-0"
      >
        <Menu className="w-4 h-4" />
      </button>

      {/* Dropdown List */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-1.5 z-[60] animate-[fadeIn_0.15s_ease-out]">
          <button
            type="button"
            onClick={() => handleSelect(null)}
            className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors cursor-pointer ${
              activeCategory === null
                ? "bg-orange-50 text-[#f36a1b] font-semibold"
                : "text-gray-700 hover:bg-gray-50 font-medium"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/icons/all.png"
                alt="All Categories"
                className="w-5 h-5 object-contain shrink-0"
              />
              <span className="truncate">All Categories</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
          </button>

          <div className="my-1 border-t border-gray-100" />

          <div className="max-h-[65vh] overflow-y-auto">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.label;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => handleSelect(cat.label)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                    isActive
                      ? "bg-orange-50 text-[#f36a1b] font-semibold"
                      : "text-gray-700 hover:bg-gray-50 font-medium"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={cat.icon}
                      alt={cat.label}
                      className="w-5 h-5 object-contain shrink-0"
                    />
                    <span className="truncate">{cat.label}</span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#f36a1b]" : "text-gray-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CategoryDropdown() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center bg-[#084C41] text-white w-8 h-8 rounded-lg shrink-0">
          <Menu className="w-4 h-4" />
        </div>
      }
    >
      <CategoryDropdownInner />
    </Suspense>
  );
}
