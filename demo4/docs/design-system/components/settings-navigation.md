# 设置导航 · Settings Navigation

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> | 组织设置导航 | 13px / 20px，与主侧栏一致；桌面宽 220px，与主侧栏展开宽度一致 |

来源：[demo4-UI规则.md · 第 21 行](../sources/ui.txt)

> - 设置导航字号 13px，与主侧栏一致；覆盖此前 12px 要求，其他字号保持。

来源：[demo4-UI规则.md · 第 73 行](../sources/ui.txt)

> - 组织设置侧栏固定，不跟随右侧内容滚动，不参与页面或 Tab 动效；移动端沿用横向换行布局。

来源：[demo4-UI规则.md · 第 48 行](../sources/ui.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:42](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:43](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:383](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:443](../../../src/styles/demo4-ui.css)
- [src/styles/lucide-theme.css:23](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:32](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:121](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:134](../../../src/styles/lucide-theme.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

用户于 2026-11-25 通过：组织管理导航在成员管理下方新增「权限组」，列表和组详情保持相同导航选中状态。详见[权限组](../patterns/permission-group.md)。

用户于 2026-11-26 要求将「用量与账单」拆为同级「用量」「账单」，后者沿用现有仅 Owner 可见权限。详见[用量](../patterns/usage.md)和[账单](../patterns/billing.md)。

## 2026-12-02 · 导航单列

来源：用户批注。组织设置导航标题位于菜单上方，菜单始终纵向单列；窄屏不将标题与菜单排成两栏，不改变导航与右侧内容的既有页面结构。
