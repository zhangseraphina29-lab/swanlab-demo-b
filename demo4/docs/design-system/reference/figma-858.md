# Figma 页面与组件规范 · 2026-12-01

[返回目录](../README.md)

用户要求严格遵循这两个 section 的 UI，并提取共用规范应用于全局。本条目取代相关页面的历史布局与浅色配色；未提供的深色方案不推断为已确认规范。

## 对应页面与状态

Figma 文件：[Swanlab-design-system](https://www.figma.com/design/sJaxB2QZUNnceO1H7kfpWm/Swanlab-design-system)。

| 节点 | 对应原型 | 状态 |
| --- | --- | --- |
| 858:240 | 组织概览 | 管理者统计、成员协作、混合最近更新 |
| 858:483 | 组织概览 | 普通成员，无管理统计及协作卡 |
| 858:664 | 所有项目 | 卡片、折叠侧栏 |
| 858:886 | 所有项目 | 卡片、展开侧栏 |
| 858:1120 | 所有项目 | 表格视图 |
| 858:1337 | 创建项目 | 居中双列表单 |
| 858:1420 | 所有项目 | 组织切换菜单 |
| 858:1674 | 所有项目 | 可见范围多选菜单 |
| 858:1912 | 所有项目 | 项目更多菜单 |
| 858:2149 | 所有项目 | 侧栏显示方式菜单 |
| 858:2396 | 所有项目 | 排序单选菜单 |
| 858:2637 | 所有项目 | 账号菜单 |

设计稿均为 1920×1080。内容宽 1373px，在折叠侧栏后的区域居中，起点 x=301、y=108；顶栏高 53px，侧栏宽 55px。展开侧栏宽 218px，以覆盖方式展开，内容位置保持不动。

## 已确认颜色与共享 Token

| 语义 | Figma 值 |
| --- | --- |
| bg-subtle／页面 | #FCFCFD |
| bg-canvas／卡片与菜单 | #FFFFFF |
| bg-muted／弱填充 | #F6F6F9 |
| border-subtle、border-control | #E3E9F2 |
| text-primary | #393650 |
| text-secondary | #61688D |
| text-disabled／弱说明 | #9593A4 |
| action-primary、brand-text | #6050D0 |
| border-accent | #C5BFF0 |
| activity-experiment／实验图标 | #2ACBA2 |

浅色系统统一通过现有语义变量及 d4/sb 别名供全局复用；历史两套 Fireworks 浅色基础色被新稿覆盖。深色仍使用既有主题映射。hover/active 的品牌加深值属于实现选择，稿件未单独定义。

字体采用 PingFang SC，回退系统字体与 Noto Sans SC。组织标题 24px，项目页标题 22px，模块标题 20px，创建标题 18px，表单与项目正文 14px，工具栏/菜单 12px，范围徽标 10px，统计值 42px。参考稿部分同类卡片标题存在 14/16px 差异，原型统一使用 14px，避免同层级随内容变化。

## 共用组件

复用现有 `DashboardLayout`、`OrganizationOverviewStats`、单选菜单、多选筛选、项目卡片和表单逻辑。没有导入生成的绝对定位 React 页面作为运行页面。

- 标准按钮 32px 高、4px 圆角、14px；工具栏使用紧凑规格。
- 输入 34px 高、4px 圆角、14px；搜索 30px 高、12px。
- 菜单 4px 圆角、8px 内边距；行 32px 高。
- 项目卡片 217px 高、20px 内边距、24px 网格间距、4px 圆角；边框 0.5px。
- 卡片和菜单轻阴影：0 8px 12px rgba(122,120,154,.06)，0 1px 4px 同色。
- 顶栏、侧栏、头像、徽标与表格规格见对应组件文档。

## 交互保留与适配

原型数据、成员角色、付费能力、归档权限、项目校验与授权逻辑保留。原型数据数量和更新时间不强制改成截图中的样例值。创建页默认展示四个字段，指定成员范围继续使用既有授权编辑。项目标签仍参与搜索，卡片不再展示标签区；卡片不再提供置顶入口。

最近更新用单列混合列表，筛选菜单同时保留“优先展示我参与的”偏好。统计条刷新入口在 hover/focus 时可见，保留之前用户要求的刷新能力。

响应式实现：1200px 以下项目两列；900px 以下概览协作卡移至主区下方、工具栏换行；600px 以下项目单列、创建表单上下排列。该适配用于窄屏可用性，非 Figma 原稿中的断点定义。

## 来源与实现

- 原始节点导出：[frame-240.jsx](../../../design-reference/figma-858/frame-240.jsx)（其余同目录 12 帧）。这些是只读参考，不在构建入口导入。
- 导出资源保存在 `public/assets/figma-858/`，不用临时 Figma URL。统计实验图标直接使用原稿 SVG；种子用户缺少自有头像时使用导出样例头像。
- [共享样式与 Token](../../../src/styles/figma-system.css)，在 index.css 最后导入。
- [布局组件](../../../src/components/DashboardLayout.jsx)、[统计组件](../../../src/components/OrganizationOverviewStats.jsx)、[页面与事件](../../../src/controller.js)。

## 验证记录

- `npm test`：72 项测试通过。
- `npm run build`：通过；仍有原有 bundle 大小提示（主 JS 约 526KB）。
- `docs:sync` 与 `docs:check`：通过。
- 浏览器核对 1920×1080 与 867×702；核对概览坐标、项目三列/两列、创建表单、菜单、范围筛选即时更新、关闭和保留勾选、表格切换、取消创建及账户设置。
- [概览截图](../../../design-reference/figma-858/verification/overview.jpg)、[项目截图](../../../design-reference/figma-858/verification/projects.jpg)、[创建截图](../../../design-reference/figma-858/verification/create-project.jpg)。
- 未新增后端接口；本地 demo 仍使用原有演示数据。
