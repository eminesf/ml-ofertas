import { forwardRef, type ComponentProps } from 'react'
import NextLink from 'next/link'

// <Link> sem prefetch. O padrão do Next busca (?_rsc=…) cada link que aparece na tela: uma página
// do site tem 20 a 50 links, então 1 visita virava dezenas de requisições na Vercel (plano Hobby).
// A navegação continua sem recarregar a página; a barra do NavProgress cobre a espera do clique.
const Link = forwardRef<HTMLAnchorElement, ComponentProps<typeof NextLink>>(function Link(props, ref) {
  return <NextLink prefetch={false} {...props} ref={ref} />
})
export default Link
