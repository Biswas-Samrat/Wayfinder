import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import Card from "../../common/Card";
import Button from "../../common/Button";
import blogs from "../../../data/blogs";

export default function LatestInsights() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF8] to-[#F8F4EC] py-16 sm:py-20 lg:py-24">
      {/* Background Blur */}
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#C9A35A]/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#0B1F33]/5 blur-3xl" />

      <Container>
        <SectionTitle
          eyebrow="Latest Insights"
          title="Ideas that help businesses grow smarter."
          description="Explore practical strategies, digital trends, and expert advice to help your business scale with confidence."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {blogs.slice(0, 3).map((blog) => (
            <Card
              key={blog.id}
              className="group overflow-hidden rounded-3xl border border-[#E8DFC7] bg-white p-0 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80"
                  alt={blog.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute left-5 top-5 rounded-full bg-[#C9A35A] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  {blog.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <div className="mb-4 flex items-center justify-between text-sm text-gray-500">
                  <span>5 min read</span>
                  <span>→</span>
                </div>

                <h3 className="text-xl font-bold leading-snug text-[#0B1F33] transition-colors duration-300 group-hover:text-[#C9A35A]">
                  {blog.title}
                </h3>

                <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-[#555]">
                  {blog.description}
                </p>

                <Button
                  to={`/insights/${blog.slug}`}
                  variant="ghost"
                  className="mt-6 p-0 text-sm font-semibold text-[#0B1F33] transition-colors hover:text-[#C9A35A]"
                >
                  Read Article →
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <Button
            to="/blog"
            className="rounded-full px-8 py-4 text-sm font-semibold"
          >
            View All Articles
          </Button>
        </div>
      </Container>
    </section>
  );
}
