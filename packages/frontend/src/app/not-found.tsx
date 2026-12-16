import Link from '@/components/Link'
import type { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import HotOffers from '@/components/HotOffers'

// 404 próprio: oferta apagada (expirou) ou link errado. Em vez de beco sem saída,
// mostra as ofertas mais quentes do momento.
// NÃO buscar nada no servidor aqui: este componente roda dentro de todas as páginas (ver HotOffers).
export const metadata: Metadata = {
  title: 'Essa oferta já acabou',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-6xl font-black tracking-tight text-foreground/90">404</p>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Ops, essa oferta voou!</h1>
        <p className="mt-3 text-muted-foreground">
          Promoção boa não dura muito — essa já acabou ou o link mudou. Mas calma: tem desconto fresquinho logo abaixo.
        </p>
        <Button asChild variant="brand" size="lg" className="mt-6 rounded-xl">
          <Link href="/">Ver ofertas de hoje</Link>
        </Button>
      </div>

      <HotOffers />
    </main>
  )
}
