export default function AboutHero() {
  return (
    <section
      className="relative min-h-[320px] md:min-h-[400px] lg:min-h-[440px] w-full flex items-center bg-cover bg-center bg-no-repeat overflow-hidden px-6 sm:px-12 lg:px-24 pt-28 pb-10 sm:py-12 md:py-14"
      style={{ backgroundImage: "url('/All/abaoutHero.png')" }}
    >
      {/* Subtle overlay to guarantee text readability on smaller screens */}
      <div className="absolute inset-0 bg-black/15 md:bg-transparent pointer-events-none" />

      <div className="relative z-10 max-w-4xl text-white">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-4 md:mb-5">
          <span className="text-amber-500 text-lg font-bold"> </span>
          <span className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-amber-500/90">
            {" "}
          </span>
          <div className="h-[1px] w-8 bg-amber-500/40 hidden sm:block" />
        </div>

        {/* 3-Line Title */}
        <h1 className="text-3xl  sm:text-4xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight leading-[1.2] mb-6 max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl">
          Helping businesses
          <br />
          find direction,{" "}
          <span className="text-amber-500 font-serif italic font-normal">
            clarity
          </span>
          <br />
          and growth.
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg text-neutral-200/90 font-light leading-relaxed max-w-xl md:max-w-2xl">
          With over 30 years of experience in marketing, publishing, branding
          and business development, I help business owners make confident
          decisions and take the right steps toward long-term success.
        </p>
      </div>
    </section>
  );
}
