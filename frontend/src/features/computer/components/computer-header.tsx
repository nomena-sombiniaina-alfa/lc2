
import {
  ChevronDown,
  ChevronUp,
  Info,
  Trash2,
  LoaderCircle,
  Monitor,
} from 'lucide-react'
import { useState } from 'react'

import { ComputerStatus } from './computer-status'
import type { ComputerDetailInterface } from '../services/retrieve-computer'
import { ComputerDetails } from './computer-detail'

interface ComputerHeaderProps {
  computer: ComputerDetailInterface
  isDeleting: boolean
  onDelete: () => void
}

export function ComputerHeader({
  computer,
  isDeleting,
  onDelete,
}: ComputerHeaderProps) {
  const [showDetails, setShowDetails] = useState(false)

  const status = 'status' in computer ? computer.status : undefined

  return (
    <>
      <header className="z-10 flex shrink-0 items-center gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-surface-muted text-muted-foreground">
          <Monitor size={21} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h1 className="truncate font-display text-base font-bold sm:text-lg">
              {computer.hostname}
            </h1>

            {computer.isDeleted ? (
              <span className="rounded-full bg-danger/10 px-2.5 py-1 text-xs font-medium text-danger">
                Deleted
              </span>
            ) : status === 'online' || status === 'stale' || status === 'dead' ? (
              <ComputerStatus status={status} />
            ) : null}
          </div>

          <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-sm">
            {computer.os}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowDetails(value => !value)}
          aria-expanded={showDetails}
          aria-controls="computer-details"
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-muted-foreground transition hover:bg-surface-muted hover:text-foreground"
        >
          <Info size={16} />
          <span className="hidden sm:inline">Details</span>
          {showDetails ? (
            <ChevronUp size={15} />
          ) : (
            <ChevronDown size={15} />
          )}
        </button>

        {!computer.isDeleted && (
          <button
            type="button"
            onClick={onDelete}
            disabled={isDeleting}
            aria-label="Delete computer"
            title="Delete computer"
            className="grid size-9 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition hover:border-danger/30 hover:bg-danger/10 hover:text-danger disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Trash2 size={17} />
            )}
          </button>
        )}
      </header>

      {showDetails && (
        <div id="computer-details" className="shrink-0">
          <ComputerDetails computer={computer} />
        </div>
      )}
    </>
  )
}
