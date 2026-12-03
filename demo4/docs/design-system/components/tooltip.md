# 提示气泡 · Tooltip

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 仅对图标按钮或截断信息使用 Tooltip。

来源：[demo4-motion-guidelines.md · 第 12 行](../sources/motion.txt)

> - 鼠标悬停约 500ms 后显示，键盘聚焦可立即显示。

来源：[demo4-motion-guidelines.md · 第 13 行](../sources/motion.txt)

> - 以淡入、轻微上移和缩放进入，约 160–220ms。

来源：[demo4-motion-guidelines.md · 第 14 行](../sources/motion.txt)

> - Tooltip 不产生布局位移，不覆盖触控目标；Hover 时不增加按钮阴影。

来源：[demo4-motion-guidelines.md · 第 15 行](../sources/motion.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:96](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:213](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:319](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:320](../../../src/styles/demo4-ui.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 2026-12-01 · 用户交互修订

成员管理标题的说明图标为不可点击的说明入口，hover／键盘聚焦显示「组织角色决定成员可执行的操作」及「角色与权限」文字按钮；仅文字按钮打开角色与权限抽屉，浮层支持移入和键盘聚焦。来源：本次用户要求。

## 2026-12-02 · 帮助操作

成员角色说明浮层中的「角色与权限」使用品牌紫色文字按钮，保留原抽屉入口和 hover／键盘交互。来源：用户批注。

项目管理「协作者」列标题使用现有 info 帮助图标，hover／聚焦提示「暂时保留已有协作者，不再支持新增，后续将移除此功能」。来源：2026-12-02 用户要求

表头帮助气泡使用 Popover 顶层、位于图标下方，避免被表格滚动容器裁切；支持 pointer hover、键盘聚焦与 Escape 关闭
