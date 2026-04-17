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
      style={{
        height: '100vh',
        backgroundColor: 'white',
        borderRight: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        width: isCollapsed ? '64px' : '240px',
        transition: 'all 0.3s',
      }}
    >
      {/* 折叠按钮 */}
      <div style={{ padding: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button
          onClick={onToggle}
          style={{
            padding: '0.25rem',
            borderRadius: '0.25rem',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
          }}
          aria-label={isCollapsed ? '展开侧边栏' : '折叠侧边栏'}
        >
          <svg
            style={{
              width: '1.25rem',
              height: '1.25rem',
              color: '#6b7280',
              transition: 'transform 0.3s',
              transform: isCollapsed ? 'rotate(180deg)' : 'none',
            }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      </div>

      {/* 菜单 */}
      <div style={{ flex: 1, overflow: 'hidden', display: isCollapsed ? 'none' : 'block' }}>
        <SidebarMenu items={menuConfig} />
      </div>

      {/* 用户信息 */}
      <div
        style={{
          borderTop: '1px solid #e5e7eb',
          padding: '1rem',
          display: isCollapsed ? 'none' : 'block',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '9999px',
              backgroundColor: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '0.875rem',
            }}
          >
            用
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.875rem', fontWeight: 500, color: '#374151' }}>
              用户
            </div>
          </div>
        </div>
        <button
          style={{
            marginTop: '0.5rem',
            fontSize: '0.875rem',
            color: '#6b7280',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          登出
        </button>
      </div>
    </aside>
  )
}
