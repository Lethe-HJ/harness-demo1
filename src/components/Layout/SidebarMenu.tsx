import { Link, useLocation } from 'react-router'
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
            style={{
              paddingLeft,
              padding: '0.5rem 1rem',
              fontSize: '0.875rem',
              color: '#374151',
              cursor: 'pointer',
            }}
          >
            {item.label}
          </div>
          <div>
            {item.children!.map((child) => renderItem(child, depth + 1))}
          </div>
        </div>
      )
    }

    return (
      <Link
        key={item.path}
        to={item.path!}
        style={{
          display: 'block',
          paddingLeft,
          padding: '0.5rem 1rem',
          fontSize: '0.875rem',
          color: isActive ? '#2563eb' : '#374151',
          backgroundColor: isActive ? '#eff6ff' : 'transparent',
          textDecoration: 'none',
        }}
      >
        {item.label}
      </Link>
    )
  }

  return <nav>{items.map((item) => renderItem(item))}</nav>
}
