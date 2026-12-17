// Forwards old wikid82.github.io project URLs to their StyxWorks addresses.
const BASE = 'https://styxworks.github.io'

const ROUTES = [
  // Older app builds linked to a /docs segment that the site never had.
  [/^\/charon(?:\/docs)?(?:\/(.*))?$/i, 'charon'],
  [/^\/hermes(?:\/(.*))?$/i, 'hermes'],
]

// Returns the new URL for an old path, or null when the path is not ours.
function mapPath(path) {
  for (const [pattern, project] of ROUTES) {
    const match = path.match(pattern)
    if (match) return `${BASE}/${project}/${match[1] ?? ''}`
  }
  return null
}

if (typeof window !== 'undefined') {
  const target = mapPath(window.location.pathname)
  if (target) {
    const url = target + window.location.search + window.location.hash
    const link = document.createElement('a')
    link.href = url
    link.textContent = 'Continue to the new page'
    document.getElementById('target').append(link)
    window.location.replace(url)
  }
} else {
  module.exports = { mapPath }
}
