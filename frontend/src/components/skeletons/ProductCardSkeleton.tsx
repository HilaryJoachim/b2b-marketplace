/**
 * Skeleton loader that mirrors the compact FeaturedProductCard layout.
 * Use inside a grid for realistic loading shimmer.
 */
export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200/80 shadow-xs animate-pulse flex flex-col h-full w-full overflow-hidden">
      {/* 16:10 Image placeholder */}
      <div className="w-full aspect-[16/10] bg-gray-200 shrink-0" />

      <div className="p-3 flex flex-col flex-1">
        {/* Title */}
        <div className="h-3.5 bg-gray-200 rounded-md w-4/5 mb-1.5" />
        <div className="h-3.5 bg-gray-200 rounded-md w-3/5 mb-2.5" />

        {/* Price */}
        <div className="h-4 bg-gray-200 rounded-md w-2/5 mb-2" />

        {/* 2 Key Spec Lines */}
        <div className="space-y-1 mb-2.5">
          <div className="h-2.5 bg-gray-200 rounded w-3/4" />
          <div className="h-2.5 bg-gray-200 rounded w-2/3" />
        </div>

        {/* Supplier & CTA Button */}
        <div className="mt-auto pt-2 border-t border-gray-100">
          <div className="h-3 bg-gray-200 rounded w-1/2 mb-1.5" />
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="h-3.5 bg-gray-200 rounded-full w-14" />
            <div className="h-3.5 bg-gray-200 rounded-full w-10" />
          </div>
          <div className="h-8 bg-gray-200 rounded-lg w-full" />
        </div>
      </div>
    </div>
  );
}

/** Renders a grid of skeleton cards matching the product grid layout */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
