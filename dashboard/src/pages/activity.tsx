import { RefreshCw } from "lucide-react"
import { useState } from "react"
import { Notice, PageHeader } from "@/components/page"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { api, useApi } from "@/lib/api"
import { formatDate, plural } from "@/lib/format"
import { useSession } from "@/lib/session"
import type { SupportEvent } from "@/lib/types"

export function ActivityPage() {
  const { data, error, loading, reload } = useApi<SupportEvent[]>("/events")
  const { can_check_inbox } = useSession()
  const [checking, setChecking] = useState(false)
  const [message, setMessage] = useState("")

  async function checkInbox() {
    setChecking(true)
    setMessage("")
    try {
      const { messages } = await api<{ messages: number }>("/poll", {
        method: "POST",
      })
      setMessage(
        messages
          ? `Handled ${plural(messages, "new email")}.`
          : "No new emails."
      )
      reload()
    } catch (reason) {
      setMessage((reason as Error).message)
    } finally {
      setChecking(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Activity"
        description="Every email the system picked up, and what happened to it."
      >
        {can_check_inbox && (
          <div className="flex flex-wrap items-center gap-3">
            <p
              role="status"
              className="text-sm text-muted-foreground empty:hidden"
            >
              {message}
            </p>
            <Button onClick={checkInbox} disabled={checking}>
              <RefreshCw
                className={checking ? "motion-safe:animate-spin" : ""}
                aria-hidden
              />
              {checking ? "Checking…" : "Check inbox now"}
            </Button>
          </div>
        )}
      </PageHeader>
      <Card className="gap-0 py-0">
        {error ? (
          <Notice onRetry={reload}>{error}</Notice>
        ) : loading ? (
          <Notice>Loading activity…</Notice>
        ) : !data?.length ? (
          <Notice>No emails yet.</Notice>
        ) : (
          <ul className="divide-y">
            {data.map((event) => (
              <li
                key={event.id}
                className="grid gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)_auto]"
              >
                <StatusBadge status={event.status} />
                <p
                  className={`break-words text-muted-foreground ${event.error ? "" : "line-clamp-3"}`}
                >
                  {event.error ?? event.result?.reason ?? "In progress"}
                  {event.attempts > 1 && ` (${event.attempts} attempts)`}
                </p>
                <time
                  dateTime={event.created_at}
                  className="text-muted-foreground tabular-nums"
                >
                  {formatDate(event.created_at)}
                </time>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}
