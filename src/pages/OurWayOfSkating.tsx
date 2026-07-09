import { WayOfSkating } from "../components/sections/WayOfSkating";
import { PracticeScrollSection } from "../components/sections/PracticeScrollSection";
import { DefinesUs } from "../components/sections/DefinesUs";
import { WhyStandOut } from "../components/sections/WhyStandOut";
import { NewsletterBlock } from "../components/sections/NewsletterBlock";
import { Footer } from "../components/layout/Footer";
import { Reveal } from "../components/ui/Reveal";

export function OurWayOfSkating() {
  return (
    <>
      <Reveal>
        <WayOfSkating />
      </Reveal>
      <Reveal>
        <PracticeScrollSection />
      </Reveal>
      <DefinesUs />
      <Reveal>
        <WhyStandOut />
      </Reveal>
      <NewsletterBlock />
      <Footer />
    </>
  );
}
