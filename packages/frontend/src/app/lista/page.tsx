import type { Metadata } from 'next'
import HomeFeed, { type ListParams } from '@/components/HomeFeed'

// Home com busca, ordenação ou página 2+. A URL pública continua /?q=…; a reescrita está no next.config.ts.
type Props = { searchParams: Promise<ListParams> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q, pagina } = await searchParams
  const page = Math.max(1, Number(pagina) || 1)
  // Busca interna não é indexada; páginas 2+ apontam para si mesmas
  if (q) return { title: `Busca: ${q}`, robots: { index: false, follow: true } }
  return {
    title: { absolute: 'Fox Promoções — Cupons e descontos de verdade todo dia' },
    alternates: { canonical: page > 1 ? `/?pagina=${page}` : '/' },
  }
}

export default async function ListaPage({ searchParams }: Props) {
  return <HomeFeed params={await searchParams} />
}
