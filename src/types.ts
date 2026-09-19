export type ImageItem = {
  id: string;
  src: string;
  alt: string;
  category: string;
  preferredUse: string;
};

export type ServiceItem = {
  id: string;
  category: "ticket" | "course" | "membership";
  title: string;
  subtitle: string;
  duration: string;
  description: string[];
  priceLabel: string;
  includes: string[];
  imageSet: string[];
  ctaLabel: string;
  ruleNote: string;
};

export type EntryNoticeItem = {
  id: string;
  number: string;
  title: string;
  text: string;
};

export type VenueRuleSection = {
  id: string;
  number: number;
  title: string;
  articles: string[];
};

export type VenueRulePart = {
  id: string;
  title: string;
  sections: VenueRuleSection[];
};

export type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
  href?: string;
  linkLabel?: string;
};

export type CommunityItem = {
  id: string;
  title: string;
  subtitle: string;
  text: string;
  image: string;
  color: "blue" | "yellow" | "red" | "green" | "purple" | "paper";
};
