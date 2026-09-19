import type { ServiceItem } from "../types";

export const services: ServiceItem[] = [
  {
    id: "single-entry",
    category: "ticket",
    title: "Single Entry",
    subtitle: "按当日开放时段进入场地练习。",
    duration: "单次门票 / 本人当次使用",
    description: [
      "适合已有基础、希望进行自由滑行或日常练习的滑板及专业 BMX 使用者。",
      "门票仅包含相应时段和开放区域的场地使用权，不包含教学、陪护、医疗救助或一对一安全看护。"
    ],
    priceLabel: "Price / 以当前购票页面与现场公示为准",
    includes: ["前台登记", "当次入场", "开放区域使用", "自由练习", "现场秩序管理"],
    imageSet: ["/photos/open-skate.jpg", "/photos/space-01.jpg", "/images/shop-park.jpg"],
    ctaLabel: "咨询当日门票",
    ruleNote: "实名登记，仅限本人按规定时段与区域使用。离场后再次进入须先向前台确认。"
  },
  {
    id: "intro-session",
    category: "course",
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
    ctaLabel: "预约体验课",
    ruleNote: "参加课程者须完成登记与课程核销，并按教练安排在指定教学区域练习。"
  },
  {
    id: "group-class",
    category: "course",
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
    ctaLabel: "咨询团课课包",
    ruleNote: "课时、有效期、请假与改期规则以购买时确认的课程说明为准。"
  },
  {
    id: "private-class",
    category: "course",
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
    ctaLabel: "预约私教",
    ruleNote: "课程权益仅限有效课程时间和教练安排范围；课后继续使用场地须另行取得入场资格。"
  },
  {
    id: "monthly-pass",
    category: "membership",
    title: "Monthly Pass",
    subtitle: "把练习变成稳定的月度节奏。",
    duration: "会员月卡 / 本人有效期内使用",
    description: [
      "会员月卡面向需要持续练习的用户，具体可用次数、时段、有效期和预约方式以购买页面及前台确认信息为准。",
      "月卡不等同于课程权益，也不保证所有区域在所有时段持续开放；课程、活动、检修和安全容量可能影响当日开放安排。"
    ],
    priceLabel: "Price / 以当前会员方案与现场公示为准",
    includes: ["会员身份核验", "有效期内入场", "开放区域练习", "活动信息", "现场服务"],
    imageSet: ["/photos/night-01.jpg", "/photos/community-01.jpg", "/images/shop-park.jpg"],
    ctaLabel: "咨询会员月卡",
    ruleNote: "会员资格仅限本人使用，不得转借、多人共用、重复核销或超出有效期限使用。"
  }
];
