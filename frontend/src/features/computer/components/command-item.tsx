
import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  Clock3,
  Terminal,
  CornerDownRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

import type { CommandListItem } from '../services/list-commands'

interface CommandItemProps {
  command: CommandListItem
}

interface ExpandableCodeProps {
  content: string
}

const MAX_HEIGHT = 300

function formatDate(value: string | null | undefined): string {
  if (!value) return '—'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

function ExpandableCode({ content }: ExpandableCodeProps) {
  const codeRef = useRef<HTMLPreElement>(null)

  const [isExpanded, setIsExpanded] = useState(false)
  const [isOverflowing, setIsOverflowing] = useState(false)

  useEffect(() => {
    const element = codeRef.current

    if (!element) return

    const checkOverflow = () => {
      setIsOverflowing(element.scrollHeight > MAX_HEIGHT)
    }

    checkOverflow()

    const observer = new ResizeObserver(checkOverflow)

    observer.observe(element)

    return () => observer.disconnect()
  }, [content])

  return (
    <div>
      <pre
        ref={codeRef}
        style={{
          maxHeight: isExpanded ? undefined : `${MAX_HEIGHT}px`,
        }}
        className="overflow-x-auto overflow-y-hidden whitespace-pre-wrap wrap-break-word px-4 py-3 font-mono text-[13px] leading-6 text-foreground"
      >
        {content}
      </pre>

      {isOverflowing && (
        <button
          type="button"
          onClick={() => setIsExpanded((previous) => !previous)}
          className="flex w-full items-center justify-center gap-1.5 border-t border-border bg-surface-muted/50 px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
        >
          {isExpanded ? (
            <>
              <ChevronUp size={14} />
              Show less
            </>
          ) : (
            <>
              <ChevronDown size={14} />
              Show all
            </>
          )}
        </button>
      )}
    </div>
  )
}

export function CommandItem({ command }: CommandItemProps) {
  const hasResponse =
    command.response !== null && command.response !== undefined

  return (
    <article className="space-y-3">
      {/* Command */}
      <section className="overflow-hidden rounded-xl border border-border bg-surface">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Terminal size={15} className="shrink-0 text-muted-foreground" />

            <span className="text-xs font-semibold text-foreground">
              Command
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                hasResponse
                  ? 'bg-success/10 text-success'
                  : 'bg-warning/10 text-warning'
              }`}
            >
              {hasResponse ? (
                <CheckCircle2 size={11} />
              ) : (
                <Clock3 size={11} />
              )}

              {hasResponse ? 'Completed' : 'Waiting'}
            </span>
          </div>

          <time
            dateTime={command.createdAt}
            className="shrink-0 text-xs text-muted-foreground"
            title={formatDate(command.createdAt)}
          >
            {formatDate(command.createdAt)}
          </time>
        </header>

        <ExpandableCode content={command.script} />
      </section>

      {/* Response */}
      {hasResponse && (
        <div className="ml-4 flex gap-3 sm:ml-8">
          <div className="mt-3 shrink-0 text-muted-foreground">
            <CornerDownRight size={16} />
          </div>

          <section className="min-w-0 flex-1 overflow-hidden rounded-xl border border-border bg-surface">
            <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
              <span className="text-xs font-semibold text-foreground">
                Response
              </span>

              {command.completedAt && (
                <time
                  dateTime={command.completedAt}
                  className="text-xs text-muted-foreground"
                  title={formatDate(command.completedAt)}
                >
                  {formatDate(command.completedAt)}
                </time>
              )}
            </header>

            <ExpandableCode content={command.response!} />
          </section>
        </div>
      )}
    </article>
  )
}
