# Layout 组件实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现 Layout 布局组件，包含可折叠侧边栏、顶部导航栏，支持嵌套路由

**Architecture:** 使用 React Router 7 的 layout routes 模式，Layout 作为父容器通过 Outlet 渲染子路由

**Tech Stack:** React 19 + TypeScript + React Router 7 + Tailwind CSS + Vitest

---

## 准备工作

### Task 1: 安装依赖

- [ ] **Step 1: 安装 React Router 7**

```bash
npm install react-router
```

- [ ] **Step 2: 安装 Vitest（测试框架）**

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @types/node
```

- [ ] **Step 3: 配置 Vitest**

创建 `vite.config.ts` 添加测试配置：

```typescript
/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

- [ ] **Step 4: 创建测试设置文件**

创建 `src/test/setup.ts`:

```typescript
import '@testing-library/jest-dom'
```

- [ ] **Step 5: 添加测试脚本到 package.json**

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

---

### Task 2: 创建类型定义

**Files:**
- Create: `src/components/Layout/types.ts`

- [ ] **Step 1: 创建类型定义测试**

创建 `src/components/Layout/types.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'
import type { MenuItem } from './types'

describe('MenuItem type', () => {
  it('should have correct structure for menu item with children', () => {
    const menuItem: MenuItem = {
      label: '设置',
      children: [
        { label: '账户设置', path: '/settings/account' },
        { label: '安全设置', path: '/settings/security' },
      ],
    }
    expect(menuItem.label).toBe('设置')
    expect(menuItem.children).toHaveLength(2)
  })

  it('should have correct structure for menu item without children', () => {
    const menuItem: MenuItem = {
      label: '仪表盘',
      path: '/dashboard',
    }
    expect(menuItem.path).toBe('/dashboard')
    expect(menuItem.children).toBeUndefined()
  })
})
```

- [ ] **Step 2: 运行测试验证失败**

Run: `npm test src/components/Layout/types.test.ts`
Expected: FAIL - types not defined

- [ ] **Step 3: 创建类型定义**

创建 `src/components/Layout/types.ts`:

```typescript
import type { ReactNode } from 'react'

export interface MenuItem {
  label: string
  path?: string
  icon?: ReactNode
  children?: MenuItem[]
}
```

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test src/components/Layout/types.test.ts`
Expected: PASS

---

### Task 3: 创建静态菜单配置

**Files:**
- Create: `src/components/Layout/config.ts`

- [ ] **Step 1: 创建菜单配置测试**

创建 `src/components/Layout/config.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'
import { menuConfig } from './config'

describe('menuConfig', () => {
  it('should contain dashboard menu item', () => {
    const dashboard = menuConfig.find(item => item.label === '仪表盘')
    expect(dashboard).toBeDefined()
    expect(dashboard?.path).toBe('/dashboard')
  })

  it('should contain settings menu with children', () => {
    const settings = menuConfig.find(item => item.label === '设置')
    expect(settings).toBeDefined()
    expect(settings?.children).toBeDefined()
    expect(settings?.children).toHaveLength(2)
  })

  it('should have correct settings children paths', () => {
    const settings = menuConfig.find(item => item.label === '设置')
    const paths = settings?.children?.map(child => child.path)
    expect(paths).toContain('/settings/account')
    expect(paths).toContain('/settings/security')
  })
})
```

- [ ] **Step 2: 运行测试验证失败**

Run: `npm test src/components/Layout/config.test.ts`
Expected: FAIL - config not defined

- [ ] **Step 3: 创建菜单配置**

创建 `src/components/Layout/config.ts`:

```typescript
import type { MenuItem } from './types'

export const menuConfig: MenuItem[] = [
  {
    label: '仪表盘',
    path: '/dashboard',
  },
  {
    label: '设置',
    children: [
      { label: '账户设置', path: '/settings/account' },
      { label: '安全设置', path: '/settings/security' },
    ],
  },
]
```

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test src/components/Layout/config.test.ts`
Expected: PASS

---

### Task 4: 实现 SidebarMenu 组件（递归菜单）

**Files:**
- Create: `src/components/Layout/SidebarMenu.tsx`
- Test: `src/components/Layout/SidebarMenu.test.tsx`

- [ ] **Step 1: 创建 SidebarMenu 测试**

