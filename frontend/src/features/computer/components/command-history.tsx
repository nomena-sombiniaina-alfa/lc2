
import {
  AlertCircle,
  LoaderCircle,
  MessageSquare,
  MonitorX,
} from 'lucide-react'

import { useCommandHistory } from '../hooks/use-command-history'
import { useCommandAutoScroll } from '../hooks/use-command-auto-scroll'

import type { ComputerDetailInterface } from '../services/retrieve-computer'
import { getApiErrorMessage } from '../../../shared/constants/api-errors'
import { CommandItem } from './command-item'

interface CommandHistoryProps {
  computer: ComputerDetailInterface
}

export function CommandHistory({ computer }: CommandHistoryProps) {
  const {
    data,
    isPending,
    isError,
    error,
    refetch,
  } = useCommandHistory(computer.id)

  const commands = data ?? []
  const containerRef = useCommandAutoScroll(commands.length)

  const hasCommands = commands.length > 0
  const hasInitialError = isError && !data

  return (
    <div
      ref={containerRef}
      className="
        h-full min-h-0 min-w-0 w-full
        overflow-y-auto overflow-x-hidden
        overscroll-contain
      "
    >
      <div className="
        mx-auto flex w-full max-w-4xl flex-col
        px-4 py-6 sm:px-7 sm:py-8
      ">
        {isPending && !data && (
          <div className="grid min-h-40 place-items-center">
            <LoaderCircle
              className="animate-spin text-muted-foreground"
              size={25}
            />
          </div>
        )}

        {hasInitialError && (
          <div
            role="alert"
            className="
              mx-auto mt-10 flex w-full max-w-md flex-col
              items-center gap-3 rounded-2xl border
              border-danger/20 bg-surface p-6 text-center
            "
          >
            <div className="grid size-11 place-items-center rounded-full bg-danger/10 text-danger">
              <AlertCircle size={21} />
            </div>

            <h2 className="font-semibold">
              Unable to load command history
            </h2>

            <p className="text-sm leading-6 text-muted-foreground">
              {getApiErrorMessage(error)}
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="
                rounded-lg px-3 py-2 text-sm font-semibold
                text-primary transition hover:bg-primary/10
              "
            >
              Try again
            </button>
          </div>
        )}

        {isError && data && (
          <div
            role="status"
            className="
              mb-5 flex shrink-0 items-center gap-2
              rounded-lg border border-warning/20
              bg-warning/5 px-3 py-2 text-xs text-warning
            "
          >
            <AlertCircle size={15} className="shrink-0" />
            <span>
              Could not refresh the history. Displaying the last available data.
            </span>
          </div>
        )}

        {computer.isDeleted && (
          <div className="
            mb-6 flex shrink-0 items-start gap-3
            rounded-xl border border-border bg-surface px-4 py-3
          ">
            <MonitorX
              size={19}
              className="mt-0.5 shrink-0 text-muted-foreground"
            />

            <div>
              <p className="text-sm font-semibold">
                Computer deleted
              </p>

              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                This machine is no longer available. Its recorded command
                history remains accessible in read-only mode.
              </p>
            </div>
          </div>
        )}

        {!isPending && !isError && !hasCommands && !computer.isDeleted && (
          <div className="
            flex min-h-64 flex-col items-center
            justify-center py-16 text-center
          ">
            <div className="
              grid size-14 place-items-center rounded-2xl
              border border-border bg-surface text-muted-foreground
            ">
              <MessageSquare size={23} />
            </div>

            <h2 className="mt-5 font-display text-lg font-bold">
              No commands yet
            </h2>

            <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
              Send a command using the composer below. The command and its
              response will appear here.
            </p>
          </div>
        )}

        {!isPending && !isError && !hasCommands && computer.isDeleted && (
          <div className="flex min-h-40 items-center justify-center py-12 text-center">
            <p className="text-sm text-muted-foreground">
              No command history was recorded for this computer.
            </p>
          </div>
        )}

        {hasCommands && (
          <div className="flex flex-col gap-6">
            {commands.map(command => (
              <CommandItem
                key={command.id}
                command={command}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
