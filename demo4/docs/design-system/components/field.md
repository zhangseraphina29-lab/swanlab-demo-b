# 表单项 · Form Field


2026-12-03：用户指定 UI New 为最新视觉依据。当前实现与适用范围见 [Figma 设计落地](../FIGMA-UI-NEW.md)，覆盖本文冲突的历史视觉规则。
[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

来源：用户于 2026-11-26 对账户设置「常规」页的批注。

- 移除邮箱展示及「地区设置」整块内容（账号国家、公开地区及保存按钮）。
- 原账户 ID 移入「个人资料」，名称为「用户名」；保留原有只读状态。
- 原「显示名称」字段名称改为「昵称」，沿用原编辑和保存行为。
- 不再保留空的「身份信息」模块。移除展示不清除已有邮箱或地区数据。

用户于 2026-11-27 指定：组织资料的输入框及简介框聚焦时使用 `1px solid #594DB9` 内描边（outline-offset 为 -1px），无外扩光晕，不改变布局或内容位置，与搜索框一致。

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
