import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-4"
      aria-label="Seller Registration Promotion"
    >
      <div className="relative rounded-2xl overflow-hidden shadow-xl bg-[#3A1072] min-h-[290px] md:min-h-[320px] flex flex-col md:flex-row">
        {/* Left Side: Industrial Supplier Photo */}
        <div className="relative w-full md:w-[46%] h-56 md:h-auto shrink-0 overflow-hidden">
          <img
            src="/images/seller-banner-photo.jpg"
            alt="Industrial Seller & Manufacturer"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle vignette for smooth transition */}
          <div className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/30 to-transparent pointer-events-none" />
        </div>

        {/* Mobile White Divider Bar */}
        <div className="md:hidden h-1.5 w-full bg-white" />

        {/* Desktop Diagonal White Accent Edge */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-0 w-[62%] bg-white"
          style={{
            clipPath: "polygon(9% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        />

        {/* Right Content Panel (Royal Violet Studio Gradient) */}
        <div
          className="relative md:absolute md:inset-y-0 md:right-0 md:w-[62%] flex items-center md:[clip-path:polygon(calc(9%+5px)_0,100%_0,100%_100%,5px_100%)]"
          style={{
            background:
              "radial-gradient(circle at 48% 12%, #5A1AA1 0%, #4E1791 48%, #3A1072 100%)",
          }}
        >
          <div className="w-full px-6 py-8 sm:px-10 md:pl-20 md:pr-12 lg:pl-24 lg:pr-14">
            {/* Eyebrow with short accent bar */}
            <div className="mb-3">
              <span className="block w-8 h-[3px] bg-[#F36A1B] rounded-full mb-2.5" />
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-white/90">
                Are You a Seller?
              </p>
            </div>

            {/* Bold Headline */}
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold leading-[1.12] tracking-tight !text-white uppercase mb-3">
              List Your Products{" "}
              <span className="text-amber-300">30 Days Free</span>
            </h2>

            {/* Description */}
            <p className="text-xs sm:text-sm md:text-base text-white/90 max-w-lg leading-relaxed mb-6">
              Join with us and showcase your machinery and products for 30 days
              free — with no bank details or credit card required.
            </p>

            {/* Primary CTA Button */}
            <Link
              href="/sell-with-us"
              className="inline-flex items-center gap-2.5 bg-[#F36A1B] hover:bg-[#d95a12] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-md hover:shadow-lg active:scale-[0.99] transition-all duration-200"
            >
              <span>Join With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
