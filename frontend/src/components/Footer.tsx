"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function FacebookBrandBadge() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="18" cy="18" r="18" fill="#3B5998" />
      <circle cx="18" cy="18" r="9.5" fill="#FFFFFF" />
      <path
        d="M19.3 27.4V18.9H21.9L22.3 15.8H19.3V13.9C19.3 13 19.6 12.4 20.8 12.4H22.4V9.7C22.1 9.6 21.1 9.5 19.9 9.5C17.4 9.5 15.8 11 15.8 13.7V15.8H13.3V18.9H15.8V27.4H19.3Z"
        fill="#3B5998"
      />
    </svg>
  );
}

function InstagramBrandBadge() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="18" cy="18" r="18" fill="#E4405F" />
      <rect x="10.5" y="10.5" width="15" height="15" rx="4.2" stroke="#FFFFFF" strokeWidth="1.9" />
      <circle cx="18" cy="18" r="3.4" stroke="#FFFFFF" strokeWidth="1.9" />
      <circle cx="22.3" cy="13.7" r="1" fill="#FFFFFF" />
    </svg>
  );
}

function XBrandBadge() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="18" cy="18" r="17.2" fill="#000000" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
      <path
        d="M11.6 11.2H15.1L18.6 16.1L22.8 11.2H24.6L19.4 17.2L24.9 24.8H21.4L17.6 19.4L13 24.8H11.1L16.7 18.2L11.6 11.2ZM13.6 12.5L21.9 23.6H23L14.7 12.5H13.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function LinkedinBrandBadge() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="18" cy="18" r="18" fill="#0077B5" />
      <rect x="10.2" y="10.2" width="15.6" height="15.6" rx="2.6" fill="#FFFFFF" />
      <path d="M13.5 16.2H15.5V22.5H13.5V16.2ZM14.5 13C15.2 13 15.7 13.5 15.7 14.1C15.7 14.7 15.2 15.2 14.5 15.2C13.8 15.2 13.3 14.7 13.3 14.1C13.3 13.5 13.8 13 14.5 13Z" fill="#0077B5" />
      <path d="M17.2 16.2H19.1V17.1C19.4 16.5 20.2 16 21.2 16C23.1 16 23.6 17.2 23.6 18.9V22.5H21.6V19.3C21.6 18.5 21.4 17.8 20.5 17.8C19.6 17.8 19.2 18.4 19.2 19.3V22.5H17.2V16.2Z" fill="#0077B5" />
    </svg>
  );
}

function YoutubeBrandBadge() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="18" cy="18" r="18" fill="#CD201F" />
      <rect x="9.2" y="12.2" width="17.6" height="11.6" rx="3.4" fill="#FFFFFF" />
      <polygon points="16.1,15.1 21.5,18 16.1,20.9" fill="#CD201F" />
    </svg>
  );
}

