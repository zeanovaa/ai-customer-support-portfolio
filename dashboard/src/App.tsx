import { useEffect, useState } from "react"
import { Layout } from "@/components/layout"
import { isLoggedIn, onSignedOut } from "@/lib/api"
import { useRoute } from "@/lib/route"
import { ActivityPage } from "@/pages/activity"
import { EvalsPage } from "@/pages/evals"
import { KnowledgeBasePage } from "@/pages/knowledge-base"
import { LoginPage } from "@/pages/login"
import { OverviewPage } from "@/pages/overview"
import { TicketsPage } from "@/pages/tickets"

export default function App() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn())
  const { page, id } = useRoute()

  useEffect(() => onSignedOut(() => setLoggedIn(false)), [])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />
  }

  return (
    <Layout page={page}>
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
  )
}
