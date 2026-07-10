import Card from "./Card";

function FeatureCard({ title, description, icon: Icon }) {
  return (
    <Card>
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F1E8] text-[#0B1F33]">
        {Icon ? <Icon size={20} /> : null}
      </div>
      <h3 className="mt-5 text-xl font-semibold text-[#0B1F33]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#2F2F2F]">{description}</p>
    </Card>
  );
}

export default FeatureCard;
