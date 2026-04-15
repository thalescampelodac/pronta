export type ProductPillar = {
  label: string
  title: string
  description: string
}

export function getProductPillars(): ProductPillar[] {
  return [
    {
      label: 'Servico 01',
      title: 'Workspace para servicos SaaS',
      description: 'Ponto central para acoplar modulos pagos, ferramentas internas e trilhas de onboarding.',
    },
    {
      label: 'Servico 02',
      title: 'Billing e acesso por plano',
      description: 'Area pronta para evoluir assinatura, status do plano, bloqueios e liberacao de recursos.',
    },
    {
      label: 'Servico 03',
      title: 'Operacao com qualidade',
      description: 'Lint, testes unitarios, E2E e deploy com gates para evitar regressao silenciosa.',
    },
  ]
}
