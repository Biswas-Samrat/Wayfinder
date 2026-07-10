import { useState } from "react";
import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import testimonials from "../../../data/testimonials";

export default function TestimonialsPreview() {
  // Setup state to handle cycling through testimonials with the arrows
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTestimonial = testimonials[activeIndex] || testimonials[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  if (!currentTestimonial) return null;

  return (
    <section className="py-20 sm:py-24 bg-white overflow-hidden">
      <Container>
        {/* Header Block with Title and Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 relative">
          <div className="w-full text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F]">
              Testimonials
            </span>
            <h2 className="mt-2 text-3xl font-light text-[#1B273A] sm:text-4xl md:text-5xl">
              Our Clients Says
            </h2>
          </div>

          {/* Slider Navigation Buttons */}
          <div className="flex justify-center md:justify-end gap-3 mt-6 md:mt-0">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-[#F3F5F9] hover:bg-[#E2E7F0] flex items-center justify-center transition-colors text-[#1B273A]"
              aria-label="Previous testimonial"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-[#F3F5F9] hover:bg-[#E2E7F0] flex items-center justify-center transition-colors text-[#1B273A]"
              aria-label="Next testimonial"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Testimonial Display Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-8">
          {/* Left Side: Avatar with decorative accents */}
          <div className="lg:col-span-4 justify-self-center lg:justify-self-start relative px-4">
            {/* Background Dot Pattern Accent */}
            <div className="absolute -top-6 -right-2 text-[#D2D6DC] opacity-70 hidden sm:block select-none pointer-events-none">
              <svg
                width="60"
                height="60"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <pattern
                  id="dot-pattern"
                  x="0"
                  y="0"
                  width="4"
                  height="4"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" className="text-gray-300" />
                </pattern>
                <rect width="60" height="60" fill="url(#dot-pattern)" />
              </svg>
            </div>

            {/* Main Image Container */}
            <div className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-xl overflow-hidden shadow-md">
              <img
                src={currentTestimonial.image || "/All/placeholder-avatar.jpg"}
                alt={currentTestimonial.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Orange Corner Block Accent */}
            <div className="absolute -bottom-4 -left-2 w-16 h-16 bg-[#FF5A1F] rounded-xl -z-0 rounded-tr-none"></div>
          </div>

          {/* Right Side: Text Content */}
          <div className="lg:col-span-8 text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-medium text-[#2E3A4D]">
              {currentTestimonial.name}
            </h3>

            <p className="mt-1.5 text-sm font-semibold text-[#FF5A1F]">
              {currentTestimonial.role || "Client"}
            </p>

            <p className="mt-6 text-base sm:text-lg text-[#616E7C] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {currentTestimonial.quote}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
