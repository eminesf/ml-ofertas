import type { Metadata } from 'next'
import CategoryFeed, { categoryMetadata } from '@/components/CategoryFeed'

// Categoria em cache. NÃO ler searchParams aqui: ?q=, ?ordenar= e ?pagina= são reescritos
// para /lista/categoria/x no next.config.ts.
export const revalidate = 300 // 5 min
export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return categoryMetadata((await params).slug)
}

export default async function CategoriaPage({ params }: Props) {
  return <CategoryFeed slug={(await params).slug} params={{}} />
}
