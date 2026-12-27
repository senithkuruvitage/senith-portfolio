// Accept only known YouTube hosts and valid 11-character video identifiers.
export function youtubeId(value?: string): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:') return null
    let id = ''
    if (url.hostname === 'youtu.be') id = url.pathname.split('/')[1] ?? ''
    else if (['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(url.hostname)) {
      id = url.pathname === '/watch' ? url.searchParams.get('v') ?? '' : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ?? ''
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null
  } catch { return null }
}
