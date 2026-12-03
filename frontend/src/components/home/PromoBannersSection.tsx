import Link from "next/link";

export default function PromoBannersSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-4" aria-label="Featured Machinery Promotions">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Main Featured Banner */}
        <div className="lg:col-span-8 relative rounded-2xl overflow-hidden shadow-md min-h-[290px] sm:min-h-[340px] flex items-center bg-[#c8430b] group">
          <img
            src="/images/promo-banner-main.jpg"
            alt="Automated Vertical Packaging Machinery"
            className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-[1.02] transition-transform duration-700"
          />
          {/* Subtle left scrim for crisp text contrast */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(168,42,8,0.92) 0%, rgba(185,56,12,0.72) 40%, rgba(185,56,12,0) 68%)",
            }}
          />

          <div className="relative z-10 p-7 sm:p-10 md:p-12 max-w-md">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-amber-300 mb-2">
              New Arrivals
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-[1.15] !text-white mb-2.5">
              Automated
              <span className="block text-amber-300">Top Packaging Line</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mb-6">
              Limited Time: Factory Direct Deals!
            </p>
            <Link
              href="/?category=Packaging%20Machinery#products"
              className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-gray-900 font-bold text-xs uppercase tracking-wider px-7 py-3 rounded-full shadow-md hover:shadow-lg transition-all"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Right Stacked Promo Cards */}
        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
          {/* Top Right Card (Purple) */}
          <Link
            href="/?category=Food%20Processing#products"
            className="relative flex-1 min-h-[162px] rounded-2xl overflow-hidden shadow-md flex items-center bg-[#4c1d95] group"
          >
            <img
              src="/images/promo-banner-top.jpg"
              alt="Industrial Stainless Steel Mixer"
              className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-[1.04] transition-transform duration-700"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(64,20,130,0.95) 0%, rgba(76,29,149,0.72) 48%, rgba(76,29,149,0) 78%)",
              }}
            />
            <div className="relative z-10 p-6 max-w-[65%]">
              <p className="text-xs font-medium text-white/90 mb-0.5">
                Top Offer
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold leading-tight !text-white mb-2">
                <span className="text-amber-300">Industrial</span> Mixers
              </h3>
              <p className="text-[11px] sm:text-xs text-white/85">
                Factory Direct Export Deals
              </p>
            </div>
          </Link>

          {/* Bottom Right Card (Coral Red) */}
          <Link
            href="/?category=Mining%20Equipment#products"
            className="relative flex-1 min-h-[162px] rounded-2xl overflow-hidden shadow-md flex items-center bg-[#dc2626] group"
          >
            <img
              src="/images/promo-banner-bottom.jpg"
              alt="Heavy Duty Mining Conveyor System"
              className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-[1.04] transition-transform duration-700"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(214,36,36,0.95) 0%, rgba(220,38,38,0.72) 48%, rgba(220,38,38,0) 78%)",
              }}
            />
            <div className="relative z-10 p-6 max-w-[65%]">
              <p className="text-xs font-medium text-white/90 mb-0.5">
                Heavy Duty
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold leading-tight !text-white mb-2">
                <span className="text-amber-300">Mining</span> Conveyors
              </h3>
              <p className="text-[11px] sm:text-xs text-white/85">
                Best Choice For Your Site
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
