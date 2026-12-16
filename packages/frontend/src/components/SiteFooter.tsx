'use client'

import { hideSiteChrome } from '@/lib/site'
import Link from '@/components/Link'
import { STORE_PAGES } from '@/lib/seo-pages'
import { usePathname } from 'next/navigation'
import { CATEGORIES } from '@/lib/utils'
import TelegramIcon, { TELEGRAM_URL } from './TelegramIcon'
import WhatsAppIcon from './WhatsAppIcon'
import { openWhatsAppGroups } from './WhatsAppGroups'
import InstagramIcon, { INSTAGRAM_URL } from './InstagramIcon'

export default function SiteFooter({ whatsappUrl }: { whatsappUrl?: string | null }) {
  const pathname = usePathname()
  if (hideSiteChrome(pathname)) return null

  return (
    <footer className="mt-12 border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 pb-24 sm:grid-cols-[2fr_1fr_1fr_1fr] sm:pb-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img src="/logo-fox-sm.webp" alt="" width={100} height={90} className="h-20 w-auto object-contain" />
            <span className="text-lg font-extrabold tracking-tight">Fox Promoções</span>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Garimpamos promoções o dia todo em várias lojas. Os preços podem mudar a
            qualquer momento — confira sempre no site da loja.
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Categorias</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground sm:grid-cols-1">
            {CATEGORIES.map(c => (
              <li key={c.slug}>
                <Link href={`/categoria/${c.slug}`} className="hover:text-foreground">{c.short}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Cupons</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground sm:grid-cols-1">
            <li><Link href="/black-friday" className="font-semibold text-foreground hover:underline">Black Friday</Link></li>
            <li><Link href="/cupons" className="hover:text-foreground">Todos os cupons</Link></li>
            {STORE_PAGES.map(s => (
              <li key={s.slug}><Link href={`/cupom/${s.slug}`} className="hover:text-foreground">Cupom {s.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Receba primeiro</p>
          {whatsappUrl && (
            <button
              type="button"
              onClick={() => openWhatsAppGroups(whatsappUrl)}
              className="mb-2 flex cursor-pointer items-center gap-2 text-left text-sm font-medium text-foreground hover:text-[#1ebe5b]"
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" /> Grupos de promoções no WhatsApp
            </button>
          )}
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <TelegramIcon className="size-4 text-[#229ED9]" /> @e_foxofertas
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <InstagramIcon className="size-4 text-[#E1306C]" /> @fox_promocoes_
          </a>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground">
          © 2026 Fox Promoções · Podemos receber comissão por compras feitas pelos links, sem custo extra para você. ·{' '}
          <Link href="/privacidade" className="underline underline-offset-2 hover:text-foreground">Privacidade e cookies</Link>
        </p>
      </div>
    </footer>
  )
}
