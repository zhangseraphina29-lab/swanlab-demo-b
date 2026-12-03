# 表单项 · Form Field


2026-12-03：用户指定 UI New 为最新视觉依据。当前实现与适用范围见 [Figma 设计落地](../FIGMA-UI-NEW.md)，覆盖本文冲突的历史视觉规则。
[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

来源：用户于 2026-11-26 对账户设置「常规」页的批注。

- 移除邮箱展示及「地区设置」整块内容（账号国家、公开地区及保存按钮）。
- 原账户 ID 移入「个人资料」，名称为「用户名」；保留原有只读状态。
- 原「显示名称」字段名称改为「昵称」，沿用原编辑和保存行为。
- 不再保留空的「身份信息」模块。移除展示不清除已有邮箱或地区数据。

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/foundations.css:21](../../../src/styles/foundations.css)
- [src/styles/foundations.css:128](../../../src/styles/foundations.css)
- [src/styles/foundations.css:145](../../../src/styles/foundations.css)
- [src/styles/foundations.css:151](../../../src/styles/foundations.css)
- [src/styles/demo4-ui.css:103](../../../src/styles/demo4-ui.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

2026-11-27 用户确认：用户名不可编辑；实现使用 readonly、disabled 和 aria-readonly，保存资料不写入用户名。

2026-11-27 开发者设置：SDK 默认值移除默认组织字段，仅保留新建项目可见范围。每个 API Key 可选绑定一个当前有效成员所在的组织；新建时可不绑定，未绑定的已有 Key 提供绑定入口。确认前说明一旦绑定不可修改或解除；绑定后只展示组织名称及不可修改说明，不提供编辑入口。保存动作再次校验有效成员与未绑定状态。此原型仍是本地无效演示密钥，不接入真实 SDK 权限。

2026-11-27 API Key：密钥后紧跟显示/隐藏（眼睛）和复制图标按钮；显示按钮随状态切换图标、名称及 aria-pressed，两个按钮提供 title 和 aria-label。移除密钥后的「本地演示」后缀，保留区块的无效演示密钥说明。

2026-11-27 API Key 删除操作统一标为「删除」，确认框同步用词。绑定弹窗不渲染空错误框，仅失败时创建带 role="alert" 的错误提示。
