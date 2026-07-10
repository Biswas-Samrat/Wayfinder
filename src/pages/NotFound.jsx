import { Helmet } from "react-helmet-async";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page not found | The Business Wayfinder</title>
        <meta
          name="description"
          content="The requested page could not be found."
        />
      </Helmet>
      <section className="py-24 sm:py-32">
        <Container>
          <Card className="mx-auto max-w-2xl bg-white/70 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A35A]">
              404
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-[#0B1F33] sm:text-5xl">
              This page is still on the map.
            </h1>
            <p className="mt-5 text-lg leading-8 text-[#2F2F2F]">
              The requested route is not available in this initial scaffold, but
              the navigation is ready for the next phase.
            </p>
            <div className="mt-8 flex justify-center">
              <Button to="/">Return home</Button>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}

export default NotFound;
