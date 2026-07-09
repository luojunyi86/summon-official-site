export type ImageItem = {
  id: string;
  src: string;
  alt: string;
  category: string;
  preferredUse: string;
};

export type ServiceItem = {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string[];
  priceLabel: string;
  includes: string[];
  imageSet: string[];
  ctaLabel: string;
};

export type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

export type CommunityItem = {
  id: string;
  title: string;
  subtitle: string;
  text: string;
  image: string;
  color: "blue" | "yellow" | "red" | "green" | "purple" | "paper";
};
