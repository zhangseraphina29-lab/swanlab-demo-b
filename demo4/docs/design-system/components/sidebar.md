# 侧边栏 · Sidebar

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 侧栏显示控制只显示对齐的图标，可选择固定展开、固定收起、hover 展开。

来源：[demo4-UI规则.md · 第 55 行](../sources/ui.txt)

> 主侧栏选中态灰色微调：使用 bg-muted 65% 与 bg-canvas 35% 的 sRGB 混合，比原选中底色更浅；文字保持 text-primary，hover 仍为 brand-soft。仅应用于主侧栏导航，不改变其他组件的中性灰。

来源：[demo4-UI规则.md · 第 78 行](../sources/ui.txt)

> - 幽灵按钮：hover 浅灰，不加下划线。主侧栏 hover 例外为浅红，静止选中为中性灰。

来源：[demo4-UI规则.md · 第 37 行](../sources/ui.txt)

> - 展开宽度变化约 100ms，文字淡入延迟约 60ms。

来源：[demo4-motion-guidelines.md · 第 34 行](../sources/motion.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:142](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:143](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:364](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:528](../../../src/styles/demo4-ui.css)
- [src/styles/lucide-theme.css:54](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:74](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:162](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:166](../../../src/styles/lucide-theme.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 超级管理员看板入口

用户于 2026-11-26 要求替换底部「查看用量」为「超级管理员看板」；正式使用范围为私有化部署，demo 仅展示入口按钮。当前 `VITE_DEPLOYMENT_MODE` 默认为 `demo`，`private` 同样展示，其他值隐藏；沿用原用量可见权限及页面范围。点击只显示入口演示提示，未实现看板。收起侧栏时显示图标及可访问名称。

2026-11-27 用户修订：项目「删除」改为「归档」，原回收站命名为「归档」。有效 Owner、管理员、贡献者可见并恢复项目，查看者及冻结成员不可见或恢复；永久删除仅 Owner／管理员可执行，删除后不再保留。归档仍占存储，永久删除释放容量。权限组恢复沿用管理员权限。
