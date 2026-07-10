import Button from "./Button";
import Container from "./Container";

function CtaSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="rounded-[2rem] border border-[#E3D8B8] bg-[#0B1F33] px-8 py-12 text-[#F5F1E8] shadow-[0_20px_70px_-24px_rgba(11,31,51,0.65)] sm:px-12 lg:px-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A35A]">
                Next Step
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                A thoughtful beginning for your next business chapter.
              </h2>
              <p className="mt-4 text-base leading-8 text-[#F5F1E8]/80">
                This placeholder section is ready for the final message, offer,
                and call to action.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                to="/contact"
                variant="secondary"
                className="bg-[#F5F1E8] text-[#0B1F33] hover:bg-white"
              >
                Start a conversation
              </Button>
              <Button
                to="/services"
                variant="ghost"
                className="border border-[#C9A35A] text-[#F5F1E8] hover:bg-[#081421]"
              >
                Explore services
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CtaSection;
