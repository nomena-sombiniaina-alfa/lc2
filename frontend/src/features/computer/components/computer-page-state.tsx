import type { ReactNode } from 'react'
import { AlertCircle, LoaderCircle, Monitor } from 'lucide-react'

interface ComputerPageStateProps {
  title: string
  message?: string
  loading?: boolean
  action?: ReactNode
}

export function ComputerPageState({
  title,
  message,
  loading = false,
  action,
}: ComputerPageStateProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
      <div className="grid size-14 place-items-center rounded-2xl border border-border bg-surface text-muted-foreground">
        {loading ? (
          <LoaderCircle size={25} className="animate-spin" />
        ) : (
          <Monitor size={25} />
        )}
      </div>

      <h2 className="font-display text-xl font-bold">{title}</h2>

      {message && (
        <p className="max-w-sm text-sm leading-6 text-muted-foreground">
          {message}
        </p>
      )}

      {action}
    </div>
  )
}

export function InlineError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex shrink-0 items-center gap-2 border-b border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger sm:px-6"
    >
      <AlertCircle size={17} className="shrink-0" />
      <span>{message}</span>
    </div>
  )
}