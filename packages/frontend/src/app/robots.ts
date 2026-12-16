import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/r/', '/story/', '/post/', '/ir'] },
      // Robô de treino da OpenAI: ~170 mil acessos/dia em 16/12/2026 (também barrado no firewall da
      // Vercel). O OAI-SearchBot, que é a busca do ChatGPT, continua liberado.
      { userAgent: 'GPTBot', disallow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