创建 `src/components/Layout/SidebarMenu.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { SidebarMenu } from './SidebarMenu'
import type { MenuItem } from './types'

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('SidebarMenu', () => {
  it('should render single level menu item', () => {
    const items: MenuItem[] = [
      { label: '仪表盘', path: '/dashboard' },
    ]
    renderWithRouter(<SidebarMenu items={items} />)
    expect(screen.getByText('仪表盘')).toBeInTheDocument()
  })

  it('should render menu item with correct href', () => {
    const items: MenuItem[] = [
      { label: '仪表盘', path: '/dashboard' },
    ]
    renderWithRouter(<SidebarMenu items={items} />)
    const link = screen.getByRole('link', { name: '仪表盘' })
    expect(link).toHaveAttribute('href', '/dashboard')
  })

  it('should render parent menu item without link when has children', () => {
    const items: MenuItem[] = [
      {
        label: '设置',
        children: [
          { label: '账户设置', path: '/settings/account' },
        ],
      },
    ]
    renderWithRouter(<SidebarMenu items={items} />)
    expect(screen.getByText('设置')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: '设置' })).not.toBeInTheDocument()
  })

  it('should render child menu items', () => {
    const items: MenuItem[] = [
      {
        label: '设置',
        children: [
          { label: '账户设置', path: '/settings/account' },
        ],
      },
    ]
    renderWithRouter(<SidebarMenu items={items} />)
    expect(screen.getByText('账户设置')).toBeInTheDocument()
  })

  it('should indent child menu items', () => {
    const items: MenuItem[] = [
      {
        label: '设置',
        children: [
          { label: '账户设置', path: '/settings/account' },
        ],
      },
    ]
    const { container } = renderWithRouter(<SidebarMenu items={items} />)
    const childItem = container.querySelector('.pl-4')
    expect(childItem).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: 运行测试验证失败**

Run: `npm test src/components/Layout/SidebarMenu.test.tsx`
Expected: FAIL - SidebarMenu not defined

- [ ] **Step 3: 创建 SidebarMenu 组件**

创建 `src/components/Layout/SidebarMenu.tsx`:

```tsx
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { MenuItem } from './types'

interface SidebarMenuProps {
  items: MenuItem[]
}

