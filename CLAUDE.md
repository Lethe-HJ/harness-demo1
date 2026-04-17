# CLAUDE.md

本文件为 Claude Code（claude.ai/code）在本仓库中协作开发时提供指引。

## 项目概览

这个是一个实验性质的react项目, 主要用于探索harness engineering实践

技术栈如下:

1. 语言: TypeScript
2. web前端框架: React 19
3. 包管理工具: pnpm
4. 打包与构建: Vite
5. 状态管理: Redux Toolkit
6. 格式化与lint: oxfmt与oxlint
7. 单元测试: vitest
8. 端到端测试: playwright

## 快速导航

| 你想做什么             | 去哪里看                               |
| ---------------------- | -------------------------------------- |
| 了解系统架构           | docs/claude/architecture/overview.md   |
| 了解模块边界和依赖规则 | docs/claude/architecture/boundaries.md |
| 了解编码规范           | docs/claude/conventions/README.md      |
| 了解当前迭代任务       | docs/claude/plans/current-sprint.md    |
| 了解 API 规范          | docs/claude/reference/api-spec.yaml    |
| 了解 Commit 规范          | docs/claude/reference/commit-spec.md    |
| 了解错误码             | docs/claude/reference/error-codes.md   |
| 了解测试规范           | docs/claude/conventions/testing.md     |

## 常用命令

- `npm run dev` — 启动开发服务器，支持 HMR（热模块替换）
- `npm run build` — 运行 TypeScript 编译并构建生产环境产物
- `npm run lint` — 对所有文件运行 oxlint
- `npm run format` — 使用 oxfmt（Oxc 格式化器）就地格式化代码
- `npm run format:check` — 检查格式是否符合 oxfmt（常用于 CI）
- `npm run preview` — 在本地预览生产构建结果

## 架构说明

入口为 `src/main.tsx`，在严格模式下渲染 `App` 组件。状态管理依赖 Redux Toolkit（依赖项中的 `@reduxjs/toolkit` 与 `react-redux`）。公共资源（如 SVG 图标、favicon）位于 `public/` 目录。

## 硬性规则

1. 依赖方向
2. 横切关注点
3. 单文件不超过 300 行
4. 新增代码必须有对应单元测试
5. 使用结构化日志，禁止 console.log
6. 使用TypeScript，不是JavaScript

