import { Helmet } from "react-helmet-async";
import CaseStudiesHero from "../components/pages/case-studies/CaseStudiesHero";
import ProjectsGrid from "../components/pages/case-studies/CaseStudiesGrid";
import CTA from "../components/pages/case-studies/CtaSection";

function CaseStudies() {
  return (
    <>
      <Helmet>
        <title>Case Studies | The Business Wayfinder</title>
        <meta
          name="description"
          content="Placeholder case study page for the consultancy website."
        />
      </Helmet>
      <CaseStudiesHero />
      <ProjectsGrid />
      <CTA />
    </>
  );
}

export default CaseStudies;
