import Container from "../../common/Container";
import Card from "../../common/Card";
import testimonials from "../../../data/testimonials";

export default function ReviewsGrid() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id}>
              <p className="text-base leading-8 text-[#2F2F2F]">
                “{testimonial.quote}”
              </p>
              <div className="mt-6">
                <p className="font-semibold text-[#0B1F33]">
                  {testimonial.name}
                </p>
                <p className="text-sm text-[#2F2F2F]">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
