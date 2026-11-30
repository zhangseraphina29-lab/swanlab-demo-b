# 样式级联 · CSS Cascade

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 用户最新明确要求优先；同一组件旧要求冲突时，以本文件最新规则为准。

来源：[demo4-UI规则.md · 第 7 行](../sources/ui.txt)

> - 字号差异先检查 CSS 继承、选择器覆盖及缓存，禁止用全局 button/span/font-size 覆盖解决。

来源：[demo4-UI规则.md · 第 9 行](../sources/ui.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:4](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:12](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:42](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:215](../../../src/styles/demo4-ui.css)
- [src/styles/lucide-theme.css:3](../../../src/styles/lucide-theme.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

账户设置使用独立的单列 shell；组织侧栏展开模式的双列规则必须排除 `.account-shell`，避免账户内容区被挤压为零宽。来源：`src/styles/demo4-ui.css` 与 `src/styles/supabase.css`。
