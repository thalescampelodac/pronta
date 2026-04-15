import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AuthForm } from '@/components/auth/auth-form'

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
  }),
}))

describe('AuthForm', () => {
  it('renders signup mode labels', () => {
    render(<AuthForm mode="signup" />)

    expect(screen.getByText('Criar a sua conta')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cadastrar com email' })).toBeInTheDocument()
  })

  it('shows setup notice when Supabase is not configured', () => {
    render(<AuthForm mode="login" />)

    expect(screen.getByText(/Supabase ainda nao configurado/i)).toBeInTheDocument()
  })

  it('keeps email field controlled', () => {
    render(<AuthForm mode="login" />)

    const emailInput = screen.getByLabelText('Email')
    fireEvent.change(emailInput, { target: { value: 'teste@empresa.com' } })

    expect(emailInput).toHaveValue('teste@empresa.com')
  })
})
