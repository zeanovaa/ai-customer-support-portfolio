import { useCallback, useEffect, useState } from "react"

const SESSION_ENDED = "session-ended"

export function onSessionEnded(callback: () => void) {
  window.addEventListener(SESSION_ENDED, callback)
  return () => window.removeEventListener(SESSION_ENDED, callback)
}

async function errorMessage(response: Response) {
  const text = await response.text()
  try {
    const detail = JSON.parse(text).detail
    if (typeof detail === "string") return detail
  } catch {
    // Not JSON, so fall through to the status code.
  }
  return `The server answered with an error (${response.status}).`
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(`/api${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init.headers,
      },
    })
  } catch {
    throw new Error("The server cannot be reached.")
  }
  if (response.status === 401 && path !== "/login") {
    // Ask the server again who we are, for example after the login expired.
    window.dispatchEvent(new Event(SESSION_ENDED))
  }
  if (!response.ok) {
    throw new Error(await errorMessage(response))
  }
  return response.json() as Promise<T>
}

/** Load a path, and keep the last data on screen while it loads again. */
export function useApi<T>(path: string | null) {
  const [state, setState] = useState<{
    path: string | null
    data?: T
    error?: string
  }>({ path: null })
  const [version, setVersion] = useState(0)

  useEffect(() => {
    if (path === null) return
    let current = true
    api<T>(path)
      .then((data) => current && setState({ path, data }))
      .catch(
        (error: Error) => current && setState({ path, error: error.message })
      )
    return () => {
      current = false
    }
  }, [path, version])

  const reload = useCallback(() => setVersion((value) => value + 1), [])
  const matches = state.path === path
  return {
    data: matches ? state.data : undefined,
    error: matches ? state.error : undefined,
    loading: path !== null && !matches,
    reload,
  }
}
