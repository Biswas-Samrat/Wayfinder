import Container from "../../common/Container";
import FeatureCard from "../../common/FeatureCard";
import services from "../../../data/services";

export default function ServicesGrid() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <FeatureCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={Icon}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
