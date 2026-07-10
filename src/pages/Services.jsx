import { Helmet } from "react-helmet-async";
import ServicesHero from "../components/pages/services/ServicesHero";
import ServicesGrid from "../components/pages/services/ServicesGrid";
import CTA from "../components/pages/services/CTA";

function Services() {
  return (
    <>
      <Helmet>
        <title>Services | The Business Wayfinder</title>
        <meta
          name="description"
          content="Placeholder service overview page for the consultancy website."
        />
      </Helmet>
      <ServicesHero />
      <ServicesGrid />
      <CTA />
    </>
  );
}

export default Services;
