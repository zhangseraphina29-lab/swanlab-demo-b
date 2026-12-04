# 图标 · Iconography

2026-12-03 按 Figma 属性及用户批注：顶部资源入口为 28px 圆形描边按钮及 16px 图标，左下角看板入口改为紫色头部齿轮轮廓。

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 图标统一 QingIcon 对应语义的线性图标、1.5px 线宽；升级按钮使用指定四芒星 SVG，当前为 outline 样式。

来源：[demo4-UI规则.md · 第 42 行](../sources/ui.txt)

> - 基线社区、官方文档等图标 hover 底色浅红，原有边框、圆角及图标色不变，不加阴影。

来源：[demo4-UI规则.md · 第 40 行](../sources/ui.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [QingIcon 本地路径定义：src/icons.js](../../../src/icons.js)
- [QingIcon 笔画与局部覆盖：src/styles/demo4-ui.css](../../../src/styles/demo4-ui.css)
- [src/styles/foundations.css:54](../../../src/styles/foundations.css)
- [src/styles/foundations.css:57](../../../src/styles/foundations.css)
- [src/styles/foundations.css:134](../../../src/styles/foundations.css)
- [src/styles/foundations.css:151](../../../src/styles/foundations.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 2026-12-02 · Figma 图标优先

来源：用户要求图标严格遵循设计稿。设计稿已有对应资产的图标使用本地原始 SVG 导出文件，通过共享 renderIcon 输出，CSS mask 继承语义前景色；按原始画布比例保留图形尺寸，复用既有控件的方向、状态和布局。覆盖下拉箭头、搜索、快捷入口、侧栏、列表切换、新建、更多、勾选、实验及成员等 22 项。资产映射见 icons.js 的 figmaIcons，来源节点 858:1420 和 858:240。设计稿未提供对应资产的其他操作图标暂保留现有图标，不把这些项目记录为已完成设计稿核对。

## 2026-12-03 · 生产构建资源路径

Figma 蒙版图标以页面 baseURI 解析为绝对地址再传入 CSS 变量，避免构建后相对路径按 CSS 文件目录解析为 assets/assets。保留原设计稿 SVG 和尺寸比例，不替换图标形状
