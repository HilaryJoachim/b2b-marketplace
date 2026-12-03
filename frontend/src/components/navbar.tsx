"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Globe, Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import UserDropdown from "@/components/auth/UserDropdown";
import BuyerNotificationBell from "@/components/buyer/BuyerNotificationBell";
import SearchBar from "@/components/search/SearchBar";
import CountrySelector from "@/components/navbar/CountrySelector";
import CategoryDropdown from "@/components/navbar/CategoryDropdown";
import { getAllCategoriesSync } from "@/lib/data";
import { usePathname, useRouter } from "next/navigation";

const Navbar = () => {
  const { user, isLoading, openAuthModal, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileCatOpen, setIsMobileCatOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const categories = getAllCategoriesSync();

  if (pathname?.startsWith("/supplier/dashboard") || pathname?.startsWith("/buyer/dashboard")) {
    return null;
  }

  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-sm">
      {/* Top Utility Bar */}
      <div className="hidden md:block bg-[#084C41] text-white border-b border-[#05342a]">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between text-[11px]">
          <div className="w-36 hidden lg:block" />

          <p className="font-bold text-white tracking-wide text-center">
            Trusted African &amp; Global B2B Industrial Marketplace
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1 text-white/90 font-medium">
              <Globe className="w-3.5 h-3.5 text-emerald-200" />
              <span>English</span>
            </span>
            <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
            <CountrySelector variant="currency" align="right" onDark />
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <nav className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          {/* Logo + Category Dropdown */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link href="/" className="flex items-center shrink-0" aria-label="Go to homepage">
              <img
                src="/logo.png"
                alt="KifaruTrade Logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
            </Link>

            <div className="hidden md:block">
              <CategoryDropdown />
            </div>
          </div>

          {/* Center Pill Search + Deliver To Box */}
          <div className="flex flex-1 items-center justify-center gap-2.5 mx-1 sm:mx-3 min-w-0">
            <SearchBar />

            <div className="hidden lg:block shrink-0">
              <CountrySelector variant="deliver" align="right" />
            </div>
          </div>

          {/* Right Actions (No wishlist, cart, or tracking order) */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link href="/sell-with-us">
              <button
                type="button"
                className="text-xs sm:text-sm font-semibold text-white bg-[#f36a1b] hover:bg-[#d95a12] px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
              >
                Sell with us
              </button>
            </Link>

            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
                <div className="w-16 h-4 rounded bg-gray-200 animate-pulse" />
              </div>
            ) : user ? (
              <div className="flex items-center gap-2">
                <BuyerNotificationBell variant="light" />
                <UserDropdown />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openAuthModal()}
                  className="text-sm font-medium text-[#002d1b] hover:text-[#f36a1b] px-2 py-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal()}
                  className="bg-[#f36a1b] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#d95a12] transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Bell & Menu Toggle */}
          <div className="md:hidden flex items-center gap-2 shrink-0">
            {user && <BuyerNotificationBell variant="light" />}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="cursor-pointer p-1"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} className="text-[#002d1b]" />
              ) : (
                <Menu size={24} className="text-[#002d1b]" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3 animate-[fadeIn_0.15s_ease-out]">
          {/* Country Selector — mobile */}
          <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2.5">
            <CountrySelector />
          </div>

          {/* Categories Drawer Accordion — mobile */}
          <div className="border border-gray-100 rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setIsMobileCatOpen((prev) => !prev)}
              className="w-full flex items-center justify-between bg-[#084C41] text-white px-3.5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Menu className="w-4 h-4" />
                Categories
              </span>
              <span className="text-xs text-gray-300">{isMobileCatOpen ? "▲" : "▼"}</span>
            </button>
            {isMobileCatOpen && (
              <div className="bg-white divide-y divide-gray-50 max-h-64 overflow-y-auto">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsMobileCatOpen(false);
                    router.push("/#products");
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-[#f36a1b] text-left cursor-pointer"
                >
                  <img src="/icons/all.png" alt="All Categories" className="w-4 h-4 object-contain" />
                  <span>All Categories</span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsMobileCatOpen(false);
                      router.push(`/?category=${encodeURIComponent(encodeURIComponent(cat.label))}#products`);
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-[#f36a1b] text-left cursor-pointer"
                  >
                    <img src={cat.icon} alt={cat.label} className="w-4 h-4 object-contain" />
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {!isLoading && !user && (
            <div className="flex flex-col gap-2 pt-2">
              <Link
                href="/sell-with-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-[#f36a1b] text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#d95a12] transition-colors cursor-pointer text-center block shadow-2xs"
              >
                Sell with us
              </Link>
              <button
                onClick={() => {
                  openAuthModal();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-[#002d1b] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#004026] transition-colors cursor-pointer text-center"
              >
                Login / Sign Up
              </button>
            </div>
          )}

          {!isLoading && user && (
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-3 px-2 py-2 bg-gray-50 rounded-xl">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#084C41] to-[#0a6b5a] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {user.name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/buyer/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-center"
                >
                  Buyer Dashboard
                </Link>
                <Link
                  href="/buyer/dashboard/quotes"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-center"
                >
                  My RFQs
                </Link>
                <Link
                  href="/buyer/dashboard/messages"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-center"
                >
                  Messages
                </Link>
                <Link
                  href="/buyer/dashboard/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-center"
                >
                  Buyer Profile
                </Link>
              </div>

              <Link
                href="/sell-with-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-[#f36a1b] text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#d95a12] transition-colors cursor-pointer text-center block shadow-2xs"
              >
                Sell with us
              </Link>

              <button
                onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                className="w-full text-sm font-medium text-red-600 py-2.5 border border-red-200 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
