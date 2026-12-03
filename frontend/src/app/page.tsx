"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import FeaturedProductCard from "@/components/FeaturedProductCard";
import HeroSection from "@/components/home/HeroSection";
import FeaturedCategoryGrid from "@/components/home/FeaturedCategoryGrid";
import FeaturesSection from "@/components/home/FeaturesSection";
import PromoBannersSection from "@/components/home/PromoBannersSection";
import SectionHeadingDots from "@/components/home/SectionHeadingDots";
import CtaSection from "@/components/home/CtaSection";
import { getProducts, Product } from "@/lib/data";
import { ProductGridSkeleton } from "@/components/skeletons/ProductCardSkeleton";
import EmptyCategory from "@/components/empty/EmptyCategory";
import EmptyProducts from "@/components/empty/EmptyProducts";

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSearch, setActiveSearch] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(8);
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Initialize data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const categoryFromUrl = searchParams.get("category");
      const activeCat = categoryFromUrl ? decodeURIComponent(categoryFromUrl) : null;
      
      const searchFromUrl = searchParams.get("q");
      const activeQuery = searchFromUrl ? decodeURIComponent(searchFromUrl) : null;
      
      setActiveCategory(activeCat);
      setActiveSearch(activeQuery);
      
      const fetchedProducts = await getProducts(activeCat, activeQuery);
      
      setProducts(fetchedProducts);
      setLoading(false);
    };
    
    fetchData();
  }, [searchParams]);

  const handleCategoryChange = (category: string | null) => {
    const params = new URLSearchParams(searchParams.toString());

    if (category) {
      params.set("category", encodeURIComponent(category));
    } else {
      params.delete("category");
    }

    setVisibleCount(8);
    router.push(`/?${params.toString()}`, { scroll: false });
  };

  const visibleProducts = products.slice(0, visibleCount);

  return (
    <div className="bg-white text-gray-900 dark:bg-gray-950 dark:text-white font-sans">
      <HeroSection />

      <FeaturedCategoryGrid
        activeCategory={activeCategory}
        onSelectCategory={handleCategoryChange}
      />

      {/* Full-Width Products Grid */}
      <div className="w-full max-w-7xl mx-auto px-4 mt-8">
        <main className="w-full">
          <section id="products" className="scroll-mt-24 pt-2 pb-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {activeSearch ? `Search Results for "${activeSearch}"` : (activeCategory ? `${activeCategory}` : "Featured Products")}
              </h2>
              <SectionHeadingDots className="mt-2" />
            </div>
            
            {loading ? (
              <ProductGridSkeleton count={8} />
            ) : products.length > 0 ? (
              <>
                <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {visibleProducts.map((product, index) => (
                    <div
                      key={product.slug + index}
                      className="animate-fadeInUp h-full flex flex-col"
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      <FeaturedProductCard
                        id={product.id}
                        supplierId={product.supplier_id}
                        image={product.image}
                        extraImages={product.extra_images}
                        title={product.title}
                        price={product.price}
                        slug={product.slug}
                        category={product.category}
                        unit={product.unit}
                        specifications={product.specifications}
                        supplier={product.supplier}
                        supplierLocation={product.supplier_details?.location}
                        supplierCreatedAt={product.supplier_details?.created_at}
                        supplierYearsInBusiness={product.supplier_details?.years_in_business}
                        isVerified={true}
                      />
                    </div>
                  ))}
                </div>

                {visibleCount < products.length && (
                  <div className="text-center mt-10">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + 8)}
                      className="px-8 py-3 bg-white dark:bg-gray-800 border-2 border-primary text-primary font-semibold rounded-lg shadow-sm hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
                    >
                      Load More Products
                    </button>
                  </div>
                )}
              </>
            ) : activeCategory ? (
              <EmptyCategory
                categoryName={activeCategory}
                onReset={() => handleCategoryChange(null)}
              />
            ) : (
              <EmptyProducts />
            )}
          </section>
        </main>
      </div>

      <PromoBannersSection />

      <CtaSection />

      <FeaturesSection />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#f36a1b] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}

