interface ProductSpecificationsProps {
  specifications?: { key: string; value: string }[];
  category?: string;
  unit?: string;
  supplierName?: string;
}

export default function ProductSpecifications({
  specifications = [],
  category,
  unit,
  supplierName,
}: ProductSpecificationsProps) {
  // Combine custom specifications with essential parameters if not already present
  const displaySpecs: { key: string; value: string }[] = [];

  // Filter out any invalid or empty specs
  if (specifications && Array.isArray(specifications)) {
    specifications.forEach((s) => {
      if (s && s.key && s.value && s.key.trim() && s.value.trim()) {
        displaySpecs.push({ key: s.key.trim(), value: s.value.trim() });
      }
    });
  }

  // Include Category & Unit if not already specified
  if (category && !displaySpecs.some((s) => s.key.toLowerCase().includes("category"))) {
    displaySpecs.unshift({ key: "Category", value: category });
  }
  if (unit && !displaySpecs.some((s) => s.key.toLowerCase().includes("unit"))) {
    displaySpecs.push({ key: "Supply Unit", value: unit });
  }

  return (
    <section id="specifications" className="scroll-mt-[120px] pt-10 pb-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-7 bg-[#F36A1B] rounded-full" />
        <h2 className="text-xl font-bold text-gray-900">
          Specifications
        </h2>
      </div>

      {displaySpecs.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
          <p className="text-gray-700 font-medium text-sm">
            Technical specifications available upon request.
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Contact the supplier directly or submit a quote request to receive custom technical parameters.
          </p>
        </div>
      ) : (
        /* Clean two-column specifications table matching the user's reference */
        <div className="w-full max-w-4xl bg-white border-t border-b border-gray-200">
          <div className="divide-y divide-gray-100">
            {displaySpecs.map((spec, index) => (
              <div
                key={`${spec.key}-${index}`}
                className="py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 hover:bg-gray-50/60 transition-colors px-2 sm:px-3 rounded"
              >
                {/* Specification Name / Key (Left) */}
                <span className="text-[14px] sm:text-[15px] text-gray-700 font-normal w-full sm:w-60 md:w-72 shrink-0">
                  {spec.key}
                </span>

                {/* Specification Value (Right) */}
                <span className="text-[14px] sm:text-[15px] text-gray-900 font-medium flex-1 break-words">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
