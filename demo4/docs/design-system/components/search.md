# 搜索框 · Search

2026-12-03 后续修正：共用 `.search` 外框承载边框、hover 与 1px 紫色聚焦；内部 input 始终无边框、无 outline、透明底。设置搜索框高度 32px，项目工具栏保持 30px；图标垂直居中。修复混合 ID 的 `:is()` 选择器优先级造成的内层描边覆盖。

2026-12-03 修正全局搜索聚焦：只有 command-search 外容器显示 1px #594DB9 内描边，内部 input 不显示 outline、border 或阴影，避免双层焦点框。

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

- 权限组搜索沿用统一工具栏搜索样式：图标和输入区共用一层边框与聚焦框。来源：用户于 2026-11-25 页面批注。

> | 工具栏搜索、筛选、排序触发器、按钮 | 26px 高；触发器 12px / 16px |

来源：[demo4-UI规则.md · 第 17 行](../sources/ui.txt)

> | 全局搜索 | 30px 高、桌面宽 144px、13px 字号；窄屏沿用图标模式 |

来源：[demo4-UI规则.md · 第 19 行](../sources/ui.txt)

> - 全局搜索聚焦框包住搜索图标与输入区，只保留一层框；输入透明底、占位文字浅。

来源：[demo4-UI规则.md · 第 56 行](../sources/ui.txt)

> - 全局搜索、FREE 标签及右侧资源图标使用同一 border token、1px 描边；FREE 透明底。

来源：[demo4-UI规则.md · 第 74 行](../sources/ui.txt)

权限组编辑页右侧成员/项目面板各有独立搜索，沿用工具栏单层边框样式。搜索过滤当前选择列表，已配置项显示勾选；左侧已配置摘要始终保留。来源：用户于 2026-11-26 要求。

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:53](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:59](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:137](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:310](../../../src/styles/demo4-ui.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 2026-12-01 · PR #3 交互对齐

默认边框引用 border-subtle；hover 仅加深边框，保持现有容器底色。聚焦使用内贴 1px #594DB9 outline，不改变实体边框宽度和内容位置；内层 input 透明底、不重复聚焦描边。

来源：[PR #3](https://github.com/zhangseraphina29-lab/swanlab-demo-b/pull/3)，head `7d38c25`；当前用户要求保留布局及内容。实现：[figma-system.css](../../../src/styles/figma-system.css) 最后交互层。

## 2026-12-02 · 项目搜索图标对齐

来源：用户批注。所有项目搜索框中，导出的 Figma 图标绝对定位于容器左侧 10px、垂直中心，14×14px；图标中心与输入区域中心一致，保留输入框宽度与内边距。

## 2026-12-02 · 管理页搜索修复

来源：用户批注。自定义角色和项目管理搜索统一为单层容器边框，30px 高；内部输入透明、无边框与阴影。Figma 图标绝对定位于左侧 10px、垂直中心，避免通用图标样式改回相对定位。项目管理宽屏搜索与筛选并排；1100px 及以下搜索占首行，三项筛选在下一行等宽排列。

## 2026-12-02 · 添加抽屉搜索

来源：用户批注。自定义角色的添加成员、添加项目抽屉复用单层搜索边框，容器固定 30px 高且不参与纵向拉伸；输入撑满容器，图标固定 14px 并垂直居中，聚焦框只显示一层。
