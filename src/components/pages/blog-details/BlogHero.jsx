import PageHeader from "../../common/PageHeader";

export default function BlogHero({ title, description }) {
  return (
    <PageHeader eyebrow="Insight" title={title} description={description} />
  );
}
