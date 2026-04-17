---
last_updated: 2026-04-16
status: active          # active | deprecated | draft
owner: @hujin
---

# 模块边界与依赖规则

## 分层约定

- `app` 层：应用入口、全局 Provider 组装。
- `pages` 层：页面级容器与路由编排。
- `features` 层：业务功能模块，包含状态与交互逻辑。
- `shared` 层：通用组件、工具函数、常量与类型。

## 依赖方向

仅允许从上层依赖下层：

`app -> pages -> features -> shared`

禁止反向依赖与横向绕层依赖（例如 `shared` 依赖 `features`）。

## 状态管理边界

- 每个业务域优先维护自己的 slice。
- 跨域共享状态需先评估，避免创建“全局巨型 slice”。
- 组件通过 selector 读取状态，避免直接耦合 store 结构。

## 横切关注点

- 日志、错误处理、埋点等横切能力放入 `shared` 或专用基础模块。
- 禁止在业务组件中散落 `console.log`，应使用结构化日志能力。
