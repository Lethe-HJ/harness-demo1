# React + TypeScript + Vite (Oxc Toolchain)

项目默认使用 Oxc 全套开发工具链：

- 代码检查：`oxlint`
- 代码格式化：`oxfmt`
- React 编译链路：`@vitejs/plugin-react`（基于 Oxc）

## 常用命令

- `npm run dev`：启动开发服务器（HMR）
- `npm run build`：TypeScript 构建 + Vite 打包
- `npm run lint`：运行 `oxlint`
- `npm run lint:fix`：自动修复可修复的 lint 问题
- `npm run format`：运行 `oxfmt` 就地格式化
- `npm run format:check`：检查格式是否符合 `oxfmt`
- `npm run check`：完整校验（lint + format:check + build）
- `npm run preview`：本地预览生产构建

## 相关配置

- `/.oxlintrc.json`：`oxlint` 规则配置
- `/package.json`：脚本入口与工具链命令
