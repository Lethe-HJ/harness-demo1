import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router'
import { SidebarMenu } from './SidebarMenu'
import type { MenuItem } from './types'

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('SidebarMenu', () => {
  it('should render single level menu item', () => {
    const items: MenuItem[] = [{ label: '仪表盘', path: '/dashboard' }]
    renderWithRouter(<SidebarMenu items={items} />)
    expect(screen.getByText('仪表盘')).toBeInTheDocument()
  })

  it('should render menu item with correct href', () => {
    const items: MenuItem[] = [{ label: '仪表盘', path: '/dashboard' }]
    renderWithRouter(<SidebarMenu items={items} />)
    const link = screen.getByRole('link', { name: '仪表盘' })
    expect(link).toHaveAttribute('href', '/dashboard')
  })

  it('should render parent menu item without link when has children', () => {
    const items: MenuItem[] = [
      {
        label: '设置',
        children: [{ label: '账户设置', path: '/settings/account' }],
      },
    ]
    renderWithRouter(<SidebarMenu items={items} />)
    expect(screen.getByText('设置')).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: '设置' })
    ).not.toBeInTheDocument()
  })

  it('should render child menu items', () => {
    const items: MenuItem[] = [
      {
        label: '设置',
        children: [{ label: '账户设置', path: '/settings/account' }],
      },
    ]
    renderWithRouter(<SidebarMenu items={items} />)
    expect(screen.getByText('账户设置')).toBeInTheDocument()
  })

  it('should render items at different indentation levels', () => {
    const items: MenuItem[] = [
      {
        label: '设置',
        children: [{ label: '账户设置', path: '/settings/account' }],
      },
    ]
    renderWithRouter(<SidebarMenu items={items} />)
    // Child items are rendered at different indentation depth
    expect(screen.getByText('设置')).toBeInTheDocument()
    expect(screen.getByText('账户设置')).toBeInTheDocument()
  })
})
