import { Monitor } from 'lucide-react'
import type { ComputerListItemInterface } from '../../computers/services/list-computers'


interface ComputerSidebarItemProps {
  computer: ComputerListItemInterface
  active: boolean
  onClick: () => void
}

const statusStyles = {
  online: 'bg-success',
  stale: 'bg-warning',
  dead: 'bg-muted-foreground',
} as const

export function ComputerSidebarItem({
  computer,
  active,
  onClick,
}: ComputerSidebarItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`flex w-56 shrink-0 items-center gap-3 rounded-xl border p-3 text-left transition md:w-full ${
        active
          ? 'border-primary/25 bg-primary/5'
          : 'border-transparent hover:border-border hover:bg-surface-muted'
      }`}
    >
      <div
        className={`grid size-9 shrink-0 place-items-center rounded-lg ${
          active
            ? 'bg-primary/10 text-primary'
            : 'bg-surface-muted text-muted-foreground'
        }`}
      >
        <Monitor size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {computer.hostname}
        </p>

        <div className="mt-1 flex min-w-0 items-center gap-1.5">
          <span
            className={`size-1.5 shrink-0 rounded-full ${statusStyles[computer.status]}`}
          />
          <span className="truncate text-xs text-muted-foreground">
            {computer.os || 'Unknown OS'}
          </span>
        </div>
      </div>

      {!!computer.newResponses && (
        <span className="grid min-w-5 place-items-center rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
          {computer.newResponses}
        </span>
      )}
    </button>
  )
}