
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
      <span className=" uppercase tracking-[0.25em] text-xs font-semibold">
        {eyebrow}
      </span>

      <h2 className="text-3xl md:text-5xl font-semibold mt-4 leading-tight">
        {title}
      </h2>

      {description && (
        <p className=" mt-5 leading-8 text-base md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}