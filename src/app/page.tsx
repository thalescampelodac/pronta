import Link from 'next/link'
import { redirect } from 'next/navigation'
import { HomeSessionRedirect } from '@/components/auth/home-session-redirect'
import { createClient } from '@/lib/supabase/server'

const featureCards = [
  {
    title: 'Aquisicao e conversao',
    description: 'Landing page pronta para apresentar a proposta de valor, capturar leads e levar para signup.',
  },
  {
    title: 'Autenticacao e acesso',
    description: 'Entrada com email e conta Google via Supabase, com area autenticada desde o inicio.',
  },
  {
    title: 'Monetizacao SaaS',
    description: 'Estrutura inicial para planos, billing e controle de acesso por assinatura.',
  },
]

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = supabase
    ? await supabase.auth.getUser()
    : { data: { user: null } }

  if (user) {
    redirect('/app')
  }

  return (
    <main className="min-h-screen px-4 pb-16 pt-6 sm:px-6">
      <HomeSessionRedirect />

      <div className="mx-auto max-w-6xl">
        <header className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] px-6 py-5 shadow-[0_20px_80px_rgba(53,109,60,0.08)] backdrop-blur sm:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand)]">
                Pronta
              </p>
              <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
                Base operacional para lancar um SaaS com autenticacao, billing, testes e deploy controlado.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login"
                className="rounded-full border border-[var(--border)] px-5 py-3 text-center text-sm font-semibold text-[var(--foreground)] transition hover:bg-white"
              >
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className="rounded-full bg-[var(--brand)] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)]"
              >
                Comecar cadastro
              </Link>
            </div>
          </div>
        </header>

        <section className="grid gap-10 px-2 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full border border-[var(--border)] bg-white/75 px-4 py-1 text-sm text-[var(--brand)]">
              Mesmo DNA tecnico do Comprovou, agora em uma fundacao SaaS reaproveitavel
            </span>

            <h1
              className="mt-6 max-w-4xl text-5xl leading-tight tracking-tight text-[var(--foreground)] sm:text-6xl"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Uma base pronta para crescer com landing, autenticacao, billing e pipeline seria.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Este projeto ja nasce com separacao de ambientes, qualidade automatizada e area protegida
              para evoluirmos servicos SaaS sem recomecar a infraestrutura a cada entrega.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/cadastro"
                className="rounded-full bg-[var(--foreground)] px-6 py-3 text-center text-sm font-semibold text-white transition hover:opacity-92"
              >
                Criar conta
              </Link>
              <Link
                href="/app"
                className="rounded-full border border-[var(--border)] bg-white px-6 py-3 text-center text-sm font-semibold text-[var(--foreground)] transition hover:bg-[#f9fbf6]"
              >
                Ver area do produto
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(180deg,#ffffff_0%,#f0f7e9_100%)] p-8 shadow-[0_18px_70px_rgba(20,32,19,0.08)]">
            <div className="flex items-center justify-between rounded-3xl border border-[var(--border)] bg-white px-5 py-4">
              <div>
                <p className="text-sm text-[var(--muted)]">Status de stack</p>
                <p className="mt-1 text-xl font-semibold text-[var(--foreground)]">Operacional</p>
              </div>
              <div className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--brand-strong)]">
                MVP setup
              </div>
            </div>

            <div className="mt-5 grid gap-4">
              {featureCards.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-[var(--border)] bg-white/90 p-5"
                >
                  <h2 className="text-lg font-semibold text-[var(--foreground)]">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
