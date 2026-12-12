// Server-side opt-in. Only configure an approved, public, query-free app URL.
export function assessmentEntry(env = process.env) {
  if (env.ASSESSMENT_ENABLED !== 'true') return null
  try {
    const url = new URL(env.ASSESSMENT_ENTRY_URL ?? '')
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
        url.port || url.hostname === 'localhost' || !url.hostname.includes('.') ||
        !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname)) return null
    return url.href
  } catch {
    return null
  }
}
