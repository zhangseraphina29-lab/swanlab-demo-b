# 顶栏 · Header

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 全局搜索、FREE 标签及右侧资源图标使用同一 border token、1px 描边；FREE 透明底。

来源：[demo4-UI规则.md · 第 74 行](../sources/ui.txt)

> - 基线社区、官方文档等图标 hover 底色浅红，原有边框、圆角及图标色不变，不加阴影。

来源：[demo4-UI规则.md · 第 40 行](../sources/ui.txt)

> - 账号头像 hover 不增加描边或外圈；保留键盘焦点提示。账号菜单只显示实际 ID，不显示 ID: account: 前缀。

来源：[demo4-UI规则.md · 第 41 行](../sources/ui.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:48](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:161](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:587](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:649](../../../src/styles/demo4-ui.css)
- [src/styles/linear.css:16](../../../src/styles/linear.css)
- [src/styles/linear.css:31](../../../src/styles/linear.css)
- [src/styles/linear.css:166](../../../src/styles/linear.css)
- [src/styles/linear.css:173](../../../src/styles/linear.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)


## 2026-12-01 · Figma 同步

共享顶栏高 53px、内边距 12px 16px。Logo 20px，组织字母头像 22px、FREE/TEAM 10px，面包屑 14px。全局搜索 155×28px、12px 字；资源按钮和账号头像 28px。组织切换与账号菜单继续使用现有 popover、焦点和操作逻辑。

来源：[Figma 页面与组件规范](../reference/figma-858.md)。实现：[figma-system.css](../../../src/styles/figma-system.css)。
