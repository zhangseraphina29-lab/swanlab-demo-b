# 设计 Token · Design Token

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 不在业务组件里直接引用 50–900 色阶或硬编码 HEX；引用语义 token。图表、插画等额外色彩需求另行定义。

来源：[usage.md · 第 40 行](../sources/color.txt)

> - 状态色只用于状态标签、提示、相关图标与错误字段，不扩散到整个页面。状态底色必须配对应状态文字色。

来源：[usage.md · 第 34 行](../sources/color.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/lucide-tokens.css:63](../../../src/styles/lucide-tokens.css)
- [src/styles/lucide-tokens.css:90](../../../src/styles/lucide-tokens.css)
- [src/styles/lucide-tokens.css:183](../../../src/styles/lucide-tokens.css)
- [src/styles/lucide-tokens.css:185](../../../src/styles/lucide-tokens.css)
- [src/styles/lucide-theme.css:3](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:7](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:101](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:163](../../../src/styles/lucide-theme.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)


## 2026-12-01 · Figma 同步

Figma 确认的紫灰色值映射到现有 bg/text/border/action 语义变量，并同步 d4/sb 兼容变量。新增 border-accent、activity-experiment、figma-card-shadow；业务组件引用语义变量。浅色皮肤统一应用于全局共用控件。

来源：[Figma 页面与组件规范](../reference/figma-858.md)。实现：[figma-system.css](../../../src/styles/figma-system.css)。
