import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageHeader from "../../common/PageHeader";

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
      "https://images.unsplash.com/photo-1541256996761-85df2ef31644?auto=format&fit=crop&w=800&q=80", // Elegant interior/branding vibe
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
    <section className="bg-[#FAF7F2] py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Existing Hero Header component */}
        <CaseStudiesHero />

        {/* Filter Navigation Bar */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {BUTTON_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 text-sm font-medium rounded-md border transition-all duration-200 cursor-pointer
                  ${
                    isActive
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
    </section>
  );
}

// Keeping your original helper component intact contextually
function CaseStudiesHero() {
  return (
    <PageHeader
      eyebrow="Case studies"
      title="A flexible place for future client stories."
      description="These cards are ready to be replaced with fully developed project highlights and outcomes."
    />
  );
}
