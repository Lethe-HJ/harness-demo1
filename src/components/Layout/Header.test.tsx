import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from './Header'

describe('Header', () => {
  it('should render project name', () => {
    render(<Header />)
    expect(screen.getByText('react入门')).toBeInTheDocument()
  })

  it('should have correct role', () => {
    render(<Header />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })
})
