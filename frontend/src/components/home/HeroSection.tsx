"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

interface HeroSlide {
  id: number;
  badge: string;
  titleTop: string;
  titleHighlight: string;
  titleBottom: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  bgColor: string;
  leftScrim: string;
  mobileScrim: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    badge: "New Arrival",
    titleTop: "FiberFormer™",
    titleHighlight: "Semi Automatic",
    titleBottom: "Production",
    subtitle:
      "High-efficiency 3-station pulp moulding systems engineered for cup carriers, biodegradable tableware, and industrial packaging.",
    ctaLabel: "Explore Machinery",
    ctaHref: "/?category=Packaging%20Machinery#products",
    image: "/images/hero-banner-emerald-1.jpg",
    imageAlt: "EcoSure 3-Station Hot Press Pulp Moulding Machine",
    bgColor: "#07342B",
    leftScrim:
      "linear-gradient(90deg, rgba(7,52,43,0.92) 0%, rgba(7,52,43,0.5) 32%, rgba(7,52,43,0) 50%)",
    mobileScrim:
      "linear-gradient(125deg, rgba(7,52,43,0.82) 0%, rgba(7,52,43,0.64) 55%, rgba(7,52,43,0.52) 100%)",
  },
  {
    id: 2,
    badge: "Automated Line",
    titleTop: "FiberFormer™",
    titleHighlight: "Fully Automatic",
    titleBottom: "Production",
    subtitle:
      "Precision PLC-controlled manufacturing lines built for continuous high output, consistent molding quality, and reliable factory performance.",
    ctaLabel: "View Automation",
    ctaHref: "/?category=Manufacturing%20%26%20Molding#products",
    image: "/images/hero-banner-slate-2.jpg",
    imageAlt: "FiberFormer Fully Automatic Industrial Moulding Production Line",
    bgColor: "#1F364D",
    leftScrim:
      "linear-gradient(90deg, rgba(31,54,77,0.92) 0%, rgba(31,54,77,0.5) 32%, rgba(31,54,77,0) 50%)",
    mobileScrim:
      "linear-gradient(125deg, rgba(31,54,77,0.82) 0%, rgba(31,54,77,0.64) 55%, rgba(31,54,77,0.52) 100%)",
  },
  {
    id: 3,
    badge: "Food Processing",
    titleTop: "Industrial",
    titleHighlight: "Food Processing",
    titleBottom: "Machinery",
    subtitle:
      "Heavy-duty stainless steel bowl cutters, mixers, and commercial processing equipment engineered for African food factories.",
    ctaLabel: "Browse Equipment",
    ctaHref: "/?category=Food%20Processing#products",
    image: "/images/hero-banner-charcoal-3.jpg",
    imageAlt: "Commercial Stainless Steel Industrial Bowl Cutter Machine",
    bgColor: "#595854",
    leftScrim:
      "linear-gradient(90deg, rgba(89,88,84,0.92) 0%, rgba(89,88,84,0.5) 32%, rgba(89,88,84,0) 50%)",
    mobileScrim:
      "linear-gradient(125deg, rgba(89,88,84,0.82) 0%, rgba(89,88,84,0.64) 55%, rgba(89,88,84,0.52) 100%)",
  },
];

const TRUST_HIGHLIGHTS = [
  {
    icon: Truck,
    title: "Africa Freight",
    subtitle: "Door-to-Port Delivery",
  },
  {
    icon: ShieldCheck,
    title: "Verified Sellers",
    subtitle: "100% Audited",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    subtitle: "Dedicated Trade Help",
  },
];

