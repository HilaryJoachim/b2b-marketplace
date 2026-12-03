"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";
import PriceDisplay from "@/components/PriceDisplay";
import { useAuth } from "@/context/AuthContext";
import { parseUsdPrice } from "@/lib/formatPrice";

interface ProductSpec {
  key: string;
  value: string;
}

interface Props {
  id?: string;
  supplierId?: string;
  image: string;
  extraImages?: string[];
  title: string;
  price: string;
  slug: string;
  category?: string;
  unit?: string;
  specifications?: ProductSpec[];
  supplier?: string;
  supplierLocation?: string;
  supplierCreatedAt?: string;
  supplierYearsInBusiness?: number;
  isVerified?: boolean;
}

/** B2B product card combining visual clarity, key technical specs, supplier trust badges, and product navigation CTA. */
const FeaturedProductCard: React.FC<Props> = ({
  image,
  extraImages = [],
  title,
  price,
  slug,
  category,
  unit,
  specifications = [],
  supplier,
  supplierLocation,
  supplierCreatedAt,
  supplierYearsInBusiness,
  isVerified = true,
}) => {
  const { user, openAuthModal } = useAuth();
  const router = useRouter();

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const images = useMemo(() => {
    const list = [image, ...extraImages].filter((src): src is string => Boolean(src && src.trim()));
    return Array.from(new Set(list));
  }, [image, extraImages]);

  const currentImage = images[activeImageIdx] || image || "/products/product1.jpg";

  const handleOpenProduct = () => {
    const productUrl = `/product/${slug}`;
    if (!user) {
      openAuthModal(productUrl);
    } else {
      router.push(productUrl);
    }
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev + 1) % images.length);
  };

  const companyName = supplier || "Verified Supplier";
  const hasNumericPrice = parseUsdPrice(price) > 0 && price.toLowerCase() !== "contact for price";

  // Extract up to 2 meaningful technical specifications; fallback to category if none exist
  const keySpecs = useMemo(() => {
    const valid = (specifications || []).filter(
      (s) => s && s.key?.trim() && s.value?.trim()
    );
    if (valid.length > 0) return valid.slice(0, 2);
    if (category) return [{ key: "Category", value: category }];
    return [];
  }, [specifications, category]);

  const yearsActive = useMemo(() => {
    if (
      typeof supplierYearsInBusiness === "number" &&
      Number.isFinite(supplierYearsInBusiness) &&
      supplierYearsInBusiness > 0
    ) {
      return Math.floor(supplierYearsInBusiness);
    }
    if (!supplierCreatedAt) return null;
    const createdYear = new Date(supplierCreatedAt).getFullYear();
    if (isNaN(createdYear)) return null;
    return Math.max(1, new Date().getFullYear() - createdYear);
  }, [supplierYearsInBusiness, supplierCreatedAt]);

  const cleanLocation =
    supplierLocation && supplierLocation !== "Unknown" ? supplierLocation : null;

  return (
      <article className="flex flex-col h-full w-full bg-white rounded-xl border border-gray-200/80 shadow-xs hover:shadow-md hover:border-gray-300/90 transition-all duration-300 overflow-hidden group">
        {/* Product Image Container */}
        <div className="relative w-full aspect-[16/10] bg-gray-100 overflow-hidden shrink-0">
          <button
            type="button"
            onClick={handleOpenProduct}
            aria-label={`View details for ${title}`}
            className="absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F36A1B]"
          >
            <Image
              src={currentImage}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </button>

          {/* Optional Image Carousel Controls (shown only if multiple photos exist) */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous product photo"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next product photo"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="pointer-events-none absolute bottom-2 inset-x-0 flex items-center justify-center gap-1 z-10">
                {images.slice(0, 5).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeImageIdx
                        ? "w-3.5 bg-white"
                        : "w-1.5 bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Card Body */}
        <div className="p-3 flex flex-col flex-1">
          {/* Product Title */}
          <button
            type="button"
            onClick={handleOpenProduct}
            className="text-left cursor-pointer"
          >
            <h3 className="text-sm font-bold !text-[#0F172A] group-hover:!text-[#F36A1B] transition-colors line-clamp-2 leading-snug min-h-[2.35rem]">
              {title}
            </h3>
          </button>

          {/* Price + Supply Unit Row */}
          <div className="mt-1.5 flex items-baseline flex-wrap gap-x-1">
            {hasNumericPrice ? (
              <>
                <PriceDisplay
                  priceUsd={price}
                  className="text-base font-extrabold text-gray-900 tracking-tight"
                />
                {unit && (
                  <span className="text-[11px] font-medium text-gray-500">
                    / {unit}
                  </span>
                )}
              </>
            ) : (
              <span className="text-sm font-bold text-[#F36A1B]">
                Contact for Price
              </span>
            )}
          </div>

          {/* Key Technical Specifications Snippet (up to 2 lines) */}
          {keySpecs.length > 0 && (
            <dl className="mt-1.5 space-y-0.5 text-[11px] text-gray-600">
              {keySpecs.map((spec, idx) => (
                <div
                  key={`${spec.key}-${idx}`}
                  className="flex items-baseline gap-1 truncate"
                >
                  <dt className="text-gray-400 shrink-0">{spec.key}:</dt>
                  <dd className="font-medium text-gray-700 truncate">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Supplier Identity, Trust Badges & Bottom CTA */}
          <div className="mt-auto pt-2.5">
            <div className="border-t border-gray-100 pt-2">
              {/* Supplier Name */}
              <button
                type="button"
                onClick={handleOpenProduct}
                title={companyName}
                className="text-xs font-bold text-[#1e3a5f] hover:text-[#F36A1B] hover:underline truncate block max-w-full text-left transition-colors cursor-pointer"
              >
                {companyName}
              </button>

              {/* Trust & Provenance Row */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-[10px]">
                {isVerified && (
                  <span
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-full border border-blue-200/80"
                    title="Verified B2B Supplier"
                  >
                    <CheckCircle2 className="w-2.5 h-2.5 text-blue-600 shrink-0" />
                    <span>Verified</span>
                  </span>
                )}

                {yearsActive !== null && (
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-200/70">
                    <ShieldCheck className="w-2.5 h-2.5 text-amber-600 shrink-0" />
                    <span>
                      {yearsActive} {yearsActive === 1 ? "yr" : "yrs"}
                    </span>
                  </span>
                )}

                {cleanLocation && (
                  <span
                    className="inline-flex items-center gap-0.5 text-gray-500 truncate max-w-[110px]"
                    title={cleanLocation}
                  >
                    <MapPin className="w-2.5 h-2.5 text-gray-400 shrink-0" />
                    <span className="truncate">{cleanLocation}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Full-Width Primary CTA Button */}
            <button
              type="button"
              onClick={handleOpenProduct}
              className="mt-2.5 w-full py-2 px-3 rounded-lg bg-[#F36A1B] hover:bg-[#d95a12] active:scale-[0.99] text-white text-xs font-bold tracking-wide transition-all duration-200 shadow-xs cursor-pointer text-center"
            >
              View Product
            </button>
          </div>
        </div>
      </article>
  );
};

export default FeaturedProductCard;
