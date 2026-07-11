import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../../common/Container";
import {
  Clock,
  Calendar,
  CheckCircle2,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";

const benefits = [
  "Completely free — no obligations",
  "30 minutes of focused, personalised advice",
  "Understand your biggest business challenges",
  "Discover how The Wayfinder can help",
  "Leave with at least one clear next step",
];

export default function BookForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    challenge: "",
    preferred: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16 items-start">
          {/* Left: What to Expect */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A35A] mb-3">
              What to expect
            </p>
            <h2 className="text-3xl font-semibold text-[#0B1F33] leading-tight mb-6">
              A conversation built around <em>you</em>.
            </h2>
            <p className="text-[#2F2F2F] leading-relaxed mb-8">
              This isn't a sales call. It's a genuine opportunity to talk through
              where your business stands right now, what's getting in the way, and
              what's possible. Walk away with real clarity—no matter what you
              decide next.
            </p>

            {/* Benefits */}
            <ul className="space-y-3 mb-10">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#A17738] mt-0.5 shrink-0" />
                  <span className="text-[#2F2F2F] text-base">{b}</span>
                </li>
              ))}
            </ul>

            {/* Call details */}
            <div className="rounded-xl border border-[#E3D8B8] bg-[#F8F3EA] p-6 space-y-4">
              <div className="flex items-center gap-3 text-[#0B1F33]">
                <Clock className="w-5 h-5 text-[#A17738]" />
                <span className="text-sm font-medium">30 minutes via phone or video</span>
              </div>
              <div className="flex items-center gap-3 text-[#0B1F33]">
                <Calendar className="w-5 h-5 text-[#A17738]" />
                <span className="text-sm font-medium">Available Mon – Fri, 9am – 5pm</span>
              </div>
              <div className="flex items-center gap-3 text-[#0B1F33]">
                <Phone className="w-5 h-5 text-[#A17738]" />
                <span className="text-sm font-medium">+44 7123 456 789</span>
              </div>
              <div className="flex items-center gap-3 text-[#0B1F33]">
                <Mail className="w-5 h-5 text-[#A17738]" />
                <span className="text-sm font-medium">hello@businesswayfinder.com</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {submitted ? (
              <div className="rounded-2xl border border-[#E3D8B8] bg-white p-10 text-center shadow-sm">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#A17738]/10">
                  <CheckCircle2 className="w-7 h-7 text-[#A17738]" />
                </div>
                <h3 className="text-2xl font-semibold text-[#0B1F33] mb-3">
                  You're booked in!
                </h3>
                <p className="text-[#2F2F2F]/80 leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. I'll be in touch
                  within 24 hours to confirm your slot. Check your inbox at{" "}
                  <strong>{formData.email}</strong>.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#E3D8B8] bg-white p-8 shadow-sm space-y-6"
              >
                <h3 className="text-xl font-semibold text-[#0B1F33]">
                  Book your free call
                </h3>

                {/* Name & Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-[#0B1F33] mb-1.5">
                      Full Name <span className="text-[#A17738]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className="w-full rounded-lg border border-[#E3D8B8] bg-[#FAFAF8] px-4 py-3 text-sm text-[#0B1F33] placeholder-[#9B9B9B] outline-none focus:border-[#A17738] focus:ring-1 focus:ring-[#A17738]/30 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0B1F33] mb-1.5">
                      Email Address <span className="text-[#A17738]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full rounded-lg border border-[#E3D8B8] bg-[#FAFAF8] px-4 py-3 text-sm text-[#0B1F33] placeholder-[#9B9B9B] outline-none focus:border-[#A17738] focus:ring-1 focus:ring-[#A17738]/30 transition"
                    />
                  </div>
                </div>

                {/* Phone & Business */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-[#0B1F33] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+44 7000 000 000"
                      className="w-full rounded-lg border border-[#E3D8B8] bg-[#FAFAF8] px-4 py-3 text-sm text-[#0B1F33] placeholder-[#9B9B9B] outline-none focus:border-[#A17738] focus:ring-1 focus:ring-[#A17738]/30 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0B1F33] mb-1.5">
                      Business Name
                    </label>
                    <input
                      type="text"
                      name="business"
                      value={formData.business}
                      onChange={handleChange}
                      placeholder="Your Business Ltd."
                      className="w-full rounded-lg border border-[#E3D8B8] bg-[#FAFAF8] px-4 py-3 text-sm text-[#0B1F33] placeholder-[#9B9B9B] outline-none focus:border-[#A17738] focus:ring-1 focus:ring-[#A17738]/30 transition"
                    />
                  </div>
                </div>

                {/* Preferred time */}
                <div>
                  <label className="block text-sm font-medium text-[#0B1F33] mb-1.5">
                    Preferred Day & Time
                  </label>
                  <input
                    type="text"
                    name="preferred"
                    value={formData.preferred}
                    onChange={handleChange}
                    placeholder="e.g. Tuesday afternoon"
                    className="w-full rounded-lg border border-[#E3D8B8] bg-[#FAFAF8] px-4 py-3 text-sm text-[#0B1F33] placeholder-[#9B9B9B] outline-none focus:border-[#A17738] focus:ring-1 focus:ring-[#A17738]/30 transition"
                  />
                </div>

                {/* Challenge */}
                <div>
                  <label className="block text-sm font-medium text-[#0B1F33] mb-1.5">
                    What's your biggest business challenge right now?{" "}
                    <span className="text-[#A17738]">*</span>
                  </label>
                  <textarea
                    name="challenge"
                    required
                    rows={4}
                    value={formData.challenge}
                    onChange={handleChange}
                    placeholder="Tell me a little about where you are and what you're working through..."
                    className="w-full rounded-lg border border-[#E3D8B8] bg-[#FAFAF8] px-4 py-3 text-sm text-[#0B1F33] placeholder-[#9B9B9B] outline-none focus:border-[#A17738] focus:ring-1 focus:ring-[#A17738]/30 transition resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3 bg-[#A17738] hover:bg-[#8D652D] text-white px-7 py-3.5 rounded-lg font-medium text-base transition-colors duration-200 shadow-sm"
                >
                  Book My Free Discovery Call
                  <ArrowRight className="w-4 h-4 transform transition-transform group-hover:translate-x-1" />
                </button>

                <p className="text-xs text-center text-[#9B9B9B]">
                  Your information is kept private and never shared.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
