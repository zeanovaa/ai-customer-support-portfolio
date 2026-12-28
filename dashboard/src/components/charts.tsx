import { useState } from "react"

export type Series = { key: string; label: string; color: string }
export type Column = {
  key: string
  label: string
  values: Record<string, number>
}

function ceiling(value: number) {
  const steps = [2, 4, 6, 8, 10, 20, 30, 40, 50]
  return steps.find((step) => step >= value) ?? Math.ceil(value / 100) * 100
}

export function Legend({ series }: { series: Series[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
      {series.map((item) => (
        <li key={item.key} className="flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-[3px]"
            style={{ background: item.color }}
          />
          {item.label}
        </li>
      ))}
    </ul>
  )
}

/** Stacked columns over time. Every column shows its numbers on hover and focus. */
export function StackedColumns({
  columns,
  series,
  caption,
}: {
  columns: Column[]
  series: Series[]
  caption: string
}) {
  const [active, setActive] = useState<number | null>(null)
  const totals = columns.map((column) =>
    series.reduce((sum, item) => sum + (column.values[item.key] ?? 0), 0)
  )
  const max = ceiling(Math.max(1, ...totals))
  const labelEvery = Math.ceil(columns.length / 7)

  return (
    <figure>
      <div className="flex gap-3" onPointerLeave={() => setActive(null)}>
        <div className="flex h-68 flex-col justify-between text-right text-xs leading-none text-muted-foreground tabular-nums">
          <span>{max}</span>
          <span>{max / 2}</span>
          <span>0</span>
        </div>
        <div className="relative flex-1">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 flex h-68 flex-col justify-between py-[5px]"
            aria-hidden
          >
            <hr className="border-grid" />
            <hr className="border-grid" />
            <hr className="border-grid" />
          </div>
          <div className="relative flex h-68 items-stretch py-[5px]">
            {columns.map((column, index) => (
              <button
                key={column.key}
                type="button"
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                aria-label={`${column.label}: ${series
                  .map(
                    (item) => `${item.label} ${column.values[item.key] ?? 0}`
                  )
                  .join(", ")}`}
                className="group relative flex h-full flex-1 cursor-default flex-col-reverse items-center gap-0.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {series
                  .filter((item) => column.values[item.key])
                  .map((item, position, shown) => (
                    <span
                      key={item.key}
                      className={`w-3/5 max-w-6 min-w-1 transition-opacity ${
                        position === shown.length - 1 ? "rounded-t" : ""
                      } ${active !== null && active !== index ? "opacity-50" : ""}`}
                      style={{
                        background: item.color,
                        height: `${(100 * column.values[item.key]) / max}%`,
                      }}
                    />
                  ))}
              </button>
            ))}
          </div>
          <div className="mt-2 flex text-xs text-muted-foreground" aria-hidden>
            {columns.map((column, index) => (
              <span
                key={column.key}
                className="relative h-4 flex-1 text-center whitespace-nowrap"
              >
                {(columns.length - 1 - index) % labelEvery === 0 && (
                  <span className="absolute left-1/2 -translate-x-1/2">
                    {column.label}
                  </span>
                )}
              </span>
            ))}
          </div>
          {active !== null && (
            <div
              className="pointer-events-none absolute top-0 z-10 rounded-lg border bg-popover px-3 py-2 text-sm whitespace-nowrap text-popover-foreground shadow-md"
              style={
                active < columns.length / 2
                  ? { left: `${(100 * (active + 1)) / columns.length}%` }
                  : { right: `${100 - (100 * active) / columns.length}%` }
              }
            >
              <p className="mb-1 text-xs text-muted-foreground">
                {columns[active].label}
              </p>
              {series.map((item) => (
                <p key={item.key} className="flex items-center gap-2">
                  <span
                    className="h-0.5 w-3 rounded-full"
                    style={{ background: item.color }}
                  />
                  <strong className="font-semibold tabular-nums">
                    {columns[active].values[item.key] ?? 0}
                  </strong>
                  <span className="text-muted-foreground">{item.label}</span>
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  )
}

/** Horizontal bars for one measure, with the value at the end of each bar. */
export function BarList({
  rows,
  color,
}: {
  rows: { key: string; label: string; value: number }[]
  color: string
}) {
  const max = Math.max(1, ...rows.map((row) => row.value))
  return (
    <ul className="flex flex-col gap-3.5">
      {rows.map((row) => (
        <li key={row.key} className="text-sm">
          <p className="mb-1">{row.label}</p>
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 rounded-r"
              style={{
                background: color,
                width: `calc((100% - 2.5rem) * ${row.value / max})`,
                minWidth: "2px",
              }}
            />
            <span className="font-medium tabular-nums">{row.value}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}
