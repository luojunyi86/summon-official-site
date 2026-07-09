import { useOutletContext } from "react-router-dom";
import { ContactForm } from "../components/sections/ContactForm";
import { NewsletterBlock } from "../components/sections/NewsletterBlock";
import { Footer } from "../components/layout/Footer";
import { Reveal } from "../components/ui/Reveal";
import type { BookingOutletContext } from "../layouts/MainLayout";

export function Contact() {
  const { openWechat } = useOutletContext<BookingOutletContext>();

  return (
    <>
      <Reveal>
        <ContactForm onWechat={openWechat} />
      </Reveal>
      <NewsletterBlock />
      <Footer />
    </>
  );
}
