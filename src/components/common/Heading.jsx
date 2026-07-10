function Heading({ title, subtitle, className = "" }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {subtitle ? (
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A35A]">
          {subtitle}
        </p>
      ) : null}
      <h1 className="text-4xl font-semibold tracking-tight text-[#0B1F33] sm:text-5xl lg:text-6xl">
        {title}
      </h1>
    </div>
  );
}

export default Heading;
