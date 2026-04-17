---
last_updated: 2026-04-16
status: active          # active | deprecated | draft
owner: @hujin
---

# 编码规范

## 语言与类型

- 新代码默认使用 TypeScript。
- 对外暴露的函数、组件 props、返回值保持明确类型。
- 避免滥用 `any`，确需使用时需注明原因。

## 组件与文件

- 单文件不超过 300 行，超出时拆分为子组件或 hooks。
- 组件命名使用 PascalCase，hooks 使用 `useXxx`。
- 优先函数式组件与组合式抽象，减少重复逻辑。

## 状态与副作用

- 业务状态优先放入 Redux Toolkit slice。
- 页面局部且短生命周期状态使用组件内 state。
- 副作用集中在 thunk 或自定义 hook，避免分散在视图层。

## 日志与错误处理

- 禁止使用 `console.log`。
- 使用结构化日志字段（event、module、context、errorCode）。
- 明确区分用户可见错误与开发诊断错误。

## 代码质量

- 提交前至少执行：`npm run lint` 与 `npm run build`。
- 遵循仓库格式化规则（oxfmt）。


# 规范总览

本目录收录项目编码与工程规范，可按需跳转：

| 文档                                     | 说明         |
| ---------------------------------------- | ------------ |
| [naming.md](./naming.md)                 | 命名规范     |
| [error-handling.md](./error-handling.md) | 错误处理规范 |
| [testing.md](./testing.md)               | 测试规范     |
| [logging.md](./logging.md)               | 日志规范     |
