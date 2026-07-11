import { motion } from "framer-motion";
import Container from "../../common/Container";

export default function BookHero() {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-28 sm:py-36"
      style={{ backgroundImage: "url('/All/hero-mobile.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#051329]/75" />

      {/* Decorative top-right glow */}
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#B58A43]/10 blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C9A35A] mb-4">
            Free Discovery Call
          </p>

          {/* Heading */}
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl font-serif leading-tight">
            Let's Find Your{" "}
            <span className="text-[#B58A43]">Clear Direction</span>
          </h1>

          {/* Decorative line */}
          <div className="mt-7 flex items-center gap-2 max-w-xs">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#B58A43] to-transparent" />
            <div className="h-2 w-2 rotate-45 border border-[#B58A43]" />
            <div className="h-[1px] flex-1 bg-gradient-to-l from-[#B58A43] to-transparent" />
          </div>

          {/* Description */}
          <p className="mt-6 text-lg leading-8 text-[#F5F1E8]/90 max-w-xl">
            A no-obligation 30-minute conversation to explore where you are,
            where you want to be, and how we might work together to get you
            there. No hard sell. Just clarity.
          </p>

          {/* Scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-10 flex items-center gap-2 text-[#C9A35A]/80 text-sm"
          >
            <svg
              className="w-4 h-4 animate-bounce"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
            <span>Fill out the form below to get started</span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
