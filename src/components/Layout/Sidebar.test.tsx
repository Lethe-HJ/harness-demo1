import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router'
import { Sidebar } from './Sidebar'

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Sidebar', () => {
  it('should render collapse button', () => {
    renderWithRouter(<Sidebar isCollapsed={false} onToggle={() => {}} />)
    expect(screen.getByRole('button', { name: /折叠|展开/ })).toBeInTheDocument()
  })

  it('should call onToggle when collapse button is clicked', () => {
    const handleToggle = vi.fn()
    renderWithRouter(<Sidebar isCollapsed={false} onToggle={handleToggle} />)

    fireEvent.click(screen.getByRole('button', { name: /折叠/ }))
    expect(handleToggle).toHaveBeenCalledTimes(1)
  })

  it('should render menu items when not collapsed', () => {
    renderWithRouter(<Sidebar isCollapsed={false} onToggle={() => {}} />)
    expect(screen.getByText('仪表盘')).toBeInTheDocument()
    expect(screen.getByText('设置')).toBeInTheDocument()
  })

  it('should render user info section when not collapsed', () => {
    renderWithRouter(<Sidebar isCollapsed={false} onToggle={() => {}} />)
    expect(screen.getByText('用户')).toBeInTheDocument()
    expect(screen.getByText('登出')).toBeInTheDocument()
  })
})