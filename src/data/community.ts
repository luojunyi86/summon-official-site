import type { CommunityItem } from "../types";

export const communityTabs = [
  "Classes",
  "Events",
  "Open Skate",
  "Brand Collaborations",
  "Content",
  "Parents & Friends",
  "Skate Crew",
  "Night Gathering",
  "City Sessions"
].map((label) => ({ id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""), label }));

export const communityItems: CommunityItem[] = [
  {
    id: "classes",
    title: "Classes",
    subtitle: "课程是很多人进入 SUMMON 的第一个入口。",
    text: "体验课、团课、私教和进阶课程，让不同阶段的人都能开始滑。课程不只是完成动作，而是建立稳定练习节奏。",
    image: "/photos/session-01.jpg",
    color: "yellow"
  },
  {
    id: "events",
    title: "Events",
    subtitle: "让场地不只是被使用，而是被看见。",
    text: "SUMMON 会持续组织滑板活动、比赛、派对、主题聚会和品牌联合活动。活动让不同人群进入同一个现场。",
    image: "/photos/event-01.jpg",
    color: "red"
  },
  {
    id: "open-skate",
    title: "Open Skate",
    subtitle: "日常练习，也需要真实现场。",
    text: "自由滑行让滑手有可以反复出现的地方。这里可以练动作、看别人滑，也可以在不正式上课的时候进入社群。",
    image: "/photos/open-skate.jpg",
    color: "blue"
  },
  {
    id: "brand-collaborations",
    title: "Brand Collaborations",
    subtitle: "品牌进入滑板现场，不应该只放一个 logo。",
    text: "SUMMON 可以承接品牌快闪、发布会、拍摄和滑板文化相关合作。合作应该和真实滑板现场发生关系。",
    image: "/images/project-upgrade.jpg",
    color: "green"
  },
  {
    id: "content",
    title: "Content",
    subtitle: "影像和内容是 SUMMON 的重要部分。",
    text: "我们会记录课程、活动、滑手、品牌合作和场地变化，让线下现场继续在线上传播。",
    image: "/images/lookbook-01.jpg",
    color: "purple"
  },
  {
    id: "parents-friends",
    title: "Parents & Friends",
    subtitle: "家长和朋友不是旁观者。",
    text: "休息区、等候区和活动区的存在，是为了让更多人愿意停留，而不是上完课马上离开。",
    image: "/photos/parents-01.jpg",
    color: "paper"
  },
  {
    id: "skate-crew",
    title: "Skate Crew",
    subtitle: "长期出现的人，会慢慢形成关系网络。",
    text: "这是 SUMMON 最重要的资产之一。一个空间是否成立，不只看面积，也看有没有人愿意持续回来。",
    image: "/photos/crew-01.jpg",
    color: "red"
  },
  {
    id: "night-gathering",
    title: "Night Gathering",
    subtitle: "夜晚让场地变成另一个现场。",
    text: "灯光、音乐、滑行和朋友聚在一起，构成 SUMMON 的夜间记忆。",
    image: "/photos/night-01.jpg",
    color: "blue"
  },
  {
    id: "city-sessions",
    title: "City Sessions",
    subtitle: "从场地走向城市。",
    text: "SUMMON 记录城市里的滑板路径，也把新的朋友带回场地。",
    image: "/images/project-event.jpg",
    color: "yellow"
  }
];

export const communitySpaceSlides = [
  { label: "Skate Area", image: "/photos/space-01.jpg" },
  { label: "Rest Area", image: "/images/shop-space.jpg" },
  { label: "Parent Waiting Area", image: "/photos/parents-01.jpg" },
  { label: "Brand Window", image: "/photos/summon-sticker.png" },
  { label: "Event Space", image: "/photos/event-01.jpg" },
  { label: "Night Session", image: "/photos/night-01.jpg" }
];
