# 卡片 · Card

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 卡片信息层级大改已撤回，不重新引入 22–24px 大标题方案。

来源：[demo4-UI规则.md · 第 11 行](../sources/ui.txt)

> - 项目卡片保留信息；去掉底部分割线与 hover 顶部粗红线。更多按钮不旋转，交互反馈限制在按钮边界内。

来源：[demo4-UI规则.md · 第 49 行](../sources/ui.txt)

> - 置顶/取消置顶后卡片不移动；更多菜单距省略号 4px，首次显示前完成定位，不闪到远处，不遮挡主要内容。

来源：[demo4-UI规则.md · 第 50 行](../sources/ui.txt)

> - 组织名 hover 下划线；项目名称 hover 无下划线，各页面项目卡片保持一致。

来源：[demo4-UI规则.md · 第 43 行](../sources/ui.txt)

组织概览的管理卡片见[组织概览](../patterns/organization-overview.md)，与项目内容卡片分开维护。

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:81](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:91](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:640](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:645](../../../src/styles/demo4-ui.css)
- [src/styles/foundations.css:51](../../../src/styles/foundations.css)
- [src/styles/foundations.css:54](../../../src/styles/foundations.css)
- [src/styles/foundations.css:134](../../../src/styles/foundations.css)
- [src/styles/foundations.css:136](../../../src/styles/foundations.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 2026-11-27 用户修订

个人主页「参与的组织」每行按内容自然撑高，组织名称和角色分两行显示，不继承普通按钮的固定高度。


## 2026-12-01 · Figma 同步

所有项目：三列 442×217px（1920px 稿件）、间距 24px、内边距 20px、4px 圆角、0.5px 弱边框；阴影 0 8px 12px rgba(122,120,154,.06) 与 0 1px 4px 同色。标题右侧范围徽标、右上更多；说明 14px/20px、距标题 26px；底部实验数量及更新时间/头像。原卡片标签区与置顶按钮从此布局移除。

来源：[Figma 页面与组件规范](../reference/figma-858.md)。实现：[figma-system.css](../../../src/styles/figma-system.css)。

## 2026-12-01 · PR #3 交互对齐

项目卡片 hover 保留当前底色，以 border-accent 边框反馈；保持当前无位移行为，不引入旧版上浮、标签位置或头像尺寸调整。

来源：[PR #3](https://github.com/zhangseraphina29-lab/swanlab-demo-b/pull/3)，head `7d38c25`；当前用户要求保留布局及内容。实现：[figma-system.css](../../../src/styles/figma-system.css) 最后交互层。


## 2026-12-02 · 最新用户批注

项目卡片 hover 或键盘聚焦显示置顶钉子，已置顶时持续显示；点击置顶后移动至所有未置顶项目之前，取消后恢复当前排序。此规则覆盖历史“不移动”规则。
