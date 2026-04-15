import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LogoutButton } from '@/components/auth/logout-button'
import { createClient } from '@/lib/supabase/server'
import { getProductPillars } from '@/lib/product/pillars'

export default async function AppHomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = supabase
    ? await supabase.auth.getUser()
    : { data: { user: null } }

  if (!user) {
    redirect('/login')
  }

  const pillars = getProductPillars()

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-[var(--border)] bg-white px-6 py-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-[var(--brand)]">Workspace inicial</p>
            <h1 className="mt-2 text-3xl font-semibold text-[var(--foreground)]">Painel da Pronta</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Voce entrou com {user.email}. Esta area servira como base para os servicos SaaS e o billing.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/conta"
              className="rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[#f7faf3]"
            >
              Minha conta
            </Link>
            <LogoutButton />
          </div>
        </header>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                {pillar.label}
              </p>
              <h2 className="mt-3 text-xl font-semibold text-[var(--foreground)]">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{pillar.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}
