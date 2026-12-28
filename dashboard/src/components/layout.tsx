import {
  Activity,
  BookOpenText,
  ChartNoAxesColumn,
  FlaskConical,
  Inbox,
  LogIn,
  LogOut,
  Moon,
  Sun,
} from "lucide-react"
import { type ReactNode, useEffect, useRef } from "react"
import { useTheme } from "@/components/theme-provider"
import { useSession } from "@/lib/session"

const PAGES = [
  { id: "overview", label: "Overview", icon: ChartNoAxesColumn },
  { id: "tickets", label: "Tickets", icon: Inbox },
  { id: "knowledge-base", label: "Knowledge base", icon: BookOpenText },
  { id: "evals", label: "Quality", icon: FlaskConical },
  { id: "activity", label: "Activity", icon: Activity },
]

// Visitors see invented data on these pages.
const SAMPLE_PAGES = ["overview", "tickets", "activity"]

const item =
  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm whitespace-nowrap outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-foreground"

function ThemeButton() {
  const { theme, setTheme } = useTheme()
  const dark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  const Icon = dark ? Sun : Moon
  return (
    <button
      type="button"
      className={item}
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Use light colors" : "Use dark colors"}
    >
      <Icon className="size-4" aria-hidden />
      <span className="max-lg:hidden">{dark ? "Light" : "Dark"} colors</span>
    </button>
  )
}

function SessionButton() {
  const { logged_in, logOut } = useSession()
  return logged_in ? (
    <button
      type="button"
      className={item}
      onClick={logOut}
      aria-label="Log out"
    >
      <LogOut className="size-4" aria-hidden />
      <span className="max-lg:hidden">Log out</span>
    </button>
  ) : (
    <a href="#login" className={item}>
      <LogIn className="size-4" aria-hidden />
      Log in
    </a>
  )
}

export function Layout({
  page,
  children,
}: {
  page: string
  children: ReactNode
}) {
  const nav = useRef<HTMLElement>(null)
  const { logged_in } = useSession()
  const showsSamples = !logged_in && SAMPLE_PAGES.includes(page)

  // On a phone the page links scroll sideways, so keep the active one visible.
  useEffect(() => {
    nav.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: "nearest", inline: "center" })
  }, [page])

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[232px_1fr]">
      <aside className="sticky top-0 z-20 flex flex-col bg-sidebar text-sidebar-foreground lg:h-svh lg:p-3">
        <div className="flex items-center justify-between px-4 pt-3 lg:px-3 lg:pt-3 lg:pb-6">
          <p className="leading-tight font-semibold text-sidebar-accent-foreground">
            ZeaNova
            <span className="ml-1.5 font-normal text-sidebar-foreground lg:ml-0 lg:block lg:text-sm">
              Customer support
            </span>
          </p>
          <div className="flex lg:hidden">
            <ThemeButton />
            <SessionButton />
          </div>
        </div>
        <nav
          ref={nav}
          aria-label="Pages"
          className="flex gap-1 overflow-x-auto px-2 py-2 lg:flex-col lg:p-0"
        >
          {PAGES.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === page ? "page" : undefined}
              className={`${item} aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium aria-[current=page]:text-sidebar-accent-foreground`}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              {label}
            </a>
          ))}
        </nav>
        <div className="mt-auto hidden flex-col gap-1 lg:flex">
          <ThemeButton />
          <SessionButton />
        </div>
      </aside>
      <main className="mx-auto w-full max-w-6xl min-w-0 px-4 py-6 lg:px-8 lg:py-8">
        {showsSamples && (
          <p className="mb-6 rounded-lg bg-accent px-4 py-2.5 text-sm text-accent-foreground">
            This is a demo. The customers and emails are invented, the answers
            were written by the AI.
          </p>
        )}
        {children}
      </main>
    </div>
  )
}
