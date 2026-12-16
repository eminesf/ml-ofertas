'use client'

import { useEffect, useState } from 'react'
import { Flame } from 'lucide-react'
import { getOffers, type Offer } from '@/lib/api'
import { OfferGrid } from '@/components/Feed'

// "Bombando agora" da página 404, buscado no navegador. Não pode ser no servidor: o Next
// renderiza o not-found.tsx junto com TODAS as páginas, e um fetch sem cache ali deixava o site
// inteiro dinâmico (função rodando até em /privacidade).
export default function HotOffers() {
  const [offers, setOffers] = useState<Offer[]>([])
  useEffect(() => {
    getOffers({ sort: 'votes', limit: 8 }).then(r => setOffers(r.offers)).catch(() => {})
  }, [])
  if (offers.length === 0) return null
  return (
    <section className="mt-12">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold">
        <Flame className="size-5 text-orange-500" /> Bombando agora
      </h2>
      <OfferGrid offers={offers} />
    </section>
  )
}
