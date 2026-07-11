import { Helmet } from "react-helmet-async";
import Hero from "../components/pages/home/Hero";
import AboutPreview from "../components/pages/home/AboutPreview";
import ServicesPreview from "../components/pages/home/ServicesPreview";
import WhyChooseUs from "../components/pages/home/WhyChooseUs";
import LatestInsights from "../components/pages/home/LatestInsights";
import TestimonialsPreview from "../components/pages/home/TestimonialsPreview";
import CTA from "../components/pages/home/CTA";
import FAQ from "../components/common/FAQ";

function Home() {
  return (
    <>
      <Helmet>
        <title>The Business Wayfinder | Business Consultant</title>
        <meta
          name="description"
          content="A placeholder business consultancy experience with elegant, minimalist service pages and strategic insights."
        />
      </Helmet>

      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <LatestInsights />
      <TestimonialsPreview />
      <FAQ className="bg-[#F8F3EA]/50" />
      <CTA />
    </>
  );
}

export default Home;
