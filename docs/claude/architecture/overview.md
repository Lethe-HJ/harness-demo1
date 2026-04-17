---
last_updated: 2026-04-16
status: active          # active | deprecated | draft
owner: @hujin
---

# 系统架构总览

## 技术栈

- 前端框架：React 19
- 构建工具：Vite
- 语言：TypeScript
- 状态管理：Redux Toolkit + react-redux

## 目录分层

- `src/main.tsx`：应用入口，负责挂载根组件。
- `src/App.tsx`：页面根组件，组织页面结构与全局布局。
- `src/store/`：Redux store、slice 与状态相关逻辑。
- `public/`：静态资源目录（favicon、图标等）。
- `docs/`：项目文档目录（架构、规范、计划、参考资料）。

## 运行时流程

1. 浏览器加载 Vite 打包产物。
2. `main.tsx` 在 `React.StrictMode` 下渲染 `App`。
3. 通过 `Provider` 注入 Redux store。
4. 页面组件消费状态并响应用户交互。

## 设计目标

- 保持模块边界清晰，避免跨层依赖。
- 通过类型系统提升可维护性与重构安全。
- 使用统一编码规范与测试规范保障质量。