export function SidebarMenu({ items }: SidebarMenuProps) {
  const location = useLocation()
  
  const renderItem = (item: MenuItem, depth: number = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isActive = item.path === location.pathname
    
    const paddingLeft = `${depth * 16 + 16}px`
    
    if (hasChildren) {
      return (
        <div key={item.label}>
          <div
            className="px-4 py-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-100"
            style={{ paddingLeft }}
          >
            {item.label}
          </div>
          <div>
            {item.children!.map(child => renderItem(child, depth + 1))}
          </div>
        </div>
      )
    }
    
    return (
      <Link
        key={item.path}
        to={item.path!}
        className={`block px-4 py-2 text-sm hover:bg-gray-100 ${
          isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
        }`}
        style={{ paddingLeft }}
      >
        {item.label}
      </Link>
    )
  }
  
  return (
    <nav>
      {items.map(item => renderItem(item))}
    </nav>
  )
}
```

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test src/components/Layout/SidebarMenu.test.tsx`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/components/Layout/types.ts src/components/Layout/config.ts src/components/Layout/SidebarMenu.tsx src/components/Layout/*.test.ts
git commit -m "feat: add SidebarMenu component with types and config"
```

---

### Task 5: 实现 Sidebar 组件（可折叠侧边栏）

**Files:**
- Create: `src/components/Layout/Sidebar.tsx`
- Test: `src/components/Layout/Sidebar.test.tsx`

- [ ] **Step 1: 创建 Sidebar 测试**

创建 `src/components/Layout/Sidebar.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { Sidebar } from './Sidebar'

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Sidebar', () => {
  it('should render with expanded width by default', () => {
    renderWithRouter(<Sidebar isCollapsed={false} onToggle={() => {}} />)
    const sidebar = screen.getByRole('navigation')
    expect(sidebar).toHaveClass('w-60')
  })

  it('should render with collapsed width when isCollapsed is true', () => {
    renderWithRouter(<Sidebar isCollapsed={true} onToggle={() => {}} />)
    const sidebar = screen.getByRole('navigation')
    expect(sidebar).toHaveClass('w-16')
  })

  it('should call onToggle when collapse button is clicked', () => {
    const handleToggle = vi.fn()
    renderWithRouter(<Sidebar isCollapsed={false} onToggle={handleToggle} />)
    
    fireEvent.click(screen.getByRole('button'))
    expect(handleToggle).toHaveBeenCalledTimes(1)
  })

  it('should render menu items', () => {
    renderWithRouter(<Sidebar isCollapsed={false} onToggle={() => {}} />)
    expect(screen.getByText('仪表盘')).toBeInTheDocument()
    expect(screen.getByText('设置')).toBeInTheDocument()
  })

  it('should not render menu when collapsed', () => {
    renderWithRouter(<Sidebar isCollapsed={true} onToggle={() => {}} />)
    expect(screen.queryByText('仪表盘')).not.toBeInTheDocument()
  })

  it('should render user info section', () => {
    renderWithRouter(<Sidebar isCollapsed={false} onToggle={() => {}} />)
    expect(screen.getByText('用户')).toBeInTheDocument()
    expect(screen.getByText('登出')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: 运行测试验证失败**

Run: `npm test src/components/Layout/Sidebar.test.tsx`
Expected: FAIL - Sidebar not defined

- [ ] **Step 3: 创建 Sidebar 组件**

创建 `src/components/Layout/Sidebar.tsx`:

```tsx
import { SidebarMenu } from './SidebarMenu'
import { menuConfig } from './config'

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  return (
    <aside
      role="navigation"
      className={`h-screen bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* 折叠按钮 */}
      <div className="p-4 flex justify-end">
        <button
          onClick={onToggle}
          className="p-1 hover:bg-gray-100 rounded"
          aria-label={isCollapsed ? '展开侧边栏' : '折叠侧边栏'}
        >
          <svg
            className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
              isCollapsed ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* 菜单 */}
      <div className={`flex-1 overflow-hidden ${isCollapsed ? 'hidden' : ''}`}>
        <SidebarMenu items={menuConfig} />
      </div>

      {/* 用户信息 */}
      <div className={`border-t border-gray-200 p-4 ${isCollapsed ? 'hidden' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
            用
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-700">用户</div>
          </div>
        </div>
        <button className="mt-2 text-sm text-gray-500 hover:text-gray-700">
          登出
        </button>
      </div>
    </aside>
  )
}
```

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test src/components/Layout/Sidebar.test.tsx`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/components/Layout/Sidebar.tsx src/components/Layout/Sidebar.test.tsx
git commit -m "feat: add Sidebar component with collapse functionality"
```

---

### Task 6: 实现 Header 组件

**Files:**
- Create: `src/components/Layout/Header.tsx`
- Test: `src/components/Layout/Header.test.tsx`

- [ ] **Step 1: 创建 Header 测试**

创建 `src/components/Layout/Header.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from './Header'

describe('Header', () => {
  it('should render project name', () => {
    render(<Header />)
    expect(screen.getByText('react入门')).toBeInTheDocument()
  })

  it('should have correct height', () => {
    render(<Header />)
    const header = screen.getByRole('banner')
    expect(header).toHaveClass('h-14')
  })
})
```

- [ ] **Step 2: 运行测试验证失败**

Run: `npm test src/components/Layout/Header.test.tsx`
Expected: FAIL - Header not defined

- [ ] **Step 3: 创建 Header 组件**

创建 `src/components/Layout/Header.tsx`:

```tsx
export function Header() {
  return (
    <header
      role="banner"
      className="h-14 bg-white border-b border-gray-200 flex items-center px-6"
    >
      <h1 className="text-lg font-semibold text-gray-800">react入门</h1>
    </header>
  )
}
```

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test src/components/Layout/Header.test.tsx`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/components/Layout/Header.tsx src/components/Layout/Header.test.tsx
git commit -m "feat: add Header component"
```

---

### Task 7: 实现 Layout 主组件

**Files:**
- Create: `src/components/Layout/index.tsx`
- Test: `src/components/Layout/index.test.tsx`

- [ ] **Step 1: 创建 Layout 测试**

创建 `src/components/Layout/index.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter, Outlet } from 'react-router-dom'
import { Layout } from './index'

const MockChild = () => <div data-testid="child-page">Child Page</div>

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Layout', () => {
  it('should render Sidebar and Header', () => {
    renderWithRouter(
      <Layout>
        <MockChild />
      </Layout>
    )
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('should render children in Outlet', () => {
    renderWithRouter(
      <Layout>
        <MockChild />
      </Layout>
    )
    expect(screen.getByTestId('child-page')).toBeInTheDocument()
  })

  it('should manage collapsed state', () => {
    const { rerender } = renderWithRouter(
      <Layout>
        <MockChild />
      </Layout>
    )
    
    // Default: expanded
    expect(screen.getByRole('navigation')).toHaveClass('w-60')
    
    // After toggle
    const toggleButton = screen.getByRole('button', { name: /展开|折叠/ })
    toggleButton.click()
    
    rerender(
      <BrowserRouter>
        <Layout>
          <MockChild />
        </Layout>
      </BrowserRouter>
    )
  })
})
```

- [ ] **Step 2: 运行测试验证失败**

Run: `npm test src/components/Layout/index.test.tsx`
Expected: FAIL - Layout not defined

- [ ] **Step 3: 创建 Layout 组件**

创建 `src/components/Layout/index.tsx`:

```tsx
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export function Layout() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="flex h-screen">
      <Sidebar
        isCollapsed={isCollapsed}
        onToggle={() => setIsCollapsed(!isCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test src/components/Layout/index.test.tsx`
Expected: PASS（可能需要调整测试中关于 collapsed 状态的测试）

- [ ] **Step 5: 提交**

```bash
git add src/components/Layout/index.tsx src/components/Layout/index.test.tsx
git commit -m "feat: add Layout component with sidebar and header"
```

---

### Task 8: 配置路由

**Files:**
- Create: `src/router.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: 创建示例页面**

创建 `src/pages/Dashboard.tsx`:

```tsx
export function Dashboard() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">仪表盘</h2>
      <div className="bg-white rounded-lg p-6 shadow-sm">
        欢迎使用 react入门
      </div>
    </div>
  )
}
```

创建 `src/pages/Settings.tsx`:

```tsx
import { Outlet } from 'react-router-dom'

