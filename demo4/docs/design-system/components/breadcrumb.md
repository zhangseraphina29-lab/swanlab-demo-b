# 面包屑 · Breadcrumb

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

- 权限组当前名称使用与其他页面一致的当前项文字样式，分隔符单独显示。来源：用户于 2026-11-25 页面批注。

用户于 2026-11-25 指定：面包屑统一显示在顶部导航栏，权限组新建及详情内容区不再重复显示；顶部「权限组」可返回列表，当前项为新建权限组或组名称。

> - 组织名 hover 下划线；项目名称 hover 无下划线，各页面项目卡片保持一致。

来源：[demo4-UI规则.md · 第 43 行](../sources/ui.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:167](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:236](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:316](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:317](../../../src/styles/demo4-ui.css)
- [src/styles/linear.css:16](../../../src/styles/linear.css)
- [src/styles/linear.css:33](../../../src/styles/linear.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 2026-12-02 · 顶栏精简

顶栏组织名称旁不展示部署类型标签（私有化／公网免费版）；数据集仍在验证面板切换。组织概览页只保留组织名称及切换入口，不追加分隔符和「组织概览」当前项；其他页面保留对应面包屑。来源：用户页面批注。

## 2026-12-03 · 移除环境标识

用户确认「组织标识」指私有化／公网免费版等环境标签。产品页面及创建流程不展示此类标签，保留组织头像、名称和切换入口；验证面板仍保留数据集选择
