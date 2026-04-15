import { AuthForm } from '@/components/auth/auth-form'

export default function CadastroPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <AuthForm mode="signup" />
    </main>
  )
}
