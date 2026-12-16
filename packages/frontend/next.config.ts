import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    domains: ['http2.mlstatic.com', 'mlstatic.com'],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  },

  // Endereço antigo da Vercel → domínio próprio (308, mantém caminho e query; links /r/ antigos
  // seguem funcionando). Só o endereço de produção: os previews têm outro host.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'foxpromocoes\\.vercel\\.app' }],
        destination: 'https://www.foxpromocoes.com.br/:path*',
        permanent: true,
      },
    ]
  },

  // / e /categoria/x ficam em cache. Com busca, ordenação ou paginação a página depende da query,
  // então vai para a versão dinâmica em /lista (a URL no navegador não muda).
  async rewrites() {
    const keys = ['q', 'ordenar', 'pagina']
    return {
      beforeFiles: keys.flatMap(key => [
        { source: '/', has: [{ type: 'query' as const, key }], destination: '/lista' },
        { source: '/categoria/:slug', has: [{ type: 'query' as const, key }], destination: '/lista/categoria/:slug' },
      ]),
      afterFiles: [],
      fallback: [],
    }
  },
}

export default nextConfig
