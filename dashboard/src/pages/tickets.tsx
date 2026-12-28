import { ArrowLeft, BookOpenText } from "lucide-react"
import { useMemo, useState } from "react"
import { Notice, PageHeader, SearchField, Segments } from "@/components/page"
import { StatusBadge } from "@/components/status-badge"
import { Card } from "@/components/ui/card"
import { useApi } from "@/lib/api"
import { formatAgo, formatDate, label } from "@/lib/format"
import type { Message, Ticket } from "@/lib/types"

type Filter = "all" | Ticket["status"]

function Decision({ decision }: { decision: Message["decision"] }) {
  if (!decision?.reason) return null
  return (
    <details className="group rounded-lg border border-dashed px-3 py-2 text-sm">
      <summary className="cursor-pointer text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground focus-visible:underline">
        {decision.action === "escalate"
          ? "Why this went to a colleague"
          : "How the AI found this answer"}
      </summary>
      <p className="mt-2 max-w-prose">{decision.reason}</p>
      {!!decision.sources?.length && (
        <>
          <p className="mt-3 mb-1 text-muted-foreground">Articles it read</p>
          <ul className="flex flex-col gap-1">
            {decision.sources.map((source) => {
              const [section, ...title] = source.split("/")
              return (
                <li key={source} className="flex gap-2">
                  <BookOpenText
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                  <span>
                    {title.join("/")}{" "}
                    <span className="text-muted-foreground">
                      in {label(section).toLowerCase()}
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </details>
  )
}

function Conversation({ ticket }: { ticket: Ticket }) {
  const messages = useApi<Message[]>(`/tickets/${ticket.id}/messages`)
  return (
    <Card className="gap-0 py-0">
      <div className="border-b p-4">
        <a
          href="#tickets"
          className="mb-3 inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground lg:hidden"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All tickets
        </a>
        <h2 className="text-lg leading-snug font-semibold text-balance">
          {ticket.subject || "No subject"}
        </h2>
        <p className="mt-0.5 break-all text-muted-foreground">
          {ticket.customer_email}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
          <StatusBadge status={ticket.status} />
          <span>{label(ticket.category)}</span>
          {ticket.proposed_action && (
            <span className="font-medium text-foreground">
              Next step: {label(ticket.proposed_action).toLowerCase()}
            </span>
          )}
        </div>
      </div>
      {messages.error ? (
        <Notice onRetry={messages.reload}>{messages.error}</Notice>
      ) : messages.loading ? (
        <Notice>Loading the conversation…</Notice>
      ) : !messages.data?.length ? (
        <Notice>This ticket has no messages.</Notice>
      ) : (
        <ol className="flex flex-col gap-4 p-4">
          {messages.data.map((message) => (
            <li key={message.id} className="flex flex-col gap-3">
              <div
                className={`max-w-[92%] rounded-xl px-4 py-3 ${
                  message.direction === "out"
                    ? "self-end rounded-br-sm bg-accent text-accent-foreground"
                    : "self-start rounded-bl-sm border"
                }`}
              >
                <p className="mb-1.5 text-xs text-muted-foreground">
                  {message.direction === "out" ? "ZeaNova Support" : "Customer"}
                  , {formatDate(message.created_at)}
                </p>
                <p className="leading-relaxed break-words whitespace-pre-wrap">
                  {message.body}
                </p>
              </div>
              <Decision decision={message.decision} />
            </li>
          ))}
        </ol>
      )}
    </Card>
  )
}

export function TicketsPage({ selectedId }: { selectedId: number | null }) {
  const tickets = useApi<Ticket[]>("/tickets")
  const [filter, setFilter] = useState<Filter>("all")
  const [category, setCategory] = useState("")
  const [search, setSearch] = useState("")

  const all = useMemo(() => tickets.data ?? [], [tickets.data])
  const categories = [...new Set(all.map((ticket) => ticket.category ?? ""))]
  const matching = useMemo(() => {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean)
    return all.filter((ticket) => {
      const text = `${ticket.subject} ${ticket.customer_email}`.toLowerCase()
      return (
        (!category || ticket.category === category) &&
        words.every((word) => text.includes(word))
      )
    })
  }, [all, category, search])
  const shown = matching.filter(
    (ticket) => filter === "all" || ticket.status === filter
  )
  const selected = all.find((ticket) => ticket.id === selectedId)
  const count = (status: Ticket["status"]) =>
    matching.filter((ticket) => ticket.status === status).length

  return (
    <>
      <div className={selected ? "max-lg:hidden" : ""}>
        <PageHeader title="Tickets" />
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div className="w-full sm:w-64">
            <SearchField
              label="Search subject or email"
              value={search}
              onChange={setSearch}
            />
          </div>
          <select
            aria-label="Category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-8 rounded-lg border border-input bg-card px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">All categories</option>
            {categories.filter(Boolean).map((slug) => (
              <option key={slug} value={slug}>
                {label(slug)}
              </option>
            ))}
          </select>
          <Segments<Filter>
            label="Status"
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "All", count: matching.length },
              {
                value: "answered",
                label: "Answered",
                count: count("answered"),
              },
              {
                value: "escalated",
                label: "Escalated",
                count: count("escalated"),
              },
              { value: "open", label: "Open", count: count("open") },
            ]}
          />
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <Card className={`gap-0 py-0 ${selected ? "max-lg:hidden" : ""}`}>
          {tickets.error ? (
            <Notice onRetry={tickets.reload}>{tickets.error}</Notice>
          ) : tickets.loading ? (
            <Notice>Loading tickets…</Notice>
          ) : !shown.length ? (
            <Notice>
              {all.length
                ? "No tickets match these filters."
                : "No tickets yet."}
            </Notice>
          ) : (
            <ul className="divide-y lg:max-h-[calc(100svh-13rem)] lg:overflow-y-auto">
              {shown.map((ticket) => (
                <li key={ticket.id}>
                  <a
                    href={`#tickets/${ticket.id}`}
                    aria-current={ticket.id === selectedId || undefined}
                    className="block px-4 py-3 outline-none hover:bg-muted/60 focus-visible:bg-muted aria-[current=true]:bg-accent"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-medium">
                        {ticket.subject || "No subject"}
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {formatAgo(ticket.updated_at)}
                      </span>
                    </span>
                    <span className="mt-1 flex items-center justify-between gap-3 text-muted-foreground">
                      <span className="truncate">{ticket.customer_email}</span>
                      <StatusBadge status={ticket.status} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>
        {selected ? (
          <Conversation key={selected.id} ticket={selected} />
        ) : (
          <Card className="max-lg:hidden">
            <Notice>Choose a ticket to read the conversation.</Notice>
          </Card>
        )}
      </div>
    </>
  )
}
