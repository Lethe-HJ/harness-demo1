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
