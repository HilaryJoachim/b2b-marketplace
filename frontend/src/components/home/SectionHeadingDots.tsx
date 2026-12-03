const HEADING_DOT_COLORS = ["#f59e0b", "#2dd4bf", "#0e5a67", "#1d8cf8"] as const;

interface SectionHeadingDotsProps {
  centered?: boolean;
  className?: string;
}

/** Decorative four-dot accent bar rendered beneath section headings. */
export default function SectionHeadingDots({
  centered = false,
  className = "mt-2",
}: SectionHeadingDotsProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 ${centered ? "justify-center" : ""} ${className}`}
    >
      {HEADING_DOT_COLORS.map((color) => (
        <span
          key={color}
          className="w-2 h-2 rounded-full inline-block"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}
