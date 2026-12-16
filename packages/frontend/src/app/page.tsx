import type { Metadata } from 'next'
import HomeFeed from '@/components/HomeFeed'

// Home em cache. NÃO ler searchParams aqui (deixaria a rota dinâmica): /?q=, /?ordenar= e
// /?pagina= são reescritos para /lista no next.config.ts.
export const revalidate = 300 // 5 min

export const metadata: Metadata = {
  title: { absolute: 'Fox Promoções — Cupons e descontos de verdade todo dia' },
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return <HomeFeed params={{}} />
}
