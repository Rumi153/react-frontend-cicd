// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import App from './App.jsx'

afterEach(() => cleanup())

describe('App component', () => {
  it('shows the student name and roll number', () => {
    render(<App />)
    expect(screen.getByText(/Rumman Talpur/)).toBeTruthy()
  })

  it('shows the main heading', () => {
    render(<App />)
    expect(screen.getByText('React Frontend on Docker')).toBeTruthy()
  })
})
