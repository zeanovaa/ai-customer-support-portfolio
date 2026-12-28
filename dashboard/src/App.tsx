import { useEffect } from "react"
import { Layout } from "@/components/layout"
import { Notice } from "@/components/page"
import { api, onSessionEnded, useApi } from "@/lib/api"
import { go, useRoute } from "@/lib/route"
import { SessionContext } from "@/lib/session"
import type { Session } from "@/lib/types"
import { ActivityPage } from "@/pages/activity"
import { EvalsPage } from "@/pages/evals"
import { KnowledgeBasePage } from "@/pages/knowledge-base"
import { LoginPage } from "@/pages/login"
import { OverviewPage } from "@/pages/overview"
import { TicketsPage } from "@/pages/tickets"

export default function App() {
  const { data: session, error, reload } = useApi<Session>("/session")
  const { page, id } = useRoute()

  useEffect(() => onSessionEnded(reload), [reload])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  if (error) return <Notice onRetry={reload}>{error}</Notice>
  if (!session) return <Notice>Loading…</Notice>

  async function logOut() {
    await api("/logout", { method: "POST" })
    go("overview")
    reload()
  }

  if (page === "login" && !session.logged_in) {
    return (
      <LoginPage
        onLogin={() => {
          go("overview")
          reload()
        }}
      />
    )
  }

  return (
    // The key loads every page again after a login or logout, with other data.
    <SessionContext
      key={String(session.logged_in)}
      value={{ ...session, logOut }}
    >
      <Layout page={page === "login" ? "overview" : page}>
        {page === "tickets" ? (
          <TicketsPage selectedId={id} />
        ) : page === "knowledge-base" ? (
          <KnowledgeBasePage selectedId={id} />
        ) : page === "evals" ? (
          <EvalsPage />
        ) : page === "activity" ? (
          <ActivityPage />
        ) : (
          <OverviewPage />
        )}
      </Layout>
    </SessionContext>
  )
}
