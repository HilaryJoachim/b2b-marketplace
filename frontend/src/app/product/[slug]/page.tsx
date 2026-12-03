import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, getRecommendedProducts } from "@/lib/data";
import ProductActionButtons from "@/components/ProductActionButtons";
import FeaturedProductCard from "@/components/FeaturedProductCard";
import ProductTabs from "@/components/product/ProductTabs";
import ProductSpecifications from "@/components/product/ProductSpecifications";
import SupplierProfile from "@/components/product/SupplierProfile";
import SupplierTrustCard from "@/components/supplier/SupplierTrustCard";
import PriceDisplay from "@/components/PriceDisplay";
import ProductImageGallery from "@/components/product/ProductImageGallery";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  
  if (!product) return notFound();

  const recommended = await getRecommendedProducts(product.slug, 4);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 py-6 sm:py-12">
      {/* ─── Product Hero ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Image Section */}
        <div className="lg:col-span-5">
          <ProductImageGallery 
            images={[product.image, ...(product.extra_images || [])].filter(Boolean) as string[]} 
            title={product.title} 
            youtubeUrl={product.youtube_url}
            pdfUrl={product.pdf_url}
          />
        </div>

        {/* Product Info Section */}
        <div className="lg:col-span-4 flex flex-col">
          <p className="text-gray-500 font-medium mb-2 uppercase tracking-wide text-sm">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">{product.title}</h1>
          <PriceDisplay priceUsd={product.price} className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 block" />

          {/* Product Description */}
          <div className="prose prose-gray dark:prose-invert my-2">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base whitespace-pre-line">
              {product.description || `High-quality ${product.title} supplied by ${product.supplier}. Built to withstand tough industrial conditions while maintaining optimal performance. Contact seller for technical details, customization, and pricing.`}
            </p>
          </div>

          <div className="mt-auto pt-6">
            <ProductActionButtons 
              productTitle={product.title} 
              productId={product.id} 
              supplierId={product.supplier_id} 
            />
          </div>
        </div>
        {/* Supplier Trust Card */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-24">
            <SupplierTrustCard 
              supplierDetails={product.supplier_details} 
              productTitle={product.title}
            />
          </div>
        </div>
      </div>

      {/* ─── Product Information Tabs & Sections ─── */}
      <div className="mt-16">
        <ProductTabs />

        <div className="divide-y divide-gray-100">
          <ProductSpecifications 
            specifications={product.specifications} 
            category={product.category}
            unit={product.unit}
            supplierName={product.supplier}
          />
          <SupplierProfile 
            supplierDetails={product.supplier_details} 
            productId={product.id}
            productTitle={product.title}
            supplierId={product.supplier_id}
          />
        </div>
      </div>

      {/* ─── Recommendations ─── */}
      <div className="mt-24 border-t border-gray-200 dark:border-gray-800 pt-16">
        <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Other recommendations for your business</h2>
        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {recommended.map((prod) => (
            <div key={prod.slug} className="h-full flex flex-col">
              <FeaturedProductCard
                id={prod.id}
                supplierId={prod.supplier_id}
                image={prod.image}
                extraImages={prod.extra_images}
                title={prod.title}
                price={prod.price}
                slug={prod.slug}
                category={prod.category}
                unit={prod.unit}
                specifications={prod.specifications}
                supplier={prod.supplier}
                supplierLocation={prod.supplier_details?.location}
                supplierCreatedAt={prod.supplier_details?.created_at}
                supplierYearsInBusiness={prod.supplier_details?.years_in_business}
                isVerified={true}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
