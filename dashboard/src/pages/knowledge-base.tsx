import { ArrowLeft, Pencil } from "lucide-react"
import { useState } from "react"
import { Notice, PageHeader, SearchField } from "@/components/page"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { api, useApi } from "@/lib/api"
import { formatDate, label, plural } from "@/lib/format"
import { useSession } from "@/lib/session"
import type { Entry } from "@/lib/types"

function Article({ entry, onSaved }: { entry: Entry; onSaved: () => void }) {
  const { logged_in } = useSession()
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(entry.title)
  const [content, setContent] = useState(entry.content)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")

  async function save(event: React.FormEvent) {
    event.preventDefault()
    setSaving(true)
    setMessage("")
    try {
      await api<Entry>(`/knowledge-base/${entry.id}`, {
        method: "PUT",
        body: JSON.stringify({ title, content }),
      })
      setEditing(false)
      setMessage("Saved. The AI uses the new text from now on.")
      onSaved()
    } catch (error) {
      setMessage((error as Error).message)
    } finally {
      setSaving(false)
    }
  }

  function cancel() {
    setTitle(entry.title)
    setContent(entry.content)
    setMessage("")
    setEditing(false)
  }

  return (
    <Card className="gap-0 py-0">
      <div className="p-4 lg:p-6">
        <a
          href="#knowledge-base"
          className="mb-3 inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground lg:hidden"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All articles
        </a>
        {editing ? (
          <form onSubmit={save} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                required
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="content">Text</Label>
              <Textarea
                id="content"
                required
                value={content}
                onChange={(event) => setContent(event.target.value)}
                className="min-h-80 leading-relaxed"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </Button>
              <Button type="button" variant="outline" onClick={cancel}>
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-lg leading-snug font-semibold text-balance">
                {entry.title}
              </h2>
              {logged_in && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setMessage("")
                    setEditing(true)
                  }}
                >
                  <Pencil aria-hidden />
                  Edit
                </Button>
              )}
            </div>
            <p className="mt-0.5 text-muted-foreground">
              {label(entry.section)}, updated {formatDate(entry.updated_at)}
            </p>
            <p className="mt-5 max-w-[68ch] text-[0.95rem] leading-relaxed whitespace-pre-wrap">
              {entry.content}
            </p>
          </>
        )}
        <p role="status" className="mt-4 text-muted-foreground empty:hidden">
          {message}
        </p>
      </div>
    </Card>
  )
}

export function KnowledgeBasePage({
  selectedId,
}: {
  selectedId: number | null
}) {
  const { data, error, loading, reload } = useApi<Entry[]>("/knowledge-base")
  const [search, setSearch] = useState("")

  const entries = data ?? []
  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  const matching = entries.filter((entry) => {
    const text = `${entry.title} ${entry.content}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })
  const sections = [...new Set(matching.map((entry) => entry.section))]
  const selected = entries.find((entry) => entry.id === selectedId)

  return (
    <>
      <div className={selected ? "max-lg:hidden" : ""}>
        <PageHeader
          title="Knowledge base"
          description={
            data &&
            `${plural(entries.length, "article")}. The AI answers customers only with facts from these texts.`
          }
        />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className={selected ? "max-lg:hidden" : ""}>
          <SearchField
            label="Search articles"
            value={search}
            onChange={setSearch}
          />
          <Card className="mt-3 gap-0 py-0">
            {error ? (
              <Notice onRetry={reload}>{error}</Notice>
            ) : loading ? (
              <Notice>Loading articles…</Notice>
            ) : !matching.length ? (
              <Notice>No article contains these words.</Notice>
            ) : (
              <nav
                aria-label="Articles"
                className="divide-y lg:max-h-[calc(100svh-14rem)] lg:overflow-y-auto"
              >
                {sections.map((section) => {
                  const inSection = matching.filter(
                    (entry) => entry.section === section
                  )
                  return (
                    <details
                      key={`${section}-${words.length > 0}`}
                      open={words.length > 0 || section === selected?.section}
                    >
                      <summary className="flex cursor-pointer items-center justify-between px-4 py-3 font-medium outline-none hover:bg-muted/60 focus-visible:bg-muted">
                        {label(section)}
                        <span className="font-normal text-muted-foreground tabular-nums">
                          {inSection.length}
                        </span>
                      </summary>
                      <ul className="pb-2">
                        {inSection.map((entry) => (
                          <li key={entry.id}>
                            <a
                              href={`#knowledge-base/${entry.id}`}
                              aria-current={
                                entry.id === selectedId || undefined
                              }
                              className="block px-4 py-1.5 text-muted-foreground outline-none hover:bg-muted/60 hover:text-foreground focus-visible:bg-muted aria-[current=true]:bg-accent aria-[current=true]:text-accent-foreground"
                            >
                              {entry.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )
                })}
              </nav>
            )}
          </Card>
        </div>
        {selected ? (
          <Article key={selected.id} entry={selected} onSaved={reload} />
        ) : (
          <Card className="max-lg:hidden">
            <Notice>Choose an article to read it.</Notice>
          </Card>
        )}
      </div>
    </>
  )
}
