
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-2xl mb-14 ${
        centered ? "mx-auto text-center" : ""
      }`}
    >
      <span className="text-[#C5A46D] uppercase tracking-[0.25em] text-xs font-semibold">
        {eyebrow}
      </span>

      <h2 className="text-3xl md:text-5xl font-semibold text-[#F5F3EE] mt-4 leading-tight">
        {title}
      </h2>

      {description && (
        <p className="text-white/55 mt-5 leading-8 text-base md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}