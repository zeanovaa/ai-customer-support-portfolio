import { useSyncExternalStore } from "react"

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback)
  return () => window.removeEventListener("hashchange", callback)
}

/** The page and an optional id from the address, such as #tickets/12. */
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const [page = "", id] = hash.replace(/^#\/?/, "").split("/")
  return { page: page || "overview", id: id ? Number(id) : null }
}

export function go(page: string, id?: number) {
  window.location.hash = id === undefined ? page : `${page}/${id}`
}
