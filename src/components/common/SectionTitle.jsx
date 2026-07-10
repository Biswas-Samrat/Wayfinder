function SectionTitle({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment} space-y-3`}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A35A]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-[#0B1F33] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-7 text-[#2F2F2F] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default SectionTitle;
