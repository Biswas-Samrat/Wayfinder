import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import FeatureCard from "../../common/FeatureCard";
import services from "../../../data/services";

export default function ServicesPreview() {
  return (
    <section className="bg-[#fbf9f6] py-20 sm:py-24">
      <Container>
        {/* Title Section */}
        <SectionTitle
          eyebrow="SERVICES"
          title={
            <span className="font-serif text-3xl md:text-4xl text-[#0f2436] font-normal leading-tight">
              Practical Support for Every Stage <br /> of{" "}
              <span className="text-[#b38b43]">Your Business Journey</span>
            </span>
          }
          align="center"
        />

        {/* Grid Layout:
          - Uses items-stretch to make sure all items in the same row share the exact same height.
        */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 items-stretch max-w-6xl mx-auto">
          {services.slice(0, 7).map((service, index) => {
            const Icon = service.icon;

            // Asymmetrical grid column mapping for the 4-3 item configuration
            let gridSpanClass = "lg:col-span-3 flex flex-col";

            if (index === 4) {
              gridSpanClass = "lg:col-span-3 lg:col-start-2 flex flex-col";
            } else if (index === 5 || index === 6) {
              gridSpanClass = "lg:col-span-3 flex flex-col";
            }

            return (
              <div key={service.id || index} className={gridSpanClass}>
                <FeatureCard
                  title={service.title}
                  description={service.description}
                  icon={Icon}
                  className="h-full flex-1 bg-white border border-gray-100 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300 text-center flex flex-col items-center justify-center"
                />
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#a37a34] hover:bg-[#8d692b] text-white font-medium rounded text-sm transition-colors duration-200">
            Explore All Services
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </div>
      </Container>
    </section>
  );
}
