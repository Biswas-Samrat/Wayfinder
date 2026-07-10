import { Helmet } from "react-helmet-async";
import TestimonialsHero from "../components/pages/testimonials/Hero";
import ReviewsGrid from "../components/pages/testimonials/ReviewsGrid";
import CTA from "../components/pages/testimonials/CTA";

function Testimonials() {
  return (
    <>
      <Helmet>
        <title>Testimonials | The Business Wayfinder</title>
        <meta
          name="description"
          content="Placeholder testimonials page for the consultancy website."
        />
      </Helmet>
      <TestimonialsHero />
      <ReviewsGrid />
      <CTA />
    </>
  );
}

export default Testimonials;
