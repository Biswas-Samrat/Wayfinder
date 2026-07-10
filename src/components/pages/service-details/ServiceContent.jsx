import Container from "../../common/Container";
import Card from "../../common/Card";
import Button from "../../common/Button";
import { Link } from "react-router-dom";

export default function ServiceContent({ service, Icon }) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Card className="mx-auto max-w-3xl bg-white/70">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F1E8] text-[#0B1F33]">
            <Icon size={24} />
          </div>
          <h2 className="mt-6 text-2xl font-semibold text-[#0B1F33]">
            A placeholder service experience
          </h2>
          <p className="mt-4 text-lg leading-8 text-[#2F2F2F]">
            This service detail page is ready to become a fully developed
            offering page with richer content, case examples, and supporting
            visuals.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact">Request details</Button>
            <Link
              to="/services"
              className="text-sm font-semibold text-[#0B1F33] underline decoration-[#C9A35A] underline-offset-4"
            >
              Back to services
            </Link>
          </div>
        </Card>
      </Container>
    </section>
  );
}
