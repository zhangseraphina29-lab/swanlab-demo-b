# 单选选择器 · Select

2026-12-03 修正创建项目可见范围：选中对号固定在右侧，与首行标签对齐；不再使用左侧圆形伪元素。

[返回总目录](../README.md) · [规则来源与取舍](../reference/rule-sources.md)

## 已确定规则

> | 排序菜单选项 | 13px / 20px，字重 450 |

来源：[demo4-UI规则.md · 第 18 行](../sources/ui.txt)

> - 单选排序菜单的文字及线性选择图标使用 text-primary，选中与 hover 使用 bg-muted，不使用红色。

来源：[demo4-UI规则.md · 第 32 行](../sources/ui.txt)

> - 单选菜单 Hover 使用浅色背景反馈，不缩放、不位移。

来源：[demo4-motion-guidelines.md · 第 24 行](../sources/motion.txt)

> - 单选菜单参考 https://reactbits.dev/c/micro/glide-select ，但文字不得位移或缩放，使用中性灰反馈。

来源：[demo4-motion-guidelines.md · 第 46 行](../sources/motion.txt)

## 其他样式与规格

## 其他使用规则

## 待补示例

## 代码定位（不作为规则确认依据）

- [src/styles/demo4-ui.css:51](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:53](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:632](../../../src/styles/demo4-ui.css)
- [src/styles/demo4-ui.css:636](../../../src/styles/demo4-ui.css)
- [src/styles/lucide-theme.css:23](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:24](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:146](../../../src/styles/lucide-theme.css)
- [src/styles/lucide-theme.css:149](../../../src/styles/lucide-theme.css)
- [业务模板与事件：controller.js](../../../src/controller.js)
- [按钮与导航装饰：demo4-ui.js](../../../src/demo4-ui.js)

## 语言偏好

用户于 2026-11-25 指定语言支持中文、英文、日语、俄语。实现记录：设置提供「简体中文 / English / 日本語 / Русский」，保存到账户语言偏好并回显。当前原型未实现全站翻译，选择语言仅保存偏好。

用户于 2026-11-25 指定：输入框、下拉选择器等控件默认边框调浅。实现记录：两套紫色主题的 border-control 浅色从 neutral-600 调整为 neutral-400；深色从 neutral-500 调整为 neutral-700，使轮廓在对应背景下更柔和。通过 fireworks-theme.css 覆盖语义映射，保留原始色阶；聚焦 focus-ring、错误 danger-text 保持独立。

## 2026-12-01 · PR #3 交互对齐

选项 hover 和选中背景为 #F7F7F9；保留当前右侧勾号、键盘、Escape 和轻关闭交互。默认虚线／生效实线规则继续保留，不引入 PR 的固定菜单宽度。

来源：[PR #3](https://github.com/zhangseraphina29-lab/swanlab-demo-b/pull/3)，head `7d38c25`；当前用户要求保留布局及内容。实现：[figma-system.css](../../../src/styles/figma-system.css) 最后交互层。

## 2026-12-02 · 扁平选择器与箭头

来源：用户批注。选择器移除默认与 hover 阴影，保留实体边框及聚焦提示，默认筛选虚线／生效实线不变。项目成员角色下拉的 Figma 箭头容器固定 14×14px，禁止被成员行拉伸，收起向下、展开向上。

## 2026-12-03 · 可见范围菜单

项目创建／管理的可见范围选项复用标准单选菜单：浅中性选中／悬停背景、正文标题与次要说明、右侧紫色勾号，移除左侧实心圆和紫色整行底。该控件按最新批注收起箭头向右、展开向下；其他选择器方向不变
