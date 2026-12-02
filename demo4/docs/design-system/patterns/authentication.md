# 登录与注册界面 · Authentication

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 登录页全屏左右结构、左侧交互粒子，保留现有文案；不恢复暂停按钮和演示说明。创建流程头像始终可点击。

来源：[demo4-UI规则.md · 第 57 行](../sources/ui.txt)

> - 看看案例参考 https://transitions.dev/detail.html?t=learn-more-hover ；登录文案参考 https://pro.reactbits.dev/docs/components/ghost-type ，保留现有文案与静止前缀。

来源：[demo4-motion-guidelines.md · 第 47 行](../sources/motion.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/auth.css:1](../../../src/styles/auth.css)
- [src/styles/auth.css:2](../../../src/styles/auth.css)
- [src/styles/auth.css:53](../../../src/styles/auth.css)
- [src/styles/auth.css:54](../../../src/styles/auth.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 2026-12-01 · 注册体验

验证面板可直接进入注册流程，支持空表单与有数据表单切换；提交新邮箱后沿用创建或加入组织引导，创建组织不再选择套餐。面板持续可用并提供返回演示组织入口。

## 2026-12-02 · 私有化登录与语言

来源：用户参考截图和本次要求。私有化使用居中用户名、密码表单，提供 Github、KeyCloak-Test、Arui-Saml2、Arui-Oidc 登录入口。SSO 仅演示授权和返回组织流程，不连接真实身份提供方。登录页顶部显示案例、资源、集成、文档，右侧提供中英俄日切换；私有化登录表单、导航和授权操作同步切换语言。公网保留原注册流程。

## 登录后选择组织

普通登录和演示 SSO 授权成功后，存在多个有效组织时先展示「选择组织」，点击组织行进入对应组织概览；只有一个有效组织时直接进入。冻结身份不参与组织选择，未加入组织的注册用户沿用创建／加入引导。邀请链接登录保留原邀请上下文，不转到组织选择。来源：用户最新要求
