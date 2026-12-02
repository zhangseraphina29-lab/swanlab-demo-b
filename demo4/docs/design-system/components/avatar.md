# 头像 · Avatar

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 账号头像 hover 不增加描边或外圈；保留键盘焦点提示。账号菜单只显示实际 ID，不显示 ID: account: 前缀。

来源：[demo4-UI规则.md · 第 41 行](../sources/ui.txt)

> - 登录页全屏左右结构、左侧交互粒子，保留现有文案；不恢复暂停按钮和演示说明。创建流程头像始终可点击。

来源：[demo4-UI规则.md · 第 57 行](../sources/ui.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/lucide-theme.css:85](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:86](../../../src/styles/lucide-theme.css)
- [src/styles/foundations.css:48](../../../src/styles/foundations.css)
- [src/styles/foundations.css:121](../../../src/styles/foundations.css)
- [src/styles/foundations.css:125](../../../src/styles/foundations.css)
- [src/styles/foundations.css:143](../../../src/styles/foundations.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 用户悬浮卡片

来源：用户 2026-11-27 要求。

- 成员列表、成员详情、最近更新及项目更新人支持悬浮卡片；组织头像和身份不明的更新人不显示用户卡片。右上角账户头像不展示用户悬浮卡片，保留点击打开账户菜单（用户后续修订）。
- 展示头像、显示名称、@用户名、当前组织角色（Owner／管理员／贡献者／查看者）。没有单独用户名时沿用实际账号 ID；无当前组织成员身份时不虚构角色。
- 已冻结成员明确显示「已冻结」标签，正常状态不显示。
- 「查看个人主页」进入对应用户的主页，查看他人时不出现修改自己资料的入口。
- 鼠标可从头像移入卡片操作；离开后延迟关闭。键盘聚焦头像可打开、Tab 可进入入口，Escape 关闭。浮层使用原生 Popover 顶层并约束在视口内，避免被列表与抽屉裁切。
- 浏览器验证：最近更新的陈雨头像展示 @u1 与管理员角色，点击入口正确进入陈雨个人主页。

实现：[用户卡片](../../../src/user-hover-card.js)、[页面与身份数据](../../../src/controller.js)。

## 2026-12-01 · 自定义角色成员

项目管理抽屉中，已勾选自定义角色的头像区域最多显示 6 位成员；超过 6 位追加省略号。悬停或键盘聚焦头像区域显示全部成员姓名、用户名，冻结成员带状态说明。无头像使用圆形姓名缩写。此区域用于查看名单，不替代授权勾选

## 2026-12-02 · 默认头像固定

来源：用户本次要求。默认头像取昵称的第一个 Unicode 字符，初始化时保存到 profile.avatarInitial；修改昵称后保留该字，刷新和资料保存不重新生成。历史账号首次迁移时按当前昵称初始化。账户入口、个人主页、成员列表、最近更新、自定义角色和悬浮卡片共用该值；保留用户主动上传的头像，不再用 Figma 示例照片替代默认头像。实现：avatar.js、model.js、controller.js、permission-groups-ui.js 与 user-hover-card.js。


## 2026-12-02 · 页面批注修订

来源：用户本次浏览器批注。自定义角色卡片头像统一为 28px 圆形、12px 字号与轻边框，间隔 4px，不相互遮盖。最多展示 5 位头像，更多成员显示省略号，悬停或聚焦可读完整名单。
