import { motion } from "framer-motion";
import Container from "../../common/Container";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#020c18] border-b border-[#E3D8B8]/20 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-32 lg:pb-16">
      {/* Background glow blobs */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-[#B58A43]/6 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full bg-[#051329]/80 blur-[100px]" />

      {/* Faint grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 60px, #B58A43 60px, #B58A43 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, #B58A43 60px, #B58A43 61px)",
        }}
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {/* Eyebrow */}
            <div className="mb-6 flex items-center gap-3">
              <svg
                className="h-5 w-5 text-[#B58A43]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
                <path d="M15.5 8.5L13 13l-4.5 2.5L11 11z" />
              </svg>
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B58A43]">
                Get in Touch
              </span>
              <div className="h-px w-20 bg-[#B58A43]/50" />
            </div>

            {/* Heading */}
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let's Start a{" "}
              <span className="text-[#B58A43]">Conversation.</span>
            </h1>

            {/* Gold diamond divider */}
            <div className="mt-7 flex max-w-sm items-center gap-2">
              <div className="h-px flex-grow bg-gradient-to-r from-[#B58A43] to-transparent" />
              <div className="h-2 w-2 rotate-45 border border-[#B58A43]" />
              <div className="h-px flex-grow bg-gradient-to-l from-[#B58A43] to-transparent" />
            </div>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-8 text-[#F5F1E8]/85 sm:text-lg">
              Whether you have a question, want to explore working together, or
              simply want to say hello — I'd love to hear from you. I'll get
              back to you within 1–2 business days.
            </p>

            {/* Stat pills */}
            <div className="mt-10 flex flex-wrap gap-4">
              {[
                { icon: "⏱", label: "Responds within 1–2 days" },
                { icon: "🌍", label: "Works with clients worldwide" },
                { icon: "💬", label: "No-pressure conversation" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2.5 rounded-full border border-[#B58A43]/25 bg-[#B58A43]/8 px-4 py-2 text-sm text-[#F5F1E8]/80 backdrop-blur-sm"
                >
                  <span>{stat.icon}</span>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