/** Architectural deep-emerald hero showcase featuring studio-isolated machinery per slide. */
export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Auto-advance slides every 5 seconds; resets when manually navigated
  useEffect(() => {
    const timer = setInterval(goToNext, 5000);
    return () => clearInterval(timer);
  }, [currentIndex, goToNext]);

  return (
    <section
      aria-label="Featured Machinery Showcase"
      className="w-full bg-white pt-3 sm:pt-4 pb-2"
    >
      <div className="w-full px-3 sm:px-4">
        <div
          className="relative rounded-2xl overflow-hidden shadow-lg border border-black/10 transition-colors duration-700"
          style={{ backgroundColor: HERO_SLIDES[currentIndex].bgColor }}
        >
          {/* Horizontal Slide Track */}
          <div
            className="flex transition-transform duration-700 ease-in-out will-change-transform"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {HERO_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className="w-full shrink-0 relative flex flex-col justify-center"
                style={{ backgroundColor: slide.bgColor }}
              >
                {/* Full-Bleed Machine Photo Behind Content (Mobile & Desktop) */}
                <div className="absolute inset-0 pointer-events-none select-none">
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    className="w-full h-full object-cover object-[74%_center] md:object-right"
                  />
                  {/* Mobile Translucent Overlay So Machine Shows Through Behind Text */}
                  <div
                    className="absolute inset-0 md:hidden"
                    style={{ background: slide.mobileScrim }}
                  />
                  {/* Desktop Left Scrim Matching Slide Background for Crisp Headline Contrast */}
                  <div
                    className="hidden md:block absolute inset-0"
                    style={{ background: slide.leftScrim }}
                  />
                </div>

                {/* Foreground Content */}
                <div className="relative z-10 px-5 sm:px-10 lg:px-14 xl:px-16 pt-6 pb-14 md:py-10 lg:py-12 md:min-h-[390px] lg:min-h-[430px] xl:min-h-[460px] flex flex-col justify-center">
                  <div className="max-w-md lg:max-w-lg">
                    {/* Status Pill */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 mb-3 md:mb-4">
                      <span className="w-2 h-2 rounded-full bg-[#F36A1B] animate-pulse" />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-white">
                        {slide.badge}
                      </span>
                    </div>

                    {/* 2-Tone Architectural Headline */}
                    <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.1] tracking-tight !text-white mb-3 md:mb-3.5">
                      <span className="block">{slide.titleTop}</span>
                      <span className="block text-[#FF7D33]">{slide.titleHighlight}</span>
                      <span className="block">{slide.titleBottom}</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xs sm:text-sm text-white/85 max-w-md leading-relaxed mb-5 md:mb-6">
                      {slide.subtitle}
                    </p>

                    {/* CTA Row */}
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-6 md:mb-7">
                      <Link
                        href={slide.ctaHref}
                        className="inline-flex items-center gap-2 bg-[#F36A1B] hover:bg-[#d95a12] text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl shadow-md shadow-black/25 active:scale-[0.99] transition-all duration-200"
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/#products"
                        className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-white/20 backdrop-blur-xs transition-all duration-200"
                      >
                        All Products
                      </Link>
                    </div>

                    {/* Trust Bar — clean readable layout without mobile truncation */}
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-5 pt-4 border-t border-white/15 max-w-md">
                      {TRUST_HIGHLIGHTS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div key={item.title} className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#FF7D33]">
                              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.9} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[11px] sm:text-xs font-bold text-white leading-tight">
                                {item.title}
                              </p>
                              <p className="text-[10px] text-white/75 leading-tight mt-0.5 hidden sm:block">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Left / Right Glass Navigation Arrows */}
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous featured machine"
            className="hidden sm:flex absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-[#F36A1B] text-white backdrop-blur-xs border border-white/15 items-center justify-center transition-all cursor-pointer shadow-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next featured machine"
            className="hidden sm:flex absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-[#F36A1B] text-white backdrop-blur-xs border border-white/15 items-center justify-center transition-all cursor-pointer shadow-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Bottom Glass Indicator Dots */}
          <div className="absolute bottom-3.5 md:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 bg-black/35 backdrop-blur-xs px-3 py-1.5 rounded-full border border-white/15">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.titleHighlight}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? "w-6 bg-[#F36A1B]"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
