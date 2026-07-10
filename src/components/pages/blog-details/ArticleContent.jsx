import Container from "../../common/Container";
import Card from "../../common/Card";
import Button from "../../common/Button";
import { Link } from "react-router-dom";

export default function ArticleContent({ blog }) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Card className="mx-auto max-w-3xl bg-white/70">
          <div
            className="h-64 rounded-[1.5rem] bg-cover bg-center"
            style={{ backgroundImage: `url(${blog.image})` }}
          />
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A35A]">
            {blog.category} • {blog.date}
          </p>
          <p className="mt-4 text-lg leading-8 text-[#2F2F2F]">
            This article detail page is ready for final content, supporting
            visuals, and a stronger editorial layout.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact">Discuss this topic</Button>
            <Link
              to="/insights"
              className="text-sm font-semibold text-[#0B1F33] underline decoration-[#C9A35A] underline-offset-4"
            >
              Back to insights
            </Link>
          </div>
        </Card>
      </Container>
    </section>
  );
}
