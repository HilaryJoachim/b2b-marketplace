"use client";

import SectionHeadingDots from "@/components/home/SectionHeadingDots";

interface CategoryCardItem {
  label: string;
  image: string;
  fallbackBg: string;
}

const FEATURED_CATEGORIES: CategoryCardItem[] = [
  {
    label: "Construction Equipment",
    image: "/images/categories/construction.jpg",
    fallbackBg: "bg-[#c8ae90]",
  },
  {
    label: "Agricultural Machinery",
    image: "/images/categories/agriculture.jpg",
    fallbackBg: "bg-[#8886b2]",
  },
  {
    label: "Mining Equipment",
    image: "/images/categories/mining.jpg",
    fallbackBg: "bg-[#c2838c]",
  },
  {
    label: "Packaging Machinery",
    image: "/images/categories/packaging.jpg",
    fallbackBg: "bg-[#aeb3b8]",
  },
  {
    label: "Food Processing",
    image: "/images/categories/food.jpg",
    fallbackBg: "bg-[#1e2630]",
  },
  {
    label: "Manufacturing & Molding",
    image: "/images/categories/manufacturing.jpg",
    fallbackBg: "bg-[#1e6a56]",
  },
  {
    label: "Metalworking & Tools",
    image: "/images/categories/metalworking.jpg",
    fallbackBg: "bg-[#d4bc9c]",
  },
  {
    label: "Material Handling",
    image: "/images/categories/material-handling.jpg",
    fallbackBg: "bg-[#4c1d95]",
  },
  {
    label: "Power & Generators",
    image: "/images/categories/power.jpg",
    fallbackBg: "bg-[#4a7c3a]",
  },
  {
    label: "Industrial Parts",
    image: "/images/categories/industrial.jpg",
    fallbackBg: "bg-[#486f98]",
  },
];

interface FeaturedCategoryGridProps {
  activeCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export default function FeaturedCategoryGrid({
  activeCategory,
  onSelectCategory,
}: FeaturedCategoryGridProps) {
  const handleCardClick = (label: string) => {
    const nextCategory = activeCategory === label ? null : label;
    onSelectCategory(nextCategory);

    const productsEl = document.getElementById("products");
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className="max-w-7xl mx-auto px-4 pt-8 pb-2"
      aria-label="Featured Category Grid"
    >
      <div className="flex items-end justify-between mb-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold !text-gray-900 dark:!text-white">
            Featured Category Grid
          </h2>
          <SectionHeadingDots className="mt-2" />
        </div>
        {activeCategory && (
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="text-xs font-semibold text-[#F36A1B] hover:underline cursor-pointer"
          >
            Show All Categories
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
        {FEATURED_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              onClick={() => handleCardClick(cat.label)}
              className={`relative rounded-xl overflow-hidden aspect-[16/9] text-left group cursor-pointer shadow-xs hover:shadow-md transition-all duration-300 ${
                cat.fallbackBg
              } ${
                isActive
                  ? "ring-2 ring-[#F36A1B] ring-offset-2"
                  : "ring-1 ring-black/5"
              }`}
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              {/* Bottom-left gradient scrim so white text is always crisp */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(20deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.22) 48%, rgba(0,0,0,0) 75%)",
                }}
              />
              <span className="absolute bottom-2.5 left-3 right-2.5 z-10 text-white font-semibold text-xs sm:text-[13px] leading-tight drop-shadow-xs">
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
