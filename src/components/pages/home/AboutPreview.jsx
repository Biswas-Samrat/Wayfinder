import Container from "../../common/Container";

export default function AboutPreview() {
  // Top features data with upscaled icons
  const features = [
    {
      icon: (
        <svg
          className="w-10 h-10 mx-auto stroke-[#B39359] fill-none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v18m9-9H3m12-6.364l-6 6m0-6l6 6M12 21a9 9 0 100-18 9 9 0 000 18z"
          />
        </svg>
      ),
      text: "30+ Years Experience",
    },
    {
      icon: (
        <svg
          className="w-10 h-10 mx-auto stroke-[#B39359] fill-none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904L9 21h6l-.813-5.096A7.5 7.5 0 0012 4.5c-2.776 0-5.19 1.504-6.424 3.736a7.5 7.5 0 004.237 7.668z"
          />
        </svg>
      ),
      text: "Marketing & Strategy",
    },
    {
      icon: (
        <svg
          className="w-10 h-10 mx-auto stroke-[#B39359] fill-none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
          />
        </svg>
      ),
      text: "Branding & Storytelling",
    },
    {
      icon: (
        <svg
          className="w-10 h-10 mx-auto stroke-[#B39359] fill-none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25M19.5 5.25l-15 0"
          />
        </svg>
      ),
      text: "Websites & Digital",
    },
    {
      icon: (
        <svg
          className="w-10 h-10 mx-auto stroke-[#B39359] fill-none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
          />
        </svg>
      ),
      text: "Business Support",
    },
    {
      icon: (
        <svg
          className="w-10 h-10 mx-auto stroke-[#B39359] fill-none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
          />
        </svg>
      ),
      text: "Publishing Background",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2] font-serif overflow-hidden relative">
      {/* Background soft texture line detail */}
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <Container className="relative z-10">
        {/* Top Feature Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center border-b border-[#EADFC9] pb-12 mb-16">
          {features.map((item, index) => (
            <div key={index} className="flex flex-col items-center space-y-3">
              <div className="p-1">{item.icon}</div>
              <p className="text-xs md:text-sm font-medium tracking-wide text-[#333333] max-w-[140px]">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Profile Image (Reduced size wrapper) */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="w-full max-w-sm">
              <img
                src="\All\jules.jpg"
                alt="Jules - Business Wayfinder"
                className="w-full h-auto object-cover filter contrast-[1.02]"
              />
            </div>
          </div>

          {/* Right Column: Bio & Text Content */}
          <div className="lg:col-span-8 space-y-6 text-[#2F2F2F]">
            <div className="flex items-center space-x-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B39359]">
                Meet Your Business Wayfinder
              </span>
              <span className="w-8 h-[1px] bg-[#B39359]"></span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#0F1E36] font-normal leading-tight">
              Helping businesses find direction, clarity and growth.
            </h2>

            <div className="space-y-4 font-sans text-base md:text-lg leading-relaxed text-[#4A4A4A]">
              <p>
                With over 30 years of experience in marketing, publishing,
                branding, business planning and customer communications, I help
                small businesses cut through the noise and focus on what really
                matters.
              </p>
              <p className="font-medium text-[#2F2F2F]">
                No confusing jargon. No cookie-cutter solutions.{" "}
                <br className="hidden sm:inline" />
                Just honest advice, practical strategies and support tailored to
                your business.
              </p>
            </div>

            <div className="pt-4">
              <button className="inline-flex items-center justify-center px-6 py-3 bg-[#0A192F] hover:bg-[#122542] text-white text-sm font-medium tracking-wider transition-colors duration-200 rounded-sm group">
                Learn More About Jules
                <svg
                  className="w-4 h-4 ml-2 transform transition-transform duration-200 group-hover:translate-x-1 stroke-white fill-none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
