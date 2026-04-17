import { describe, it, expect } from 'vitest'
import { menuConfig } from './config'

describe('menuConfig', () => {
  it('should contain dashboard menu item', () => {
    const dashboard = menuConfig.find((item) => item.label === '仪表盘')
    expect(dashboard).toBeDefined()
    expect(dashboard?.path).toBe('/dashboard')
  })

  it('should contain settings menu with children', () => {
    const settings = menuConfig.find((item) => item.label === '设置')
    expect(settings).toBeDefined()
    expect(settings?.children).toBeDefined()
    expect(settings?.children).toHaveLength(2)
  })

  it('should have correct settings children paths', () => {
    const settings = menuConfig.find((item) => item.label === '设置')
    const paths = settings?.children?.map((child) => child.path)
    expect(paths).toContain('/settings/account')
    expect(paths).toContain('/settings/security')
  })
})
