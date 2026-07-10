import { Helmet } from "react-helmet-async";
import InsightsHero from "../components/pages/blog/InsightsHero";
import ArticlesGrid from "../components/pages/blog/ArticlesGrid";
import CTA from "../components/pages/blog/CTA";

function Insights() {
  return (
    <>
      <Helmet>
        <title>Insights | The Business Wayfinder</title>
        <meta
          name="description"
          content="Placeholder insights index page for future articles and editorial content."
        />
      </Helmet>
      <InsightsHero />
      <ArticlesGrid />
      <CTA />
    </>
  );
}

export default Insights;
