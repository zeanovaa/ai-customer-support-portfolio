import { Notice, PageHeader } from "@/components/page"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useApi } from "@/lib/api"
import { label } from "@/lib/format"
import type { EvalGroup } from "@/lib/types"

const NAMES: Record<string, string> = {
  sections: "Full sections",
  rag: "RAG search",
}

const CHECKS: Record<string, string> = {
  ActionMatches: "Right choice: reply or escalate",
  HasFacts: "Reply has the right facts",
  SectionMatches: "Right category",
  FoundSource: "Read the right article",
}

const show = (value: number | null) =>
  value === null ? "–" : `${value.toFixed(1)}%`

function rows(groups: EvalGroup[]) {
  return [
    {
      name: "Passed every check",
      values: groups.map((group) => show(group.passed)),
    },
    ...Object.entries(CHECKS).map(([key, name]) => ({
      name,
      values: groups.map((group) => show(group.checks[key])),
    })),
    {
      name: "Tokens per email (median)",
      values: groups.map((group) => group.tokens.toLocaleString()),
    },
    {
      name: "Seconds per email (median)",
      values: groups.map((group) => group.seconds.toFixed(1)),
    },
  ]
}

export function EvalsPage() {
  const { data, error, loading, reload } = useApi<EvalGroup[]>("/evals")
  const groups = data ?? []
  const cases = [
    ...new Set(groups.flatMap((group) => Object.keys(group.failures))),
  ].sort(
    (a, b) =>
      Math.max(...groups.map((group) => group.failures[b] ?? 0)) -
        Math.max(...groups.map((group) => group.failures[a] ?? 0)) ||
      a.localeCompare(b)
  )
  const name = (group: EvalGroup) => NAMES[group.name] ?? label(group.name)

  return (
    <>
      <PageHeader
        title="Quality"
        description={
          groups.length
            ? `${groups[0].emails} test emails, each answered ${groups[0].runs} times per method. Full sections gives the AI whole chapters of the knowledge base. RAG search gives it only the articles that fit the question.`
            : undefined
        }
      />
      {error ? (
        <Card>
          <Notice onRetry={reload}>{error}</Notice>
        </Card>
      ) : loading ? (
        <Card>
          <Notice>Loading results…</Notice>
        </Card>
      ) : !groups.length ? (
        <Card>
          <Notice>No test results yet. Run evals.compare to add them.</Notice>
        </Card>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Results per method</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-0">
                      <span className="sr-only">Measure</span>
                    </TableHead>
                    {groups.map((group) => (
                      <TableHead key={group.name} className="text-right">
                        {name(group)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows(groups).map((row, index) => (
                    <TableRow
                      key={row.name}
                      className={index === 0 ? "font-semibold" : ""}
                    >
                      <TableCell className="py-2.5 pl-0 whitespace-normal">
                        {row.name}
                      </TableCell>
                      {row.values.map((value, column) => (
                        <TableCell
                          key={groups[column].name}
                          className="text-right tabular-nums"
                        >
                          {value}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Emails that failed at least once</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-0">Test email</TableHead>
                    {groups.map((group) => (
                      <TableHead key={group.name} className="text-right">
                        {name(group)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cases.map((key) => (
                    <TableRow key={key}>
                      <TableCell className="pl-0 whitespace-normal">
                        {label(key)}
                      </TableCell>
                      {groups.map((group) => {
                        const failed = group.failures[key] ?? 0
                        return (
                          <TableCell
                            key={group.name}
                            className={`text-right tabular-nums ${failed ? "" : "text-muted-foreground"}`}
                          >
                            {failed ? `${failed} of ${group.runs}` : "passed"}
                          </TableCell>
                        )
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
