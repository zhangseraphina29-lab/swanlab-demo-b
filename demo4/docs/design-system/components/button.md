# 按钮 · Button

最新用户批注（2026-12-03）：所有紫色主按钮恢复黑色 #1F1F1F，hover #383838、按下 #111111，白字；覆盖此前紫色主按钮常态与 hover 例外。用量、账单卡片内次级操作使用白底、0.5px 描边、32px 高按钮。

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

- 权限组列表的文字操作按钮左右不留内边距；操作之间单独留间隔，删除仍用危险色。来源：用户于 2026-11-25 页面批注。

> - 文字按钮：透明底，hover 加下划线；用于 Alert 操作和表格文字操作。

来源：[demo4-UI规则.md · 第 36 行](../sources/ui.txt)

> - 幽灵按钮：hover 浅灰，不加下划线。主侧栏 hover 例外为浅红，静止选中为中性灰。

来源：[demo4-UI规则.md · 第 37 行](../sources/ui.txt)

> - 危险操作（包括操作菜单里的删除）用 danger-text 红字，不能被 ghost/text 普通文字色覆盖。

来源：[demo4-UI规则.md · 第 38 行](../sources/ui.txt)

> - 默认使用中性灰；一块操作区域通常只放一个实心主按钮。取消、返回等次要操作用中性背景和主文字。

来源：[usage.md · 第 32 行](../sources/color.txt)

> - 主按钮文字统一为 action-text（#FFFFFF），保留 Lucide 主红。浅色文字与该品牌底色的小字号对比低于 WCAG AA，此处按视觉选择使用，不宣称满足正文对比标准。

来源：[usage.md · 第 63 行](../sources/color.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:20](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:27](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:168](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:446](../../../src/styles/demo4-ui.css)
- [src/styles/lucide-theme.css:10](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:11](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:49](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:53](../../../src/styles/lucide-theme.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)


## 2026-12-01 · Figma 同步

共用标准按钮采用 14px/20px、32px 高、6px 12px 内边距与 4px 圆角；紧凑工具栏另用 12px、29–30px 高。主按钮引用 action-primary #6050D0／action-text #FFFFFF。头像和图标按钮依各自规格，不能继承标准按钮的内边距。

来源：[Figma 页面与组件规范](../reference/figma-858.md)。实现：[figma-system.css](../../../src/styles/figma-system.css)。

## 2026-12-01 · PR #3 交互对齐

纯文字入口 hover 只将文字变浅至 text-secondary，不填底色、阴影或下划线；危险操作保留危险色。普通按钮和图标按钮 hover 使用 #F7F7F9。当前 Figma 主按钮默认 #6050D0，hover 按 PR 调整为 #493AB0，保留白字。覆盖上文历史红色和下划线规则。

来源：[PR #3](https://github.com/zhangseraphina29-lab/swanlab-demo-b/pull/3)，head `7d38c25`；当前用户要求保留布局及内容。实现：[figma-system.css](../../../src/styles/figma-system.css) 最后交互层。

## 2026-12-02 · 超级管理员看板

来源：用户批注。侧栏超级管理员看板入口 hover 前景色使用主题紫色（brand-text），图标随文字继承颜色；保留已有侧栏展开交互和点击占位反馈。


## 2026-12-02 · 页面批注修订

来源：用户本次浏览器批注。组织归属与解散区实心危险按钮 hover 保持白字，避免危险红字叠在红色背景上。

## 2026-12-02 · 主按钮近黑色（最新）

来源：用户要求所有紫色主按钮改为现有设计系统的非纯黑色。主按钮使用 neutral-900 底色、neutral-50 文字，hover 使用 neutral-800，按下恢复 neutral-900；复用已加载的 Fireworks 中性色阶，暖调约 #1E1D1B、中性约 #1F1F1F。深色模式仍为近黑底白字，边框使用 neutral-600 保持轮廓可辨。仅在主按钮作用域重映射 action Token，不改变链接、选中态或图表的品牌色。本条覆盖先前紫色主按钮规则。

## 2026-12-02 · 组织危险操作描边

来源：用户最新批注。组织设置的「转移 Owner」「解散组织」使用透明底、danger-text 红字与 1px 红色描边，hover 为危险色 8% 混合画布色的浅底，文字与边框保持红色。本条覆盖该区域此前实心危险按钮规则。
