import PageHeader from "../../common/PageHeader";

export default function ServiceHero({
  eyebrow = "Service detail",
  title,
  description,
}) {
  return (
    <PageHeader eyebrow={eyebrow} title={title} description={description} />
  );
}
