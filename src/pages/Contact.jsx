import { Helmet } from "react-helmet-async";
import ContactHero from "../components/pages/contact/ContactHero";
import ContactInfo from "../components/pages/contact/ContactInfo";
import ContactForm from "../components/pages/contact/ContactForm";
import Container from "../components/common/Container";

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
    </>
  );
}

export default Contact;
