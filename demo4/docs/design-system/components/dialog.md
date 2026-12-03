# 对话框 · Dialog

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> - 遮罩淡入，避免强烈模糊和突兀跳变。

来源：[demo4-motion-guidelines.md · 第 20 行](../sources/motion.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:85](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:86](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:504](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:509](../../../src/styles/demo4-ui.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 2026-12-01 · 简化分隔

用户要求：弹窗不使用多余分割线。当前对话框标题区、内容区、底部操作区取消边框与分割阴影，通过间距区分层级。邀请成员窗口先选择组织身份，再点击「生成邀请链接」；修改身份后清除上一条链接的展示，需重新生成。链接沿用两小时有效期，管理员身份邀请仅 Owner 可操作。
