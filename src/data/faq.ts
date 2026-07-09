import type { FaqItem } from "../types";

export const faqs: FaqItem[] = [
  { id: "book", category: "Practical Questions", question: "如何预约体验课？", answer: "添加微信 summonhb，说明上课人数、年龄、基础、想学滑板还是陆冲，以及方便的时间。工作人员会根据课程安排确认具体时间。" },
  { id: "beginner", category: "Practical Questions", question: "体验课适合零基础吗？", answer: "适合。体验课主要解决第一次上板、基础平衡、安全意识和简单滑行，不要求提前有基础。" },
  { id: "gear", category: "Practical Questions", question: "需要自己准备装备吗？", answer: "第一次体验不建议先买装备。可以先来现场体验，再根据学习方向决定是否购买滑板、护具或其他装备。" },
  { id: "kids", category: "Safety & Operations", question: "小朋友可以上课吗？", answer: "可以，但需要根据年龄、身体协调能力和现场安全情况判断课程形式。低龄学员建议先做体验课，再决定是否继续课包。" },
  { id: "adult", category: "Safety & Operations", question: "成人可以学吗？", answer: "可以。成人学员通常更适合从基础平衡、刹停、转向和安全控制开始，不建议一开始追求高难度动作。" },
  { id: "schedule", category: "Practical Questions", question: "课程怎么安排？", answer: "课程会根据教练档期、场地情况和学员时间进行安排。具体以预约确认后的时间为准。" },
  { id: "price", category: "Pricing & What’s Included", question: "课程价格是多少？", answer: "以当前团购平台和现场课程规则为准。不同课程形式、课时数量和教练安排会影响价格。" },
  { id: "include", category: "Pricing & What’s Included", question: "体验课包含什么？", answer: "体验课通常包含基础动作教学、安全讲解、教练指导和基础练习。具体内容会根据学员状态调整。" },
  { id: "cancel", category: "Practical Questions", question: "临时取消课程怎么办？", answer: "需要提前联系工作人员。临时取消、迟到或缺席是否扣课，以购买时的课程规则为准。" },
  { id: "safe", category: "Safety & Operations", question: "场地安全吗？", answer: "滑板本身有运动风险。SUMMON 会通过基础教学、区域安排、现场提醒和安全规则降低风险，但不能承诺完全无风险。" },
  { id: "pads", category: "Safety & Operations", question: "上课需要戴护具吗？", answer: "新手和小朋友建议佩戴护具。具体以课程类型、学员水平和教练判断为准。" },
  { id: "shoot", category: "Practical Questions", question: "可以拍照或拍视频吗？", answer: "可以，但不能影响课程、安全和其他客人。商业拍摄或品牌拍摄需要提前沟通。" }
];
