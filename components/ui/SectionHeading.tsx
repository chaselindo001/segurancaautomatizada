export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`mb-8 ${align === "center" ? "text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-brand">{eyebrow}</p>
      )}
      <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-slate-500 ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
