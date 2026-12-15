function parseHttpsUrl(value: string | undefined, hosts: string[]) {
  if (!value) return undefined

  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || !hosts.includes(url.hostname.toLowerCase())) return undefined
    if (url.username || url.password || url.port) return undefined
    return url
  } catch {
    return undefined
  }
}

export function getLocalImageUrl(path: string | undefined) {
  if (!path) return undefined
  const cleanPath = path.replace(/^\/+/, '')
  if (!cleanPath || cleanPath.includes('://') || cleanPath.includes('\\')) return undefined
  if (cleanPath.split('/').some((segment) => segment === '.' || segment === '..')) return undefined
  return `${import.meta.env.BASE_URL}${cleanPath}`
}

export function getSpotifyUrl(value: string | undefined) {
  const url = parseHttpsUrl(value, ['open.spotify.com'])
  if (!url) return undefined
  const path = url.pathname.replace(/^\/(?:intl-[a-z]{2}(?:-[a-z]{2})?\/)?/, '')
  return /^(?:playlist|track|album)\/[A-Za-z0-9]+\/?$/.test(path) ? url.toString() : undefined
}

export function getInstagramUrl(value: string | undefined) {
  const url = parseHttpsUrl(value, ['instagram.com', 'www.instagram.com'])
  if (!url) return undefined
  const segments = url.pathname.split('/').filter(Boolean)
  if (segments.length !== 1 || !/^[A-Za-z0-9._]+$/.test(segments[0])) return undefined
  if (['p', 'reel', 'reels', 'stories', 'explore'].includes(segments[0].toLowerCase())) return undefined
  return url.toString()
}

export function getTikTokUrl(value: string | undefined) {
  const url = parseHttpsUrl(value, ['tiktok.com', 'www.tiktok.com'])
  if (!url || !/^\/@[A-Za-z0-9._]+(?:\/video\/\d+)?\/?$/.test(url.pathname)) return undefined
  return url.toString()
}

export function getDiscordUrl(value: string | undefined) {
  const url = parseHttpsUrl(value, ['discord.com', 'www.discord.com', 'discord.gg'])
  if (!url) return undefined
  const validProfile = /^\/users\/\d+\/?$/.test(url.pathname)
  const validInvite = url.hostname === 'discord.gg' && /^\/[A-Za-z0-9-]+\/?$/.test(url.pathname)
  return validProfile || validInvite ? url.toString() : undefined
}

export function getWhatsAppUrl(value: string | undefined) {
  const url = parseHttpsUrl(value, ['wa.me', 'api.whatsapp.com'])
  if (!url) return undefined

  if (url.hostname === 'wa.me' && /^\/\d{6,15}\/?$/.test(url.pathname)) return url.toString()
  if (url.hostname === 'api.whatsapp.com'
    && url.pathname === '/send'
    && /^\d{6,15}$/.test(url.searchParams.get('phone') ?? '')) return url.toString()
  return undefined
}
