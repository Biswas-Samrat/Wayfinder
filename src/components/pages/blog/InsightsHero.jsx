import React from "react";

export default function InsightsHero() {
  return (
    <section className="relative w-full bg-white pt-28 pb-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div className="flex items-center space-x-2">
              <span className="w-8 h-[2px] bg-blue-600 rounded"></span>
              <span className="text-sm md:text-base font-semibold text-blue-600 tracking-wide">
                Your Knowledge Is Our Priority
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight font-serif">
              Learn Without Limits <br />
              Grow Your <span className="text-blue-600">Knowledge</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-500 max-w-md leading-relaxed">
              Become more efficient and gain your knowledge to the next level.
              Industry-standard courses are for you. Let's unlock your
              potential.
            </p>

            <div className="pt-2">
              <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded shadow-md transition duration-200 ease-in-out">
                Explore Us
              </button>
            </div>
          </div>

          {/* Right Image/Graphics Column */}
          <div className="lg:col-span-7 relative w-full flex items-center justify-center min-h-[400px] sm:min-h-[500px]">
            {/* Background Decorative Shapes */}
            <div className="absolute top-10 left-4 w-24 h-24 sm:w-32 sm:h-32 bg-amber-400 rounded-full opacity-80 -z-10 blur-[1px]"></div>
            <div className="absolute top-4 right-12 w-28 h-28 sm:w-36 sm:h-36 border border-amber-300 rounded-full opacity-60 -z-10"></div>
            <div className="absolute bottom-6 right-6 w-24 h-24 sm:w-28 sm:h-28 bg-blue-500 rounded-full opacity-80 -z-10"></div>

            {/* Sparkle Icons (CSS Representation) */}
            <div className="absolute top-0 left-1/3 text-amber-400 opacity-60 text-xl">
              ✦
            </div>
            <div className="absolute bottom-4 left-1/4 text-gray-300 text-2xl">
              ✦
            </div>

            {/* Capsule Image Grid Container */}
            <div className="relative w-full max-w-xl grid grid-cols-3 gap-3 sm:gap-4 items-center px-2">
              {/* Left Capsule Image */}
              <div className="relative flex flex-col items-center">
                <div className="w-full aspect-[2/4] rounded-full overflow-hidden border border-gray-100 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80"
                    alt="Student studying with book"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Avatar 1 */}
                <div className="absolute -bottom-4 left-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-teal-400 p-0.5 bg-white shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                    alt="Avatar"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>

              {/* Center Capsule Image (Taller) */}
              <div className="w-full aspect-[2/5] rounded-full overflow-hidden border border-gray-100 shadow-xl transform translate-y-4">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80"
                  alt="Student using laptop"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Capsule Image */}
              <div className="relative flex flex-col items-center">
                {/* Floating Avatar 2 */}
                <div className="absolute -top-6 right-2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-teal-400 p-0.5 bg-white shadow-md z-10">
                  <img
                    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"
                    alt="Avatar"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div className="w-full aspect-[2/4] rounded-full overflow-hidden border border-gray-100 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80"
                    alt="Writing notes at a desk"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
