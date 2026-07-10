import Card from "../../common/Card";
import Button from "../../common/Button";

export default function ContactForm() {
  return (
    <Card className="bg-white/70">
      <form className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium text-[#0B1F33]">
            Name
            <input
              className="mt-2 w-full rounded-2xl border border-[#E3D8B8] bg-[#F8F3EA] px-4 py-3 outline-none"
              placeholder="Your name"
            />
          </label>
          <label className="block text-sm font-medium text-[#0B1F33]">
            Email
            <input
              className="mt-2 w-full rounded-2xl border border-[#E3D8B8] bg-[#F8F3EA] px-4 py-3 outline-none"
              placeholder="you@example.com"
            />
          </label>
        </div>
        <label className="block text-sm font-medium text-[#0B1F33]">
          Phone
          <input
            className="mt-2 w-full rounded-2xl border border-[#E3D8B8] bg-[#F8F3EA] px-4 py-3 outline-none"
            placeholder="Your phone number"
          />
        </label>
        <label className="block text-sm font-medium text-[#0B1F33]">
          Message
          <textarea
            className="mt-2 min-h-36 w-full rounded-2xl border border-[#E3D8B8] bg-[#F8F3EA] px-4 py-3 outline-none"
            placeholder="Tell us a little about your project."
          />
        </label>
        <Button
          type="button"
          variant="secondary"
          className="bg-[#0B1F33] text-[#F5F1E8]"
        >
          Submit
        </Button>
      </form>
    </Card>
  );
}