const TOP_CATEGORIES = [
  "Construction Equipment",
  "Agricultural Machinery",
  "Mining Equipment",
  "Packaging Machinery",
  "Food Processing",
  "Power & Generators",
] as const;

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/supplier/dashboard") || pathname?.startsWith("/buyer/dashboard")) {
    return null;
  }

  return (
    <footer id="contact" className="bg-[#081427] text-gray-300 border-t border-white/10">
      <div className="w-full px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        {/* 5-Column Directory Grid with Subtle Vertical Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-0">
          {/* Column 1: Brand Info & Social Circles */}
          <div className="lg:col-span-3 lg:pr-7 lg:border-r lg:border-white/10">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3.5 group">
              <div className="w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
                <img
                  src="/logo.png"
                  alt="KifaruTrade Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block text-xl font-extrabold tracking-tight text-white leading-none">
                  Kifaru<span className="text-[#F36A1B]">Trade</span>
                </span>
                <span className="block text-[9px] font-semibold tracking-[0.22em] text-gray-400 uppercase mt-1">
                  B2B MARKETPLACE
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-5 max-w-xs">
              Connecting African businesses to verified global machinery manufacturers and trusted industrial suppliers.
            </p>

            <div className="flex items-center gap-2.5">
              <Link
                href="#"
                aria-label="Facebook"
                className="rounded-full hover:scale-110 transition-transform duration-200"
              >
                <FacebookBrandBadge />
              </Link>
              <Link
                href="#"
                aria-label="Instagram"
                className="rounded-full hover:scale-110 transition-transform duration-200"
              >
                <InstagramBrandBadge />
              </Link>
              <Link
                href="#"
                aria-label="X"
                className="rounded-full hover:scale-110 transition-transform duration-200"
              >
                <XBrandBadge />
              </Link>
              <Link
                href="#"
                aria-label="LinkedIn"
                className="rounded-full hover:scale-110 transition-transform duration-200"
              >
                <LinkedinBrandBadge />
              </Link>
              <Link
                href="#"
                aria-label="YouTube"
                className="rounded-full hover:scale-110 transition-transform duration-200"
              >
                <YoutubeBrandBadge />
              </Link>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:px-7 lg:border-r lg:border-white/10">
            <h3 className="text-xs font-bold tracking-wider uppercase !text-[#F5A623] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[13px] text-gray-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/sell-with-us" className="hover:text-white transition-colors">
                  Sell With Us
                </Link>
              </li>
              <li>
                <Link href="/supplier/login" className="hover:text-white transition-colors">
                  Supplier Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Top Categories */}
          <div className="lg:col-span-2 lg:px-7 lg:border-r lg:border-white/10">
            <h3 className="text-xs font-bold tracking-wider uppercase !text-[#F5A623] mb-4">
              Top Categories
            </h3>
            <ul className="space-y-2.5 text-[13px] text-gray-300">
              {TOP_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/?category=${encodeURIComponent(encodeURIComponent(category))}#products`}
                    className="hover:text-white transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Service */}
          <div className="lg:col-span-2 lg:px-7 lg:border-r lg:border-white/10">
            <h3 className="text-xs font-bold tracking-wider uppercase !text-[#F5A623] mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2.5 text-[13px] text-gray-300">
              <li>
                <Link href="/buyer/dashboard" className="hover:text-white transition-colors">
                  Buyer Dashboard
                </Link>
              </li>
              <li>
                <Link href="/buyer/dashboard/quotes" className="hover:text-white transition-colors">
                  Request Quotations
                </Link>
              </li>
              <li>
                <Link href="/buyer/dashboard/messages" className="hover:text-white transition-colors">
                  Message Suppliers
                </Link>
              </li>
              <li>
                <Link href="/buyer/dashboard/profile" className="hover:text-white transition-colors">
                  Buyer Profile
                </Link>
              </li>
              <li>
                <a href="mailto:info@kifarutrade.com" className="hover:text-white transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="lg:col-span-3 lg:pl-7">
            <h3 className="text-xs font-bold tracking-wider uppercase !text-[#F5A623] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-[13px] text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
                <span>Dar es Salaam, Tanzania</span>
              </li>
              <li>
                <a
                  href="tel:+255788681802"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F5A623] shrink-0" />
                  <span>+255 788 681 802</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@kifarutrade.com"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F5A623] shrink-0" />
                  <span>info@kifarutrade.com</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#F5A623] shrink-0" />
                <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright, App Store Column & Payment Badges Bar */}
        <div className="mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} KifaruTrade. All Rights Reserved.</p>

          {/* App Download Badges (Horizontal Row) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {/* Google Play Badge */}
            <Link
              href="#"
              aria-label="Get it on Google Play"
              className="w-[142px] bg-black hover:bg-neutral-900 border border-white/25 rounded-lg px-3 py-1.5 flex items-center gap-2.5 transition-colors shadow-xs"
            >
              <svg width="18" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden="true">
                <path d="M3.6 2.3C3.3 2.6 3.1 3.1 3.1 3.8V20.2C3.1 20.9 3.3 21.4 3.6 21.7L3.8 21.8L13 12.6V12.4V12.2L3.8 3L3.6 2.3Z" fill="#32BBFF" />
                <path d="M16.1 15.7L13 12.6V12.4V12.2L16.1 9.1L16.2 9.2L19.9 11.3C20.9 11.9 20.9 12.9 19.9 13.5L16.2 15.6L16.1 15.7Z" fill="#FFCE00" />
                <path d="M16.2 15.6L13 12.4L3.6 21.8C4 22.1 4.6 22.2 5.3 21.8L16.2 15.6Z" fill="#F14336" />
                <path d="M16.2 9.2L5.3 3C4.6 2.6 4 2.7 3.6 3L13 12.4L16.2 9.2Z" fill="#00F076" />
              </svg>
              <div className="leading-none text-left">
                <span className="block text-[8px] font-medium tracking-wider text-gray-200 uppercase">
                  GET IT ON
                </span>
                <span className="block text-[13px] font-semibold text-white tracking-tight mt-0.5">
                  Google Play
                </span>
              </div>
            </Link>

            {/* App Store Badge */}
            <Link
              href="#"
              aria-label="Download on the App Store"
              className="w-[142px] bg-black hover:bg-neutral-900 border border-white/25 rounded-lg px-3 py-1.5 flex items-center gap-2.5 transition-colors shadow-xs"
            >
              <svg width="18" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white shrink-0" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-.14 1.85-.02 2.97 1.08.08 2.18-.54 2.84-1.34z" />
              </svg>
              <div className="leading-none text-left">
                <span className="block text-[8px] font-medium tracking-tight text-gray-200">
                  Download on the
                </span>
                <span className="block text-[13px] font-semibold text-white tracking-tight mt-0.5">
                  App Store
                </span>
              </div>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {/* Visa Badge */}
            <span className="inline-flex items-center justify-center h-6 w-10 rounded bg-white text-[#1A1F71] font-black italic text-[11px] tracking-tight shadow-2xs">
              VISA
            </span>

            {/* Mastercard Badge */}
            <span className="inline-flex items-center justify-center h-6 w-10 rounded bg-white shadow-2xs" aria-label="Mastercard">
              <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B]/90 -ml-1.5 inline-block" />
            </span>

            {/* American Express Badge */}
            <span className="inline-flex items-center justify-center h-6 w-10 rounded bg-[#016FD0] text-white font-black text-[9px] tracking-tight shadow-2xs" aria-label="American Express">
              AMEX
            </span>

            {/* PayPal Badge */}
            <span className="inline-flex items-center justify-center h-6 w-10 rounded bg-white shadow-2xs" aria-label="PayPal">
              <svg width="14" height="16" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M19.8 5.2C19.2 2.4 16.8 1 13.1 1H6.4C5.7 1 5.1 1.5 5 2.2L2.1 20.6C2 21.1 2.4 21.6 3 21.6H7.2L8.3 14.6L8.2 15.1C8.3 14.4 8.9 13.9 9.6 13.9H12.5C17.2 13.9 20.8 11.9 21.8 6.9C21.9 6.3 20 5.9 19.8 5.2Z" fill="#003087" />
                <path d="M21.8 7.5C21.1 11.4 18.2 13.9 13.4 13.9H10.5C9.8 13.9 9.2 14.4 9.1 15.1L7.6 24.4C7.5 24.9 7.9 25.4 8.4 25.4H11.9C12.5 25.4 13 25 13.1 24.4L13.7 20.6C13.8 20 14.3 19.5 14.9 19.5H16.2C20.2 19.5 23.1 17.8 23.9 13.3C24.3 11.2 23.6 9.1 21.8 7.5Z" fill="#0079C1" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
