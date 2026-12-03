import { Search, ShieldCheck, Rocket, Target } from "lucide-react";
import SectionHeadingDots from "@/components/home/SectionHeadingDots";

const FEATURES = [
  {
    step: "01",
    title: "Navigate Easy",
    description:
      "Browse verified industrial machinery by category or search directly to find the exact equipment for your business.",
    icon: Search,
    color: "#f59e0b", // Warm Amber
  },
  {
    step: "02",
    title: "Verified Suppliers",
    description:
      "Connect directly with vetted manufacturers and trusted exporters backed by thorough company verification.",
    icon: ShieldCheck,
    color: "#5eead4", // Soft Mint Teal
    textColor: "#2dd4bf",
  },
  {
    step: "03",
    title: "Fast Response",
    description:
      "Request formal quotes and chat live with suppliers for rapid pricing, lead times, and technical specifications.",
    icon: Rocket,
    color: "#0e5a67", // Deep Forest Teal
  },
  {
    step: "04",
    title: "Global Reach",
    description:
      "Source industrial machinery from global manufacturers with reliable Africa-wide freight and trade support.",
    icon: Target,
    color: "#1d8cf8", // Vibrant Blue
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#f6f7f9]" id="features">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Heading + 4 Colored Dots */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight !text-gray-900">
            Why Choose Us?
          </h2>
          <SectionHeadingDots centered className="mt-3.5" />
        </div>

        {/* 4-Column Infographic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 py-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            const labelColor = feature.textColor || feature.color;

            return (
              <div key={feature.step} className="relative mx-2 group h-full">
                {/* Top & Bottom Rounded Colored Accent Backing */}
                <div
                  className="absolute inset-x-7 -top-2.5 -bottom-2.5 rounded-2xl transition-transform duration-300 group-hover:scale-[1.03]"
                  style={{ backgroundColor: feature.color }}
                />

                {/* Thin Outer Wireframe Box */}
                <div className="absolute -inset-x-3 top-6 bottom-6 border border-gray-300/90 pointer-events-none" />

                {/* Top-Left & Bottom-Right Colored Corner Brackets */}
                <div
                  className="absolute -left-3.5 top-3 w-8 h-16 border-l-2 border-t-2 pointer-events-none"
                  style={{ borderColor: feature.color }}
                />
                <div
                  className="absolute -right-3.5 bottom-3 w-8 h-16 border-r-2 border-b-2 pointer-events-none"
                  style={{ borderColor: feature.color }}
                />

                {/* Foreground Crisp White Card */}
                <div className="relative z-10 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] px-6 py-6 flex flex-col items-center text-center h-full transition-transform duration-300 group-hover:-translate-y-1">
                  {/* Thin-Line Icon */}
                  <div className="mb-4 text-gray-800">
                    <Icon className="w-10 h-10" strokeWidth={1.5} />
                  </div>

                  {/* Card Title */}
                  <h3 className="text-lg font-bold !text-gray-800 mb-2.5">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-gray-500 leading-relaxed mb-4 flex-1">
                    {feature.description}
                  </p>

                  {/* Step Number + Label */}
                  <div className="mt-auto">
                    <span
                      className="block text-2xl sm:text-[26px] font-extrabold leading-none tracking-tight"
                      style={{ color: labelColor }}
                    >
                      {feature.step}
                    </span>
                    <span className="block text-[9px] font-bold tracking-[0.22em] text-gray-400 uppercase mt-1">
                      STEP
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
