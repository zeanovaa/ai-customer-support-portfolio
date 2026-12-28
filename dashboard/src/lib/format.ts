export function formatDate(value: string) {
  return new Date(value).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function formatAgo(value: string) {
  const minutes = Math.round((Date.now() - new Date(value).getTime()) / 60000)
  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes} min ago`
  if (minutes < 24 * 60) return `${Math.round(minutes / 60)} h ago`
  const days = Math.round(minutes / (24 * 60))
  return days === 1 ? "yesterday" : `${days} days ago`
}

/** "paddle-boards" becomes "Paddle boards". */
export function label(slug: string | null) {
  if (!slug) return "No category"
  const text = slug.replaceAll("-", " ")
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function percent(part: number, total: number) {
  return total === 0 ? "–" : `${Math.round((100 * part) / total)}%`
}

export function plural(count: number, word: string) {
  return `${count.toLocaleString()} ${word}${count === 1 ? "" : "s"}`
}
