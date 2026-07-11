import { useState } from "react";
import { ArrowRight } from "lucide-react";

// Mock data matching the design provided
const CASE_STUDIES = [
  {
    id: 1,
    title: "Olive & Lotus",
    categories: ["Branding", "Marketing"],
    filterCategories: ["Marketing", "Branding"],
    description:
      "Creating a cohesive brand identity and marketing strategy that reflects their values and connects with the right audience.",
    image:
      "https://images.unsplash.com/photo-1544165118-ed65c4473a1b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bG90dXMlMjBmbG93ZXJ8ZW58MHx8MHx8fDA%3D", // Elegant interior/branding vibe
  },
  {
    id: 2,
    title: "Hart & Co. Coffee",
    categories: ["Website", "Branding"],
    filterCategories: ["Websites", "Branding"],
    description:
      "Designed and developed a modern, user-friendly website that increased online orders and strengthened brand credibility.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80", // Laptop/Coffee vibe
  },
  {
    id: 3,
    title: "Coastal Home Co.",
    categories: ["Social Media", "Strategy"],
    filterCategories: ["Social Media", "Strategy"],
    description:
      "Built a social media strategy that grew their online community and boosted engagement across Facebook and Instagram.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80", // Phone mockup vibe
  },
  {
    id: 4,
    title: "Bright Ideas Education",
    categories: ["Marketing", "Strategy"],
    filterCategories: ["Marketing", "Strategy"],
    description:
      "Developed a clear marketing plan and campaign strategy that increased enquiries and improved conversion rates.",
    image:
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80", // Notepad/Strategy vibe
  },
  {
    id: 5,
    title: "Willow & Wild",
    categories: ["Branding", "Storytelling"],
    filterCategories: ["Branding"],
    description:
      "Crafted a unique brand story and visual identity that helped them stand out in a competitive handmade market.",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80", // Dark green branding vibe
  },
  {
    id: 6,
    title: "Thrive Consultants",
    categories: ["Strategy", "Business Support"],
    filterCategories: ["Strategy"],
    description:
      "Provided business planning and strategy support that helped streamline operations and increase profitability.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80", // Business/Calculator/Notebook vibe
  },
];

const BUTTON_FILTERS = [
  "All Work",
  "Marketing",
  "Branding",
  "Websites",
  "Social Media",
  "Strategy",
];

export default function CaseStudiesSection() {
  const [activeFilter, setActiveFilter] = useState("All Work");

  // Filter logic
  const filteredProjects =
    activeFilter === "All Work"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((project) =>
        project.filterCategories.includes(activeFilter),
      );


  return (
    <div className="bg-[#FAF7F2] font-sans">
      <CaseStudiesHero />
      
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap justify-center gap-3">
          {BUTTON_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 text-sm font-medium rounded-md border transition-all duration-200 cursor-pointer
                  ${isActive
                    ? "bg-[#9A733E] text-white border-[#9A733E]"
                    : "bg-[#FAF7F2] text-[#2D2A26] border-[#E6DFD5] hover:bg-[#EAE3D8]"
                  }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid Layout */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl overflow-hidden border border-[#EDE8E0] shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="h-64 overflow-hidden bg-[#ECE6DC]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 ease-out grayscale-[10%] group-hover:grayscale-0"
                  loading="lazy"
                />
              </div>

              {/* Text Meta Content */}
              <div className="p-8 flex flex-col flex-grow">
                {/* Categories labels */}
                <div className="text-xs font-semibold tracking-widest text-[#9A733E] uppercase space-x-1.5 mb-3">
                  {project.categories.map((cat, idx) => (
                    <span key={cat}>
                      {cat}
                      {idx < project.categories.length - 1 && (
                        <span className="mx-1.5 text-[#C4B39B]">•</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-serif font-semibold text-[#1C1A17] mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-[#59534C] text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Interactive Action Link */}
                <a
                  href={`/case-studies/${project.id}`}
                  className="inline-flex items-center text-sm font-semibold text-[#1C1A17] border-b border-transparent hover:border-[#1C1A17] w-fit pt-2 transition-all group/link"
                >
                  View Case Study
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Redesigned hero component
function CaseStudiesHero() {
  return (
    <section className="relative overflow-hidden bg-[#020c18] border-b border-[#E3D8B8]/20 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-32 lg:pb-16">
      {/* Background glow blobs */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-[#B58A43]/5 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 -left-32 h-[400px] w-[400px] rounded-full bg-[#051329]/70 blur-[100px]" />

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 60px, #B58A43 60px, #B58A43 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, #B58A43 60px, #B58A43 61px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="mb-6 flex items-center gap-3">
          <svg
            className="h-5 w-5 text-[#B58A43]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
            <path d="M15.5 8.5L13 13l-4.5 2.5L11 11z" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B58A43]">
            Case Studies
          </span>
          <div className="h-px w-20 bg-[#B58A43]/50" />
        </div>

        {/* Two-column layout: heading + stats */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-end">
          {/* Left: Heading block */}
          <div>
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Real Results for{" "}
              <span className="text-[#B58A43]">Real Businesses.</span>
            </h1>

            {/* Gold diamond divider */}
            <div className="mt-7 flex max-w-sm items-center gap-2">
              <div className="h-px flex-grow bg-gradient-to-r from-[#B58A43] to-transparent" />
              <div className="h-2 w-2 rotate-45 border border-[#B58A43]" />
              <div className="h-px flex-grow bg-gradient-to-l from-[#B58A43] to-transparent" />
            </div>

            <p className="mt-6 max-w-lg text-base leading-8 text-[#F5F1E8]/80 sm:text-lg">
              A growing collection of client stories — from brand transformations
              to marketing breakthroughs and digital launches. Each one a
              testament to clear strategy and purposeful action.
            </p>
          </div>

          {/* Right: Stat cards */}
          <div className="grid grid-cols-3 gap-4 lg:justify-self-end lg:max-w-md w-full">
            {[
              { number: "40+", label: "Projects Delivered" },
              { number: "8+", label: "Industries Served" },
              { number: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center rounded-xl border border-[#B58A43]/20 bg-[#B58A43]/6 px-3 py-5 backdrop-blur-sm"
              >
                <span className="font-serif text-3xl font-bold text-[#B58A43]">
                  {stat.number}
                </span>
                <span className="mt-1.5 text-xs font-medium leading-snug text-[#F5F1E8]/70">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
