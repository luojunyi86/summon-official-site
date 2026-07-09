import { useOutletContext } from "react-router-dom";
import { LocationBlock } from "../components/sections/LocationBlock";
import { ServiceSelector } from "../components/sections/ServiceSelector";
import { FeatureGrid } from "../components/sections/FeatureGrid";
import { CommunitySpaces } from "../components/sections/CommunitySpaces";
import { FAQAccordion } from "../components/interactive/FAQAccordion";
import { NewsletterBlock } from "../components/sections/NewsletterBlock";
import { Footer } from "../components/layout/Footer";
import { Reveal } from "../components/ui/Reveal";
import { faqs } from "../data/faq";
import type { BookingOutletContext } from "../layouts/MainLayout";

export function SummonSpace() {
  const { openWechat } = useOutletContext<BookingOutletContext>();

  return (
    <>
      <LocationBlock onBook={openWechat} />
      <Reveal>
        <ServiceSelector onBook={openWechat} />
      </Reveal>
      <FeatureGrid />
      <CommunitySpaces />
      <section className="section faq-section">
        <div>
          <p className="eyebrow">FAQs</p>
          <h2>没找到答案？添加微信 summonhb 咨询</h2>
        </div>
        <FAQAccordion items={faqs} />
      </section>
      <NewsletterBlock />
      <Footer />
    </>
  );
}
