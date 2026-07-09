import { CommunityTickerNav } from "../components/sections/CommunityTickerNav";
import { CommunityMasonry } from "../components/sections/CommunityMasonry";
import { CommunitySpaces } from "../components/sections/CommunitySpaces";
import { NewsletterBlock } from "../components/sections/NewsletterBlock";
import { Footer } from "../components/layout/Footer";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { communityTabs } from "../data/community";

export function Community() {
  const activeCommunity = useScrollSpy(communityTabs.map((tab) => tab.id));

  return (
    <>
      <CommunityTickerNav activeId={activeCommunity} />
      <CommunityMasonry />
      <CommunitySpaces />
      <NewsletterBlock />
      <Footer />
    </>
  );
}
