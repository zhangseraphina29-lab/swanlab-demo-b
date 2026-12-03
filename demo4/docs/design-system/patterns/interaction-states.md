# 交互状态 · Interaction States

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 持续选中态与 hover 分开定义；所有按钮保留独立键盘焦点环与禁用行为。避免将 ghost 类统一映射成 text。

来源：[usage.md · 第 55 行](../sources/color.txt)

> - 禁用使用 bg-muted + text-disabled，并在行为上禁止触发；必要的原因说明仍用 text-secondary。

来源：[usage.md · 第 38 行](../sources/color.txt)

> - 深色模式主按钮：默认 coral-500 → hover coral-600 → active coral-700，明度逐步降低。

来源：[usage.md · 第 64 行](../sources/color.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/lucide-theme.css:11](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:13](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:111](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:166](../../../src/styles/lucide-theme.css)
- [src/styles/demo4-ui.css:32](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:35](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:447](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:518](../../../src/styles/demo4-ui.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 2026-12-01 · PR #3 交互对齐

普通控件 hover 与持续选中背景采用 PR 最终值 #F7F7F9；文字、主按钮、搜索与卡片分别使用独立规则。深色模式沿用语义 bg-muted，禁用控件不触发 hover，键盘焦点不移除。仅适配交互，不修改页面布局和内容。

来源：[PR #3](https://github.com/zhangseraphina29-lab/swanlab-demo-b/pull/3)，head `7d38c25`；当前用户要求保留布局及内容。实现：[figma-system.css](../../../src/styles/figma-system.css) 最后交互层。
