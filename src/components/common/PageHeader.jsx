import Container from "./Container";

function PageHeader({ eyebrow, title, description, align = "left" }) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <section className="border-b border-[#E3D8B8] bg-[#F8F3EA]/70 py-20 sm:py-24">
      <Container>
        <div className={`mx-auto flex max-w-3xl flex-col ${alignment}`}>
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A35A]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#0B1F33] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 text-lg leading-8 text-[#2F2F2F]">
              {description}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

export default PageHeader;
