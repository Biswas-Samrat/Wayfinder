import React from "react";
import PageHeader from "../../common/PageHeader";

export default function ServicesHero() {
  return (
    <div className="w-full bg-white font-sans text-[#1a1a1a]">
      {/* SECTION 1: HERO / MANAGING BUSINESS (Image 1) */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
        {/* Left Side: Blue Content Block */}
        <div className="bg-[#1e3a8a] text-white flex flex-col justify-center px-8 pt-28 pb-16 md:px-16 lg:px-24 md:py-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Helping you <br /> manage business
          </h1>
          <p className="text-blue-100 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit, sed do
            eiusmod tempor incididunt soluta nobis assumenda labore quod maxime
            dolore magna aliqua.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button className="bg-[#ff5a5f] hover:bg-[#e0484d] text-white font-semibold px-8 py-3 rounded-md transition-colors duration-200 shadow-md">
              Book Now
            </button>
            <button className="flex items-center gap-2 text-white font-semibold hover:text-blue-200 transition-colors duration-200 group">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white group-hover:scale-105 transition-transform duration-200">
                <svg
                  className="w-3 h-3 fill-current ml-0.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              Watch The Video
            </button>
          </div>
        </div>

        {/* Right Side: Image Slider Section */}
        <div className="relative min-h-[350px] md:min-h-full bg-gray-100">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200"
            alt="Business professionals collaborating"
            className="w-full h-full object-cover"
          />
          {/* Left Navigation Arrow */}
          <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e3a8a]/80 hover:bg-[#1e3a8a] text-white flex items-center justify-center transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          {/* Right Navigation Arrow */}
          <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e3a8a]/80 hover:bg-[#1e3a8a] text-white flex items-center justify-center transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* SECTION 2: VALUE PROPOSITION (Image 2) */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Save your valuable time
        </h2>
        <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto mb-16 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod
          tempor incididunt soluta nobis assumenda labore quod maxime.
        </p>

        {/* Three Columns Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {/* Feature 1 */}
          <div className="flex flex-col items-center">
            <div className="relative w-16 h-16 flex items-center justify-center mb-5">
              <div className="absolute inset-0 bg-[#ffebee] rounded-full translate-x-2 -translate-y-1 opacity-70"></div>
              <svg
                className="relative w-8 h-8 text-blue-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Always Available</h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Lorem ipsum dolor sit amet nam consectetur elit.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center">
            <div className="relative w-16 h-16 flex items-center justify-center mb-5">
              <div className="absolute inset-0 bg-[#ffebee] rounded-full translate-x-2 -translate-y-1 opacity-70"></div>
              <svg
                className="relative w-8 h-8 text-blue-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7zM19 11l1 1 2-2"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Professional Support</h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Lorem ipsum dolor sit amet nam consectetur elit.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center">
            <div className="relative w-16 h-16 flex items-center justify-center mb-5">
              <div className="absolute inset-0 bg-[#ffebee] rounded-full translate-x-2 -translate-y-1 opacity-70"></div>
              <svg
                className="relative w-8 h-8 text-blue-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 10h4.757a1 1 0 00.94-.67l1.5-4.5a1 1 0 00-.94-1.33H14m0 6.5V4m0 6.5H10m4 0v6M10 10H5a2 2 0 00-2 2v5a2 2 0 002 2h5m0-9v9M10 14H5"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">High Experience</h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Lorem ipsum dolor sit amet nam consectetur elit.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: SOLUTIONS / SERVICES GRID (Image 3) */}
      <section className="w-full bg-[#fcf9f5] border-t border-amber-100/50 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Minimalist Top Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-4 text-[#c59b27] uppercase tracking-wider text-xs font-semibold">
            <span>&mdash;</span> What I Can Help You With <span>&mdash;</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#0f2137] mb-6">
            Solutions Tailored to Your Business Journey
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-3xl mx-auto mb-16 leading-relaxed">
            Every business is different. That's why I offer a range of services
            designed to meet you where you are and help you get to where you
            want to go.
          </p>

          {/* 2x3 Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Marketing */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#fffcf5] border border-amber-100 flex items-center justify-center mb-6 text-[#c59b27]">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-[#0f2137] mb-3">
                Marketing
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                Strategic marketing that attracts the right customers and turns
                interest into lasting relationships.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0f2137] hover:text-[#c59b27] transition-colors group"
              >
                Learn More{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>

            {/* Card 2: Storytelling */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#fffcf5] border border-amber-100 flex items-center justify-center mb-6 text-[#c59b27]">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-[#0f2137] mb-3">
                Storytelling
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                Compelling stories that connect with your audience and bring
                your brand to life.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0f2137] hover:text-[#c59b27] transition-colors group"
              >
                Learn More{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>

            {/* Card 3: Branding */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#fffcf5] border border-amber-100 flex items-center justify-center mb-6 text-[#c59b27]">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 7h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-[#0f2137] mb-3">
                Branding
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                Build a strong, memorable brand identity that sets you apart and
                builds trust.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0f2137] hover:text-[#c59b27] transition-colors group"
              >
                Learn More{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>

            {/* Card 4: Website */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#fffcf5] border border-amber-100 flex items-center justify-center mb-6 text-[#c59b27]">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-[#0f2137] mb-3">Website</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                Professional, user-friendly websites designed to represent your
                business and drive results.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0f2137] hover:text-[#c59b27] transition-colors group"
              >
                Learn More{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>

            {/* Card 5: Social Media */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#fffcf5] border border-amber-100 flex items-center justify-center mb-6 text-[#c59b27]">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 10h4.757a1 1 0 00.94-.67l1.5-4.5a1 1 0 00-.94-1.33H14m0 6.5V4m0 6.5H10m4 0v6M10 10H5a2 2 0 00-2 2v5a2 2 0 002 2h5m0-9v9M10 14H5"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-[#0f2137] mb-3">
                Social Media
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                Effective social media strategies that build your presence and
                engage your audience.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0f2137] hover:text-[#c59b27] transition-colors group"
              >
                Learn More{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>

            {/* Card 6: Strategy */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#fffcf5] border border-amber-100 flex items-center justify-center mb-6 text-[#c59b27]">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-[#0f2137] mb-3">
                Strategy
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                Clear plans and practical strategies to help you make confident
                decisions and grow.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0f2137] hover:text-[#c59b27] transition-colors group"
              >
                Learn More{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
