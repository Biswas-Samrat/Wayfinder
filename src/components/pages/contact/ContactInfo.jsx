import Card from "../../common/Card";

export default function ContactInfo() {
  return (
    <Card className="bg-[#F8F3EA]">
      <h2 className="text-2xl font-semibold text-[#0B1F33]">Contact details</h2>
      <p className="mt-4 text-sm leading-7 text-[#2F2F2F]">
        A placeholder contact panel for the eventual phone, email, and location
        details.
      </p>
      <div className="mt-6 space-y-3 text-sm text-[#2F2F2F]">
        <p>hello@wayfinder.example</p>
        <p>+1 (555) 010-2030</p>
        <p>Remote consultations available</p>
      </div>
    </Card>
  );
}
