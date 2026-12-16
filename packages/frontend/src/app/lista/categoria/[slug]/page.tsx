import type { Metadata } from 'next'
import CategoryFeed, { categoryMetadata } from '@/components/CategoryFeed'
import type { ListParams } from '@/components/HomeFeed'

// Categoria com busca, ordenação ou página 2+ (URL pública: /categoria/x?…; ver next.config.ts)
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<ListParams> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return categoryMetadata((await params).slug)
}

export default async function ListaCategoriaPage({ params, searchParams }: Props) {
  return <CategoryFeed slug={(await params).slug} params={await searchParams} />
}
