// URL pública do site (domínio próprio). Defina NEXT_PUBLIC_SITE_URL na Vercel
// quando o domínio estiver ativo; até lá usa o domínio de produção da Vercel.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://foxpromocoes.vercel.app')
).replace(/\/$/, '')

export const SITE_NAME = 'Fox Promoções'
export const SITE_TAGLINE = 'Cupons e descontos de verdade todo dia'
export const SITE_DESCRIPTION = 'Oferta relâmpago, cupom e preço lá embaixo, atualizados o dia todo. Achou, aproveitou — antes que acabe!'

// Páginas sem cabeçalho/rodapé/botão flutuante/boas-vindas: admin e a página de links da bio
export function hideSiteChrome(pathname: string): boolean {
  return pathname.startsWith('/admin') || pathname === '/links' || pathname === '/whatsapp' || pathname.startsWith('/grupo/') || pathname === '/ir'
}

// /lista/… é a rota interna das páginas com ?q=, ?ordenar= e ?pagina= (next.config.ts). No servidor
// o usePathname() pode devolver a rota interna; aqui vira a URL que o visitante vê.
export function publicPath(pathname: string): string {
  return pathname === '/lista' ? '/' : pathname.startsWith('/lista/') ? pathname.slice('/lista'.length) : pathname
}
