# 操作菜单 · Menu


2026-12-03：用户指定 UI New 为最新视觉依据。当前实现与适用范围见 [Figma 设计落地](../FIGMA-UI-NEW.md)，覆盖本文冲突的历史视觉规则。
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

## 2026-12-02 · 仅箭头旋转

来源：用户批注。可展开控件的旋转只作用于 chevron 图标，更多菜单的三个点在点击、展开后保持方向；项目管理菜单复用此规则。

## 2026-12-02 · 语言入口

用户要求：登录后账号菜单提供简体中文、English、Русский、日本語选择，与登录前的语言入口共享偏好并持久保存；当前业务页面保留中文，不代表全站翻译已完成。

## 2026-12-02 · 设置下方的语言行

来源：用户批注。账号菜单在设置下方以单行「语言＋当前语言下拉框」呈现四语言入口，替代常驻四个语言按钮；选择后保存偏好，保留账号菜单打开状态。

## 2026-12-02 · 账号菜单文字层级

来源：用户反馈字号字色混乱。菜单设置、语言标签及选项、主题选项统一 13px／20px、常规字重和主文字色；显示名称 14px／600，用户名 12px／18px、次级文字色。图标统一 14px、次级文字色，选中主题用品牌紫，退出登录沿用危险文字色。主题标签统一为「系统／浅色／深色」。仅作用于账号菜单，不修改其他页面文字层级。

## 2026-12-02 · 语言与主题下拉统一

来源：用户要求。账号菜单语言、主题均使用同一单行布局和选择器，左标签右当前值。主题提供跟随系统、浅色、深色，选择立即应用并保存，菜单保持打开；注册账号菜单同样适用。替代此前主题三按钮布局，文字层级不变。
