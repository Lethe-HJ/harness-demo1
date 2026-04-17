# 布局组件设计方案

## 1. 目标

实现 Layout 布局组件，包含侧边栏和顶部导航栏，支持嵌套路由承载其他页面。

## 2. 技术栈

- React Router 7（路由 + 嵌套布局）
- Tailwind CSS（样式方案）
- TypeScript

## 3. 架构设计

### 3.1 路由结构

```
App
└── Layout (作为父路由容器)
    ├── Sidebar（侧边栏）
    ├── Header（顶部导航）
    └── Outlet（渲染子路由）
        └── /dashboard, /settings 等子路由
```

### 3.2 组件结构

| 组件 | 职责 |
|------|------|
| `Layout` | 主布局容器，管理整体结构 |
| `Sidebar` | 侧边栏：可折叠、多级菜单、用户信息 |
| `Header` | 顶部导航：项目名称、面包屑等 |
| `SidebarMenu` | 递归菜单组件，支持多级 |

## 4. 功能规格

### 4.1 侧边栏（Sidebar）

- **宽度**：展开 240px，折叠 64px
- **折叠功能**：支持点击按钮切换，带动画过渡
- **多级菜单**：支持无限层级递归，使用缩进表示层级
- **用户信息区域**：显示头像、名称、登出按钮
- **菜单数据**：静态配置，包含以下字段：
  ```typescript
  interface MenuItem {
    label: string;
    path?: string;
    icon?: ReactNode;
    children?: MenuItem[];
  }
  ```

### 4.2 顶部导航栏（Header）

- **项目名称**：「react入门」，固定显示
- **高度**：56px
- **样式**：简洁风格，无搜索框、无通知图标

### 4.3 路由配置

使用 React Router 7 的 layout routes 模式：

```typescript
// 路由配置示例
const routes = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'settings', Component: Settings },
    ]
  }
]
```

### 4.4 状态管理

使用 React 内置的 `useState` 管理：
- 侧边栏折叠状态
- 当前展开的菜单项

## 5. 目录结构

```
src/
├── components/
│   ├── Layout/
│   │   ├── index.tsx        # Layout 主组件
│   │   ├── Sidebar.tsx      # 侧边栏
│   │   ├── Header.tsx       # 顶部导航
│   │   ├── SidebarMenu.tsx  # 递归菜单
│   │   └── types.ts         # 类型定义
├── pages/
│   └── Dashboard.tsx        # 示例页面
├── router.tsx               # 路由配置
├── App.tsx
└── main.tsx
```

## 6. 验收标准

- [ ] Layout 组件正确渲染侧边栏和 Header
- [ ] 侧边栏可以展开/折叠，切换有动画
- [ ] 多级菜单可以正常展开/收起
- [ ] 点击菜单项跳转到对应路由
- [ ] 子路由通过 Outlet 在 Layout 内渲染
- [ ] 用户信息区域正确显示
- [ ] 使用 Tailwind CSS 样式
- [ ] 包含单元测试
- [ ] 无 lint 错误

## 7. 依赖安装

需要安装 React Router 7：
- `react-router`
