import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router'
import { Layout } from './index'

const MockChild = () => <div data-testid="child-page">Child Page</div>

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Layout', () => {
  it('should render Header', () => {
    renderWithRouter(
      <Layout>
        <MockChild />
      </Layout>
    )
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('should render collapse button', () => {
    renderWithRouter(
      <Layout>
        <MockChild />
      </Layout>
    )
    expect(screen.getByRole('button', { name: /折叠/ })).toBeInTheDocument()
  })

  it('should render children', () => {
    renderWithRouter(
      <Layout>
        <MockChild />
      </Layout>
    )
    expect(screen.getByTestId('child-page')).toBeInTheDocument()
  })
})