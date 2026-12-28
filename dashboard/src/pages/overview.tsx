import { ArrowRight } from "lucide-react"
import { useMemo, useState } from "react"
import { BarList, Legend, StackedColumns } from "@/components/charts"
import { Notice, PageHeader, Segments } from "@/components/page"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useApi } from "@/lib/api"
import { formatAgo, label, percent } from "@/lib/format"
import type { SupportEvent, Ticket } from "@/lib/types"

const SERIES = [
  { key: "answered", label: "Answered by AI", color: "var(--series-answered)" },
  {
    key: "escalated",
    label: "Sent to a colleague",
    color: "var(--series-escalated)",
  },
  { key: "open", label: "Open", color: "var(--series-open)" },
]

function lastDays(count: number) {
  const today = new Date()
  return Array.from(
    { length: count },
    (_, index) =>
      new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() - (count - 1 - index)
      )
  )
}

function countBy(tickets: Ticket[], key: (ticket: Ticket) => string) {
  const counts: Record<string, number> = {}
  for (const ticket of tickets) {
    counts[key(ticket)] = (counts[key(ticket)] ?? 0) + 1
  }
  return counts
}

function Stat({
  title,
  value,
  note,
}: {
  title: string
  value: string
  note: string
}) {
  return (
    <div className="bg-card p-4 lg:p-5">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{note}</p>
    </div>
  )
}

export function OverviewPage() {
  const [days, setDays] = useState(14)
  const tickets = useApi<Ticket[]>("/tickets")
  const events = useApi<SupportEvent[]>("/events")

  const view = useMemo(() => {
    const dates = lastDays(days)
    const start = dates[0].getTime()
    const recent = (tickets.data ?? []).filter(
      (ticket) => new Date(ticket.created_at).getTime() >= start
    )
    const status = countBy(recent, (ticket) => ticket.status)
    const categories = countBy(recent, (ticket) => ticket.category ?? "")
    return {
      total: recent.length,
      answered: status.answered ?? 0,
      escalated: status.escalated ?? 0,
      failed: (events.data ?? []).filter(
        (event) =>
          event.status === "failed" &&
          new Date(event.created_at).getTime() >= start
      ).length,
      series: SERIES.filter((item) => item.key !== "open" || status.open),
      columns: dates.map((date) => ({
        key: date.toISOString(),
        label: date.toLocaleDateString(undefined, {
          day: "numeric",
          month: "short",
        }),
        values: countBy(
          recent.filter(
            (ticket) =>
              new Date(ticket.created_at).toDateString() === date.toDateString()
          ),
          (ticket) => ticket.status
        ),
      })),
      categories: Object.entries(categories)
        .map(([key, value]) => ({ key, label: label(key), value }))
        .sort((a, b) => b.value - a.value),
      waiting: recent.filter((ticket) => ticket.status === "escalated"),
    }
  }, [days, tickets.data, events.data])

  return (
    <>
      <PageHeader title="Overview">
        <Segments
          label="Period"
          value={days}
          onChange={setDays}
          options={[7, 14, 30].map((value) => ({
            value,
            label: `${value} days`,
          }))}
        />
      </PageHeader>

      {tickets.error ? (
        <Card>
          <Notice onRetry={tickets.reload}>{tickets.error}</Notice>
        </Card>
      ) : (
        <div
          className={`flex flex-col gap-6 transition-opacity ${tickets.loading ? "opacity-50" : ""}`}
        >
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border lg:grid-cols-4">
            <Stat
              title="Tickets"
              value={view.total.toLocaleString()}
              note={`in the last ${days} days`}
            />
            <Stat
              title="Answered by AI"
              value={percent(view.answered, view.total)}
              note={`${view.answered} without a colleague`}
            />
            <Stat
              title="Sent to a colleague"
              value={percent(view.escalated, view.total)}
              note={`${view.escalated} by the escalation rules`}
            />
            <Stat
              title="Failed emails"
              value={events.error ? "–" : view.failed.toLocaleString()}
              note={
                events.error
                  ? "Could not be loaded"
                  : view.failed
                    ? "See Activity for the reason"
                    : "Nothing to fix"
              }
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
            <Card>
              <CardHeader>
                <CardTitle>Tickets per day</CardTitle>
                <Legend series={view.series} />
              </CardHeader>
              <CardContent>
                <StackedColumns
                  columns={view.columns}
                  series={view.series}
                  caption={`Tickets per day in the last ${days} days`}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>What customers ask about</CardTitle>
              </CardHeader>
              <CardContent>
                {view.categories.length ? (
                  <BarList
                    rows={view.categories}
                    color="var(--series-answered)"
                  />
                ) : (
                  <Notice>No tickets in this period.</Notice>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="gap-0 pb-0">
            <CardHeader className="border-b">
              <CardTitle>Waiting for a colleague</CardTitle>
            </CardHeader>
            {view.waiting.length ? (
              <ul className="divide-y">
                {view.waiting.slice(0, 6).map((ticket) => (
                  <li key={ticket.id}>
                    <a
                      href={`#tickets/${ticket.id}`}
                      className="flex items-center gap-4 px-4 py-3 outline-none hover:bg-muted/60 focus-visible:bg-muted"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">
                          {ticket.subject || "No subject"}
                        </span>
                        <span className="block truncate text-muted-foreground">
                          {label(ticket.category)}
                          {ticket.proposed_action &&
                            `, next step: ${label(ticket.proposed_action).toLowerCase()}`}
                        </span>
                      </span>
                      <span className="text-muted-foreground max-sm:hidden">
                        {formatAgo(ticket.updated_at)}
                      </span>
                      <ArrowRight
                        className="size-4 text-muted-foreground"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Notice>Nobody is waiting in this period.</Notice>
            )}
          </Card>
        </div>
      )}
    </>
  )
}
