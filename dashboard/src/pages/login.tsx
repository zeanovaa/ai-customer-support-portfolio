import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { api } from "@/lib/api"

export function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError("")
    try {
      await api("/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      })
      onLogin()
    } catch (reason) {
      setError((reason as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-svh lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col justify-end bg-sidebar p-6 text-sidebar-foreground max-lg:min-h-44 lg:p-12">
        <p className="text-3xl font-semibold tracking-tight text-sidebar-accent-foreground lg:text-5xl">
          ZeaNova
        </p>
        <p className="mt-2 max-w-sm lg:text-lg">
          Customer support for the home and outdoor store.
        </p>
      </div>
      <div className="flex justify-center p-6 lg:items-center">
        <form onSubmit={submit} className="flex w-full max-w-xs flex-col gap-4">
          <h1 className="text-xl font-semibold">Log in</h1>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              required
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <p role="alert" className="text-sm text-status-bad empty:hidden">
            {error}
          </p>
          <Button type="submit" size="lg" disabled={busy}>
            {busy ? "Logging in…" : "Log in"}
          </Button>
          <a
            href="#overview"
            className="text-center text-sm text-muted-foreground hover:text-foreground"
          >
            Back to the demo
          </a>
        </form>
      </div>
    </main>
  )
}
