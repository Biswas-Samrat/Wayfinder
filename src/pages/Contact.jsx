import { Helmet } from "react-helmet-async";
import ContactHero from "../components/pages/contact/ContactHero";
import ContactInfo from "../components/pages/contact/ContactInfo";
import ContactForm from "../components/pages/contact/ContactForm";
import Container from "../components/common/Container";
import FAQ from "../components/common/FAQ";

const contactFaqs = [
  {
    question: "How quickly will you respond to my message?",
    answer:
      "I aim to respond to all enquiries within 1–2 business days. If your matter is urgent, feel free to call or mention it in your message.",
  },
  {
    question: "Do you work with clients outside the UK?",
    answer:
      "Yes, absolutely. I work with clients globally via video call and email. Time zones are rarely an obstacle—we'll find an arrangement that works for both of us.",
  },
  {
    question: "What's the difference between the contact form and a Discovery Call?",
    answer:
      "The contact form is great for general enquiries, introductions, or questions that don't require a live conversation. A Discovery Call is a more focused 30-minute session where we explore your specific situation together.",
  },
  {
    question: "Is there a minimum project size or budget?",
    answer:
      "I don't have a fixed minimum. My focus is on finding the right fit, not the largest contract. Whether you need a single strategy session or an ongoing partnership, we can find something that makes sense.",
  },
  {
    question: "Can I book a call directly from this page?",
    answer:
      "You can use the contact form to request a call, or head directly to the Book a Free Discovery Call page from the navigation bar for a more structured booking experience.",
  },
];

function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact | The Business Wayfinder</title>
        <meta
          name="description"
          content="Placeholder contact page for the consultancy website."
        />
      </Helmet>
      <ContactHero />
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <ContactInfo />
            <ContactForm />
          </div>
        </Container>
      </section>
      <FAQ
        faqs={contactFaqs}
        eyebrow="Got questions?"
        title="Frequently Asked Questions"
        subtitle="Quick answers before you reach out."
        className="bg-[#F8F3EA]/50 border-t border-[#E3D8B8]"
      />
    </>
  );
}

export default Contact;
