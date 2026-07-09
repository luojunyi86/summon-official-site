import { communityTabs } from "../../data/community";

export function CommunityTickerNav({ activeId }: { activeId: string }) {
  return (
    <nav className="community-ticker" aria-label="Community sections">
      {communityTabs.map((tab) => (
        <a key={tab.id} href={`#${tab.id}`} className={activeId === tab.id ? "is-active" : ""}>
          {tab.label}
        </a>
      ))}
    </nav>
  );
}
