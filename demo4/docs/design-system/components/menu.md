# 操作菜单 · Menu

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 危险操作（包括操作菜单里的删除）用 danger-text 红字，不能被 ghost/text 普通文字色覆盖。

来源：[demo4-UI规则.md · 第 38 行](../sources/ui.txt)

> - 账号头像 hover 不增加描边或外圈；保留键盘焦点提示。账号菜单只显示实际 ID，不显示 ID: account: 前缀。

来源：[demo4-UI规则.md · 第 41 行](../sources/ui.txt)

> - 账号菜单使用轻微下移、缩放和淡入，约 180ms。

来源：[demo4-motion-guidelines.md · 第 19 行](../sources/motion.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:81](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:111](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:640](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:645](../../../src/styles/demo4-ui.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)


## 2026-12-01 · Figma 同步

共用菜单白底、0.5px border-subtle、4px 圆角、8px 内边距及轻紫灰阴影；项目操作项 12px、32px 高。账号菜单 259px；组织切换 262px。已选排序项显示右侧勾号，支持键盘选择、Escape 和轻关闭。

来源：[Figma 页面与组件规范](../reference/figma-858.md)。实现：[figma-system.css](../../../src/styles/figma-system.css)。

## 2026-12-01 · PR #3 交互对齐

菜单项 hover 使用 #F7F7F9，不增加可见边框或阴影；危险操作保留红字。保持现有菜单大小、间距、位置及焦点提示。

来源：[PR #3](https://github.com/zhangseraphina29-lab/swanlab-demo-b/pull/3)，head `7d38c25`；当前用户要求保留布局及内容。实现：[figma-system.css](../../../src/styles/figma-system.css) 最后交互层。
