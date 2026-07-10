import { Helmet } from "react-helmet-async";
import AboutHero from "../components/pages/about/AboutHero";
import Approach from "../components/pages/about/Approach";
import CTA from "../components/pages/about/CTA";

function About() {
  return (
    <>
      <Helmet>
        <title>About | The Business Wayfinder</title>
        <meta
          name="description"
          content="Placeholder about page for the consultancy foundation."
        />
      </Helmet>
      <AboutHero />
      <Approach />
      <CTA />
    </>
  );
}

export default About;
