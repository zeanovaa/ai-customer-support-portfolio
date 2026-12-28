import {
  CircleAlert,
  CircleCheck,
  CircleDashed,
  CircleSlash,
  UserRound,
} from "lucide-react"

const STYLES = {
  answered: { icon: CircleCheck, color: "text-status-good" },
  processed: { icon: CircleCheck, color: "text-status-good" },
  escalated: { icon: UserRound, color: "text-status-warn" },
  failed: { icon: CircleAlert, color: "text-status-bad" },
  skipped: { icon: CircleSlash, color: "text-muted-foreground" },
}

export function StatusBadge({ status }: { status: string }) {
  const { icon: Icon, color } = STYLES[status as keyof typeof STYLES] ?? {
    icon: CircleDashed,
    color: "text-muted-foreground",
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-sm whitespace-nowrap capitalize">
      <Icon className={`size-4 ${color}`} aria-hidden />
      {status}
    </span>
  )
}
