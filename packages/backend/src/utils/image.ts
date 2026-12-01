// Foto do post: o Telegram e o WhatsApp baixavam a imagem pela URL e falhavam em
// alguns hosts (cdn*.telesco.pe dos canais-fonte, Stanley antiga 410, placeholder do ML).
// Aqui a gente corrige a URL e baixa a imagem antes de mandar.

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

export function fixImageUrl(url?: string | null): string | null {
  if (!url) return null
  // Placeholder de lazy-load (gif 1x1) que o scraper do ML às vezes pega
  if (url.startsWith('data:')) return null
  // Stanley migrou para Shopify: stanley.fbitsstatic.net/img/p/<slug>/<arquivo>.jpg dá 410,
  // o mesmo arquivo existe em stanley1913.com.br/cdn/shop/files/<arquivo>.jpg
  const st = url.match(/stanley\.fbitsstatic\.net\/img\/p\/[^/]+\/([^/?]+\.(?:jpe?g|png|webp))/i)
  if (st) return `https://www.stanley1913.com.br/cdn/shop/files/${st[1]}?width=800`
  return url
}

export async function downloadImage(url?: string | null): Promise<{ buffer: Buffer; mime: string } | null> {
  const fixed = fixImageUrl(url)
  if (!fixed) return null
  try {
    const res = await fetch(fixed, { headers: { 'User-Agent': UA, Accept: 'image/*' }, signal: AbortSignal.timeout(15000) })
    const mime = (res.headers.get('content-type') || '').split(';')[0].trim()
    if (!res.ok || !mime.startsWith('image/')) {
      console.warn(`[Imagem] ${res.status} ${mime || '-'} em ${fixed.slice(0, 120)}`)
      return null
    }
    const buffer = Buffer.from(await res.arrayBuffer())
    if (buffer.length < 1000) return null // gif de rastreio / placeholder
    return { buffer, mime }
  } catch (err: any) {
    console.warn(`[Imagem] falha ao baixar ${fixed.slice(0, 120)}: ${err?.message}`)
    return null
  }
}
