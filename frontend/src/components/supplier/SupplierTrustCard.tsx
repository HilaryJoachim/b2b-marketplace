import { getDefaultSupplier, resolveSupplierExperience } from "@/lib/data";
import VerifiedBadge from "@/components/supplier/VerifiedBadge";
import SupplierStats from "@/components/supplier/SupplierStats";
import { Mail } from "lucide-react";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413Z" />
    </svg>
  );
}

interface SupplierTrustCardProps {
  supplierDetails?: {
    id?: string;
    name: string;
    location: string;
    logo_url: string | null;
    created_at: string;
    phone?: string;
    email?: string;
    years_in_business?: number;
  };
  productTitle?: string;
}

export default function SupplierTrustCard({ supplierDetails, productTitle }: SupplierTrustCardProps) {
  const defaultSupplier = getDefaultSupplier();
  const experience = resolveSupplierExperience(
    supplierDetails?.years_in_business,
    supplierDetails?.created_at,
    defaultSupplier.yearsInBusiness
  );
  
  const supplier = {
    ...defaultSupplier,
    name: supplierDetails?.name || defaultSupplier.name,
    country: supplierDetails?.location || defaultSupplier.country,
    city: supplierDetails?.location ? '' : defaultSupplier.city,
    yearsInBusiness: experience.yearsInBusiness,
    establishedYear: experience.establishedYear,
    phone: supplierDetails?.phone || defaultSupplier.phone,
    email: supplierDetails?.email || defaultSupplier.email,
  };

  // WhatsApp link preparation
  const rawPhone = supplier.phone || "+254700000000";
  const cleanPhone = rawPhone.replace(/[^0-9]/g, "");
  const whatsappMsg = encodeURIComponent(
    `Hello ${supplier.name}, I am interested in ${productTitle ? `"${productTitle}"` : "your products"} on KifaruTrade. Could you please share more details?`
  );
  const whatsappUrl = cleanPhone 
    ? `https://wa.me/${cleanPhone}?text=${whatsappMsg}`
    : `https://wa.me/?text=${whatsappMsg}`;

  // Direct Email link preparation
  const targetEmail = supplier.email || "support@kifarutrade.com";
  const emailSubject = encodeURIComponent(
    `Inquiry regarding ${productTitle || supplier.name} - KifaruTrade`
  );
  const emailBody = encodeURIComponent(
    `Hello ${supplier.name},\n\nI found your company on KifaruTrade${productTitle ? ` while viewing "${productTitle}"` : ""}.\n\nI would like to inquire about availability, minimum order quantity, and pricing for delivery.\n\nThank you!`
  );
  const emailUrl = `mailto:${targetEmail}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
      {/* ── Header ── */}
      <div className="bg-white border-b border-gray-100 px-5 py-4">
        <div className="flex items-center gap-3.5">
          {/* Avatar */}
          <div className="w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center text-base font-bold text-gray-700 border border-gray-200 shrink-0 overflow-hidden">
            {supplierDetails?.logo_url ? (
              <img src={supplierDetails.logo_url} alt={supplier.name} className="w-full h-full object-cover" />
            ) : (
              supplier.name.substring(0, 2).toUpperCase()
            )}
          </div>
          {/* Name & Country */}
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold text-gray-900 truncate">
              {supplier.name}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {supplier.countryFlag} {supplier.city ? `${supplier.city}, ` : ''}{supplier.country}
            </p>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-5 py-4 space-y-4">
        {/* Badges */}
        <VerifiedBadge
          verified={supplier.verified}
          factoryVerified={supplier.factoryVerified}
          tradeAssurance={supplier.tradeAssurance}
          size="sm"
        />

        {/* Stats */}
        <SupplierStats supplier={supplier} variant="compact" />

        {/* Direct Contact Buttons (WhatsApp & Email) */}
        <div className="pt-1">
          <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium mb-2">
            Direct Contact
          </p>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold text-white bg-[#25D366] hover:bg-[#20ba59] transition-all shadow-sm hover:shadow active:scale-[0.98] text-center"
              title={`Chat on WhatsApp with ${supplier.name}`}
            >
              <WhatsAppIcon className="w-4 h-4 fill-white shrink-0" />
              <span>WhatsApp</span>
            </a>

            <a
              href={emailUrl}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-gray-300 transition-all shadow-sm hover:shadow active:scale-[0.98] text-center"
              title={`Send email to ${supplier.name}`}
            >
              <Mail className="w-4 h-4 text-gray-600 shrink-0" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Rating Stars */}
        <div className="flex items-center gap-2 pt-1">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                xmlns="http://www.w3.org/2000/svg"
                className={`w-3.5 h-3.5 ${
                  star <= Math.floor(supplier.rating)
                    ? "text-amber-400 fill-amber-400"
                    : star - 0.5 <= supplier.rating
                    ? "text-amber-400 fill-amber-200"
                    : "text-gray-300 fill-gray-200"
                }`}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                />
              </svg>
            ))}
          </div>
          <span className="text-xs font-bold text-gray-800">{supplier.rating}</span>
          <span className="text-[11px] text-gray-400">({supplier.reviewCount} reviews)</span>
        </div>
      </div>
    </div>
  );
}
