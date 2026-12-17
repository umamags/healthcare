const BASE = import.meta.env.BASE_URL

// Matches /mental-health and /mental-health/<page>
const ROUTE = /^mental-health(?:\/([^/]+))?\/?$/

// Returns { pageId } for a mental-health URL (pageId null for the hub),
// or null for any other page.
export function parseMentalHealthRoute(pathname = window.location.pathname) {
  if (!pathname.startsWith(BASE)) return null
  const match = pathname.slice(BASE.length).match(ROUTE)
  if (!match) return null
  return { pageId: match[1] ? decodeURIComponent(match[1]) : null }
}

export function mentalHealthPath(pageId) {
  return pageId ? `${BASE}mental-health/${pageId}` : `${BASE}mental-health`
}
