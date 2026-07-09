import type { ServiceItem } from "../types";

export const services: ServiceItem[] = [
  {
    id: "intro-session",
    title: "Intro Session",
    subtitle: "第一次滑板，从这里开始。",
    duration: "体验课 / 45 分钟",
    description: [
      "体验课适合零基础、想试试看滑板是否适合自己的用户。课程以安全、基础动作和上板信心为主。",
      "教练会根据你的年龄、身体协调能力和学习目标，安排基础站姿、平衡、滑行、刹停和简单转向。"
    ],
    priceLabel: "Price / Ask on WeChat",
    includes: ["基础动作教学", "安全讲解", "装备使用说明", "教练现场指导", "适合零基础"],
    imageSet: ["/photos/session-01.jpg", "/photos/hero-session.jpg", "/images/shop-lessons.png"],
    ctaLabel: "Book your Session"
  },
  {
    id: "group-class",
    title: "Group Class",
    subtitle: "稳定练习，比一次体验走得更远。",
    duration: "团课 / 5-16 节课包",
    description: [
      "团课适合想持续学习滑板或陆冲的学员，围绕基础滑行、转向、刹停、动作进阶和安全意识逐步推进。",
      "团课不是临时体验，而是帮助学员建立稳定练习节奏。"
    ],
    priceLabel: "Price / Ask on WeChat",
    includes: ["固定课时", "阶段练习", "基础动作进阶", "教练指导", "适合长期学习"],
    imageSet: ["/photos/community-01.jpg", "/photos/session-01.jpg", "/images/shop-park.jpg"],
    ctaLabel: "Book your Session"
  },
  {
    id: "private-class",
    title: "Private Class",
    subtitle: "更直接的 1V1 训练方式。",
    duration: "1V1 私教 / 基础进阶",
    description: [
      "1V1 私教适合希望提高学习效率、需要针对性纠正动作，或者时间安排更灵活的学员。",
      "教练会根据当前水平设计练习内容，适合零基础快速入门，也适合已有基础后的进阶。"
    ],
    priceLabel: "Price / Ask on WeChat",
    includes: ["1V1 指导", "动作纠正", "个人节奏", "基础到进阶", "灵活安排"],
    imageSet: ["/photos/parents-01.jpg", "/photos/session-01.jpg", "/images/shop-space.jpg"],
    ctaLabel: "Book your Session"
  },
  {
    id: "free-skate",
    title: "Free Skate",
    subtitle: "来到现场，进入滑板空间。",
    duration: "自由滑行 / 现场入场",
    description: [
      "自由滑行适合已有基础、想要日常练习或感受现场氛围的用户。",
      "场地会根据课程和活动安排调整开放区域，请配合现场工作人员的安全管理。"
    ],
    priceLabel: "Price / Ask on WeChat",
    includes: ["自由练习", "现场滑行", "社群氛围", "场地体验", "活动前后可参与"],
    imageSet: ["/photos/open-skate.jpg", "/photos/event-01.jpg", "/images/shop-park.jpg"],
    ctaLabel: "Book your Session"
  }
];
