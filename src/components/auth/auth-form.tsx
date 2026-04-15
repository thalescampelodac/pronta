'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { getBaseUrl, isSupabaseConfigured } from '@/lib/supabase/env'

type AuthFormProps = {
  mode: 'login' | 'signup'
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const configured = isSupabaseConfigured()
  const title = mode === 'login' ? 'Entrar na sua conta' : 'Criar a sua conta'
  const submitLabel = mode === 'login' ? 'Entrar com email' : 'Cadastrar com email'
  const alternateCta = mode === 'login' ? '/cadastro' : '/login'
  const alternateLabel = mode === 'login' ? 'Ainda nao tenho conta' : 'Ja tenho conta'
  const redirectTo = useMemo(() => `${getBaseUrl()}/auth/callback`, [])

  async function handleEmailAuth(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    const supabase = createClient()

    if (!supabase) {
      setLoading(false)
      setError('Configure as variaveis do Supabase para ativar a autenticacao.')
      return
    }

    const response =
      mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: redirectTo,
            },
          })

    setLoading(false)

    if (response.error) {
      setError(response.error.message)
      return
    }

    if (mode === 'signup') {
      setSuccess('Conta criada. Verifique seu email para confirmar o cadastro.')
      return
    }

    router.push('/app')
    router.refresh()
  }

  async function handleGoogleAuth() {
    setLoading(true)
    setError(null)
    setSuccess(null)

    const supabase = createClient()

    if (!supabase) {
      setLoading(false)
      setError('Configure as variaveis do Supabase para ativar a autenticacao.')
      return
    }

    const { error: googleError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
      },
    })

    setLoading(false)

    if (googleError) {
      setError(googleError.message)
    }
  }

  return (
    <section className="w-full max-w-md rounded-[2rem] border border-[var(--border)] bg-white p-8 shadow-[0_24px_80px_rgba(20,32,19,0.08)]">
      <p className="text-sm uppercase tracking-[0.24em] text-[var(--brand)]">Pronta auth</p>
      <h1 className="mt-3 text-3xl font-semibold text-[var(--foreground)]">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
        Email e Google ja ficam previstos na base para o produto crescer sem retrabalho.
      </p>

      {!configured ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Supabase ainda nao configurado. O layout e os fluxos estao prontos, mas e preciso preencher as
          variaveis de ambiente para autenticar de verdade.
        </div>
      ) : null}

      <form onSubmit={handleEmailAuth} className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-[var(--foreground)]">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@empresa.com"
            className="rounded-2xl border border-[var(--border)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
            required
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-[var(--foreground)]">
          Senha
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Sua senha"
            className="rounded-2xl border border-[var(--border)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
            required
            minLength={6}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Processando...' : submitLabel}
        </button>
      </form>

      <button
        type="button"
        onClick={handleGoogleAuth}
        disabled={loading}
        className="mt-3 w-full rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[#f8faf5] disabled:cursor-not-allowed disabled:opacity-70"
      >
        Continuar com Google
      </button>

      {error ? (
        <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      {success ? (
        <p className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {success}
        </p>
      ) : null}

      <div className="mt-6 text-sm text-[var(--muted)]">
        <Link href={alternateCta} className="font-semibold text-[var(--brand)]">
          {alternateLabel}
        </Link>
      </div>
    </section>
  )
}
