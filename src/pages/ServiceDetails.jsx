import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import services from "../data/services";
import ServiceHero from "../components/pages/service-details/ServiceHero";
import ServiceContent from "../components/pages/service-details/ServiceContent";
import CTA from "../components/pages/service-details/CTA";

function ServiceDetails() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <>
        <Helmet>
          <title>Service not found | The Business Wayfinder</title>
        </Helmet>
        <ServiceHero
          title="Service not found"
          description="This placeholder service does not yet exist in the initial data set."
        />
      </>
    );
  }

  const Icon = service.icon;

  return (
    <>
      <Helmet>
        <title>{service.title} | The Business Wayfinder</title>
        <meta name="description" content={service.description} />
      </Helmet>
      <ServiceHero title={service.title} description={service.description} />
      <ServiceContent service={service} Icon={Icon} />
      <CTA />
    </>
  );
}

export default ServiceDetails;
