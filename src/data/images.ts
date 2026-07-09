import type { ImageItem } from "../types";

export const images: ImageItem[] = [
  { id: "hero", src: "/photos/hero-session.jpg", alt: "SUMMON 活动现场和滑板空间", category: "hero", preferredUse: "Hero 首屏" },
  { id: "space", src: "/photos/space-01.jpg", alt: "SUMMON 场地空间", category: "space", preferredUse: "空间介绍" },
  { id: "storefront", src: "/photos/storefront-01.jpg", alt: "SUMMON 门店入口", category: "location", preferredUse: "Contact 与 Location" },
  { id: "session", src: "/photos/session-01.jpg", alt: "SUMMON 滑板课程", category: "class", preferredUse: "课程服务" },
  { id: "open-skate", src: "/photos/open-skate.jpg", alt: "SUMMON 自由滑行", category: "skate", preferredUse: "Free Skate" },
  { id: "event", src: "/photos/event-01.jpg", alt: "SUMMON 社区活动", category: "event", preferredUse: "活动与 Community" },
  { id: "crew", src: "/photos/crew-01.jpg", alt: "SUMMON 滑手社群", category: "community", preferredUse: "社群" },
  { id: "night", src: "/photos/night-01.jpg", alt: "SUMMON 夜间活动", category: "night", preferredUse: "Night Session" },
  { id: "parents", src: "/photos/parents-01.jpg", alt: "SUMMON 家长与朋友等候", category: "community", preferredUse: "Parents & Friends" },
  { id: "sticker", src: "/photos/summon-sticker.png", alt: "SUMMON 品牌贴纸", category: "brand", preferredUse: "品牌细节" },
  { id: "existing-hero", src: "/images/hero.jpg", alt: "SUMMON 场地实景", category: "space", preferredUse: "备用 Hero" },
  { id: "shop-park", src: "/images/shop-park.jpg", alt: "SUMMON 滑板场", category: "space", preferredUse: "空间轮播" },
  { id: "shop-events", src: "/images/shop-events.jpg", alt: "SUMMON 活动空间", category: "event", preferredUse: "社区轮播" }
];

export const byId = Object.fromEntries(images.map((image) => [image.id, image])) as Record<string, ImageItem>;
