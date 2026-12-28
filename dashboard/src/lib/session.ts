import { createContext, useContext } from "react"
import type { Session } from "@/lib/types"

export const SessionContext = createContext<Session & { logOut: () => void }>({
  logged_in: false,
  can_check_inbox: false,
  logOut: () => {},
})

/** Who is looking. The server checks this again for every request. */
export function useSession() {
  return useContext(SessionContext)
}
