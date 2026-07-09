import { useOutletContext } from "react-router-dom";
import { HeroSection } from "../components/sections/HeroSection";
import { ExperienceGrid } from "../components/sections/ExperienceGrid";
import { CommunitySpaces } from "../components/sections/CommunitySpaces";
import { NewsletterBlock } from "../components/sections/NewsletterBlock";
import { Footer } from "../components/layout/Footer";
import { ImageCarousel } from "../components/interactive/ImageCarousel";
import type { BookingOutletContext } from "../layouts/MainLayout";

export function Home() {
  const { openWechat } = useOutletContext<BookingOutletContext>();

  return (
    <>
      <HeroSection onBook={openWechat} />
      <ExperienceGrid />
      <CommunitySpaces />
      <section className="section instagram-strip">
        <article>
          <p>Instagram</p>
          <h2>Staying connected</h2>
        </article>
        <ImageCarousel
          slides={[
            { image: "/photos/session-01.jpg", label: "Classes" },
            { image: "/photos/event-01.jpg", label: "Events" },
            { image: "/photos/open-skate.jpg", label: "Open Skate" },
            { image: "/photos/night-01.jpg", label: "Night Session" }
          ]}
        />
      </section>
      <NewsletterBlock />
      <Footer />
    </>
  );
}
