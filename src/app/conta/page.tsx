import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/supabase/env'

export default async function ContaPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = supabase
    ? await supabase.auth.getUser()
    : { data: { user: null } }

  if (!user) {
    redirect('/login')
  }

  const configured = isSupabaseConfigured()

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-[var(--border)] bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--brand)]">Conta</p>
        <h1 className="mt-2 text-3xl font-semibold text-[var(--foreground)]">Dados da sessao</h1>
        <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
          Use esta pagina como ponto de partida para perfil, billing, permissao de acesso e preferencias.
        </p>

        <dl className="mt-8 grid gap-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[#fbfcf9] p-5">
            <dt className="text-sm text-[var(--muted)]">Email</dt>
            <dd className="mt-1 text-lg font-medium text-[var(--foreground)]">{user.email}</dd>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[#fbfcf9] p-5">
            <dt className="text-sm text-[var(--muted)]">Auth configurada</dt>
            <dd className="mt-1 text-lg font-medium text-[var(--foreground)]">
              {configured ? 'Sim' : 'Nao'}
            </dd>
          </div>
        </dl>

        <Link
          href="/app"
          className="mt-8 inline-flex rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)]"
        >
          Voltar ao painel
        </Link>
      </div>
    </main>
  )
}
