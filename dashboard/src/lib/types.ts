export type Session = {
  logged_in: boolean
  can_check_inbox: boolean
}

export type TicketStatus = "open" | "answered" | "escalated"

export type SupportEvent = {
  id: number
  status: "processing" | "processed" | "skipped" | "failed"
  attempts: number
  error: string | null
  result: { reason?: string; action?: string } | null
  created_at: string
}

export type Ticket = {
  id: number
  subject: string
  customer_email: string
  category: string | null
  status: TicketStatus
  proposed_action: string | null
  created_at: string
  updated_at: string
}

export type Message = {
  id: number
  direction: "in" | "out"
  from_address: string
  body: string
  created_at: string
  /** What the AI decided about an incoming message. Null for replies. */
  decision: {
    action?: "reply" | "escalate"
    reason?: string
    sources?: string[] | null
  } | null
}

export type Entry = {
  id: number
  section: string
  title: string
  content: string
  updated_at: string
}

export type EvalGroup = {
  name: string
  runs: number
  emails: number
  last_run: string
  model: string
  passed: number
  checks: Record<string, number | null>
  tokens: number
  seconds: number
  failures: Record<string, number>
}