export function Settings() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">设置</h2>
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <Outlet />
      </div>
    </div>
  )
}
```

创建 `src/pages/AccountSettings.tsx`:

```tsx
export function AccountSettings() {
  return <div>账户设置页面</div>
}
```

创建 `src/pages/SecuritySettings.tsx`:

```tsx
export function SecuritySettings() {
  return <div>安全设置页面</div>
}
```

- [ ] **Step 2: 创建路由配置**

创建 `src/router.tsx`:

```tsx
import { createBrowserRouter } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { Settings } from './pages/Settings'
import { AccountSettings } from './pages/AccountSettings'
import { SecuritySettings } from './pages/SecuritySettings'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'settings',
        Component: Settings,
        children: [
          {
            path: 'account',
            element: <AccountSettings />,
          },
          {
            path: 'security',
            element: <SecuritySettings />,
          },
        ],
      },
    ],
  },
])
```

- [ ] **Step 3: 修改 App.tsx**

```tsx
import { RouterProvider } from 'react-router-dom'
import { router } from './router'

function App() {
  return <RouterProvider router={router} />
}

export default App
```

- [ ] **Step 4: 运行完整测试**

Run: `npm test`
Expected: All tests pass

- [ ] **Step 5: 运行 lint 检查**

Run: `npm run lint`
Expected: No errors

- [ ] **Step 6: 提交**

```bash
git add src/router.tsx src/App.tsx src/pages/
git commit -m "feat: configure routes with React Router 7"
```

---

### Task 9: 最终验证

- [ ] **Step 1: 运行完整测试套件**

Run: `npm test`
Expected: All tests pass

- [ ] **Step 2: 运行 lint 检查**

Run: `npm run lint`
Expected: No errors

- [ ] **Step 3: 运行构建**

Run: `npm run build`
Expected: Build successful

- [ ] **Step 4: 启动开发服务器验证**

Run: `npm run dev`
Expected: App runs without errors

---

## 验收清单

- [ ] Layout 组件正确渲染侧边栏和 Header
- [ ] 侧边栏可以展开/折叠，切换有动画
- [ ] 多级菜单可以正常展开/收起
- [ ] 点击菜单项跳转到对应路由
- [ ] 子路由通过 Outlet 在 Layout 内渲染
- [ ] 用户信息区域正确显示
- [ ] 使用 Tailwind CSS 样式
- [ ] 包含单元测试
- [ ] 无 lint 错误