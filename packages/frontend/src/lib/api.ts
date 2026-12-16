import { cache } from 'react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

// A API roda no PC, atrás do túnel: às vezes a 1ª conexão trava. Tenta de novo uma vez antes de falhar.
async function apiGet(path: string): Promise<Response> {
  const get = () => fetch(`${API_URL}${path}`, { signal: AbortSignal.timeout(6000) })
  try {
    return await get()
  } catch {
    return get()
  }
}

export interface Post {
  id: string
  channel: string
  message: string
  whatsappMessage?: string
  sentAt: string
  success: boolean
}

export interface Offer {
  id: string
  provider: string
  title: string
  originalPrice: number
  salePrice: number
  discountPct: number
  imageUrl?: string
  affiliateUrl: string
  productUrl: string
  shortCode?: string | null
  clicks?: number
  category?: string
  rating?: number
  aiScore?: number
  upvotes: number
  couponAmount?: string
  couponCode?: string
  couponExpiresAt?: string
  couponMinValue?: number | null
  suggestedHighlight?: string
  telegramMessage?: string
  whatsappMessage?: string
  source?: string
  createdAt: string
  posts: Post[]
}

export interface OffersResponse {
  offers: Offer[]
  total: number
  page: number
  limit: number
}

export async function voteOffer(id: string, type: 'vote' | 'downvote'): Promise<number> {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
  const res = await fetch(`${API_URL}/api/offers/${id}/${type}`, { method: 'POST' })
  if (!res.ok) return 0
  const data = await res.json()
  return data.upvotes
}

// Sem opção de cache no fetch: quem manda é o `revalidate` de cada página (ISR). Nunca usar
// 'no-store' aqui — isso volta a deixar todas as páginas dinâmicas.
export async function getOffers(params?: {
  provider?: string
  category?: string
  page?: number
  limit?: number
  minDiscount?: number
  sort?: 'discount' | 'recent' | 'score' | 'votes'
  q?: string
  group?: 'tech' | 'achadinhos' // só o que já saiu naquele grupo do WhatsApp
}): Promise<OffersResponse> {
  const qs = new URLSearchParams()
  if (params?.provider) qs.set('provider', params.provider)
  if (params?.category) qs.set('category', params.category)
  if (params?.page) qs.set('page', String(params.page))
  if (params?.limit) qs.set('limit', String(params.limit))
  if (params?.minDiscount) qs.set('minDiscount', String(params.minDiscount))
  if (params?.sort) qs.set('sort', params.sort)
  if (params?.q) qs.set('q', params.q)
  if (params?.group) qs.set('group', params.group)
  const empty = { offers: [], total: 0, page: 1, limit: 24 }
  try {
    const res = await apiGet(`/api/offers?${qs}`)
    if (!res.ok) throw new Error(`API /api/offers respondeu ${res.status}`)
    return await res.json()
  } catch (err) {
    // No build (PC desligado) não derruba o deploy. Fora dele o erro sobe: no ISR o Next mantém a
    // última versão boa da página em vez de guardar uma lista vazia.
    if (process.env.NEXT_PHASE === 'phase-production-build') return empty
    throw err
  }
}

// cache(): generateMetadata e a página pedem a mesma oferta; busca uma vez só por render
export const getOffer = cache(async (id: string): Promise<Offer | null> => {
  const res = await apiGet(`/api/offers/${encodeURIComponent(id)}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`API /api/offers/:id respondeu ${res.status}`)
  return res.json()
})

// Links dos canais (o do WhatsApp vem do grupo via bot). O layout usa em todas as páginas,
// e o menor revalidate vence: um valor baixo aqui encurtaria o cache do site inteiro.
export interface WhatsAppGroupLink {
  key: string
  label: string
  description: string
  url: string
}

export async function getChannels(revalidate = 1800): Promise<{ whatsapp: string | null; whatsappGroups: WhatsAppGroupLink[]; telegram: string }> {
  const fallback = { whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || null, whatsappGroups: [], telegram: 'https://t.me/e_foxofertas' }
  try {
    // ?v=2: o Data Cache da Vercel sobrevive a deploys — mudar a URL descarta a resposta
    // antiga (sem whatsappGroups) que fazia o botão ir direto para um grupo só
    const res = await fetch(`${API_URL}/api/channels?v=2`, { next: { revalidate }, signal: AbortSignal.timeout(5000) })
    if (!res.ok) return fallback
    const data = await res.json()
    return {
      whatsapp: data.whatsapp || fallback.whatsapp,
      whatsappGroups: Array.isArray(data.whatsappGroups) ? data.whatsappGroups : [],
      telegram: data.telegram || fallback.telegram,
    }
  } catch {
    return fallback
  }
}
