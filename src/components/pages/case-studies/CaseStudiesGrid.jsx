import Container from "../../common/Container";
import Card from "../../common/Card";

const studies = [
  {
    title: "Northfield Studio",
    summary:
      "A placeholder case study for a thoughtful rebrand and website refresh.",
  },
  {
    title: "Alder & Co.",
    summary:
      "A placeholder case study focused on positioning and client communication.",
  },
  {
    title: "Studio Lumen",
    summary:
      "A placeholder case study for strategic planning and launch support.",
  },
];

function CaseStudiesGrid() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-3">
          {studies.map((study) => (
            <Card key={study.title}>
              <div className="h-40 rounded-[1.25rem] border border-[#E3D8B8] bg-[#F5F1E8]" />
              <h3 className="mt-6 text-xl font-semibold text-[#0B1F33]">
                {study.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#2F2F2F]">
                {study.summary}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CaseStudiesGrid;
