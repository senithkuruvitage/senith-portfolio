export function publicAsset(path: string) {
  return path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path
}
export const external = { target: '_blank', rel: 'noopener noreferrer' } as const
