import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "./Container";

const defaultFaqs = [
  {
    question: "What exactly does a Discovery Call involve?",
    answer:
      "A free 30-minute conversation where we explore your current business situation, your goals, and any obstacles you're facing. There's no pitch or pressure—just an honest, focused discussion to see if and how I can help.",
  },
  {
    question: "Who is The Business Wayfinder for?",
    answer:
      "I work with small-to-medium business owners, solopreneurs, and founders who feel stuck or unclear on their next move. Whether you're just starting out or looking to scale, if you want practical, personalised guidance—you're in the right place.",
  },
  {
    question: "What services do you offer?",
    answer:
      "I offer a range of consultancy services including marketing strategy, brand development, website creation, copywriting, and general business planning. Each engagement is tailored to your specific needs rather than a one-size-fits-all package.",
  },
  {
    question: "How long does a typical engagement last?",
    answer:
      "It varies depending on the scope of work. Some clients need a one-off strategy session, while others work with me over several months on a full business transformation. We'll agree on the right timeline during our discovery conversation.",
  },
  {
    question: "What industries do you specialise in?",
    answer:
      "I have deep experience across Environment & Energy, Transport & Logistics, Travel & Tourism, and Marketing & Sales. However, the strategic principles I apply translate well across many other sectors too.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply book a free Discovery Call using the button on this page. After our call, if it feels like a good fit, we'll outline a clear path forward tailored to you and your business.",
  },
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div
      className={`border-b border-[#E3D8B8] transition-colors duration-200 ${
        isOpen ? "bg-[#F8F3EA]/60" : "bg-transparent"
      }`}
    >
      <button
        onClick={onClick}
        className="flex w-full items-start justify-between gap-6 py-5 px-1 text-left group"
        aria-expanded={isOpen}
      >
        <span
          className={`text-base sm:text-lg font-medium leading-snug transition-colors duration-200 ${
            isOpen ? "text-[#A17738]" : "text-[#0B1F33] group-hover:text-[#A17738]"
          }`}
        >
          {question}
        </span>
        <span
          className={`mt-1 shrink-0 rounded-full border p-1 transition-all duration-300 ${
            isOpen
              ? "border-[#A17738] bg-[#A17738] text-white rotate-180"
              : "border-[#C9A35A] text-[#A17738]"
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 pb-5 px-1" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-[#2F2F2F] text-base leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ({
  faqs = defaultFaqs,
  eyebrow = "FAQ",
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know before we connect.",
  className = "",
}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className={`py-20 sm:py-24 ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="text-center mb-12">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A35A] mb-3">
              {eyebrow}
            </p>
          )}
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F33]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-base text-[#2F2F2F]/80 max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
          {/* Decorative divider */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C9A35A]" />
            <div className="h-2 w-2 rotate-45 border border-[#C9A35A]" />
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C9A35A]" />
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#E3D8B8] bg-white px-6 shadow-sm">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onClick={() => toggle(i)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
