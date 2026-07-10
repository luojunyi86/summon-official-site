# 视觉系统提炼报告｜SUMMON Our Way of Skating

## 1. 分析对象确认
对象为 `/our-way-of-skating` 现有实现、用户执行方案、units.gr 录屏与 SUMMON 2025 滑板日真实照片；范围仅此路由。参考站无法实时稳定抓取，交互判断以用户录屏与执行方案为准。

## 2. 视觉总览
中等密度、排版与真实影像双驱动。强饱和纯色、2px 黑描边、巨型标题、像素运动图形和一屏一观点构成识别。

## 3. 色彩系统
- 黄色 `#f2d72e`：入口、积极、当前体验。
- 红色 `#e5482d`：品牌宣言与社群 CTA。
- 蓝色 `#1f57d6`：品牌定义与系统信息。
- 绿色 `#4fae56`：社群和持续发生。
- 奶油 `#f2e9d8`：缓冲、影像承载、Footer。
- 黑色 `#111`：正文、描边、像素结构。

## 4. 字体系统
保留项目全局字体。Hero `clamp(76px,10vw,150px)` / `.84`；Section title `clamp(50px,6.5vw,108px)`；品牌正文 23–38px；普通正文 14–19px；标签 11–13px uppercase。

## 5. 间距系统
使用 8 / 14 / 16 / 24 / 32 / 48 / 64 / 96px。桌面区块外距 14px，移动 8px；大区块 padding 32–76px。

## 6. 网格与布局规则
桌面保留左侧固定导航，主内容全宽；Hero/full-image 为 full-bleed framed section；sticky 体验使用 38/62；定义区 3 列；移动全部单列并取消长 pin。

## 7. 圆角规则
大区块 26px，普通卡/媒体 18–22px，移动大区块 19–22px，按钮 999px。

## 8. 边框与阴影规则
统一 2px `#111`；不用柔和阴影，以描边、覆盖和纯色建立层级。

## 9. 按钮规则
Primary 为黑底奶油字胶囊，仅 CommunityCTA 出现一次；secondary 为文字链接。Hover 只移动箭头 4px，focus 保持清晰轮廓。

## 10. 卡片规则
Experience 同时仅一张主卡；Defines 为三张海报；Difference 为四张叠层卡。统一 2px 边框和 18–24px 圆角。

## 11. 图片裁切与媒体规则
仅使用 SUMMON 真实活动照；横图 cover，人物/滑行动作作为 focal point；哲学区图片 opacity/scale 交换，移动端 4:3。

## 12. 图标、标签与小组件规则
CSS 像素图形、几何符号、粗体数字索引；不使用参考站插画或普通图库 icon 作为主视觉。

## 13. 响应式视觉变化
桌面侧栏，移动顶部导航；Hero 两行变三行；sticky narrative 变普通流；卡片单列；间距与圆角收紧但边框不减薄。

## 14. 品牌气质关键词
`bold urban editorial`、`real skate community`、`pixel motion system`、`high-saturation physical space`。

## 15. 视觉一致性风险
风险是重新引入等权卡片墙、随意新增颜色、使用库存图或把长滚动压成短页面；必须维持一屏一焦点、六色以内和真实素材。

## 16. 后续实现约束
不得更改全局字体/导航/弹窗；只用既定六色；大区块 2px 黑框；主 CTA 每屏最多一个；图片必须来自 SUMMON；复杂滚动只用有 cleanup 的 ScrollTrigger；移动与 reduced-motion 必须显示完整内容。
