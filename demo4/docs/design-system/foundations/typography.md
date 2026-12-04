# 字体与文字样式 · Typography

2026-12-03 重新核对 Figma 属性：页面标题为苹方 22px/31px，卡片标题为苹方 Semibold 16px/22px，说明为 Regular 14px/20px、#61688D，覆盖此前估测实现。

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> 其他正文、菜单、表单、标题字号沿用原组件 CSS。不得把表单输入、说明文字及菜单项一律改成工具栏的 12px。

来源：[demo4-UI规则.md · 第 24 行](../sources/ui.txt)

> - 字号差异先检查 CSS 继承、选择器覆盖及缓存，禁止用全局 button/span/font-size 覆盖解决。

来源：[demo4-UI规则.md · 第 9 行](../sources/ui.txt)

> - 未要求修改的字号、行高、字重、尺寸、布局、文案和功能保持原状。改配色、动效或图标不得顺带改字号。

来源：[demo4-UI规则.md · 第 8 行](../sources/ui.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:24](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:43](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:167](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:215](../../../src/styles/demo4-ui.css)
- [src/styles/linear.css:6](../../../src/styles/linear.css)
- [src/styles/linear.css:157](../../../src/styles/linear.css)
- [src/styles/pricing.css:8](../../../src/styles/pricing.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)


## 2026-12-01 · Figma 同步

Figma 中文使用 PingFang SC，英文字体跟随同一字体栈。项目页标题 22px/600，组织名 24px/600，最近更新及协作标题 20px/500，创建标题 18px/600；表单与项目正文 14px，工具栏和菜单 12px，范围徽标 10px，统计数字 42px。不同层级分别设置，不能全局统一字号。

来源：[Figma 页面与组件规范](../reference/figma-858.md)。实现：[figma-system.css](../../../src/styles/figma-system.css)。

## 2026-12-01 · 短文案

用户要求：短文案不显示结尾句号。按钮、标签、单句短提示和轻提示去除末尾中文句号，连续多句说明保留必要标点。实现兼容层只处理不超过 60 字且仅含一个末尾中文句号的显示文本；输入内容、代码与长说明不做处理。

## 2026-12-04 · 数字统一使用 Inter

用户要求界面所有数字改为 Inter。加载仓库本地 Inter 可变字体，并以 `Inter Numerals` 字体名限定 Unicode U+0030–0039；正文、标题、表单和等宽字体栈均将其置于首位。只有 0–9 数字使用 Inter，中文与其他文字保留原字体回退；字号、字重、行高保持原值。字体从源码 assets 打包，不依赖外部字体服务。
