type ComputerStatusValue = 'online' | 'stale' | 'dead'

const statusConfig: Record<
  ComputerStatusValue,
  { label: string; dot: string; text: string; background: string }
> = {
  online: {
    label: 'Online',
    dot: 'bg-success',
    text: 'text-success',
    background: 'bg-success/10',
  },
  stale: {
    label: 'Inactive',
    dot: 'bg-warning',
    text: 'text-warning',
    background: 'bg-warning/10',
  },
  dead: {
    label: 'Offline',
    dot: 'bg-muted-foreground',
    text: 'text-muted-foreground',
    background: 'bg-surface-muted',
  },
}

export function ComputerStatus({
  status,
}: {
  status: ComputerStatusValue
}) {
  const config = statusConfig[status]

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ${config.background} ${config.text}`}
    >
      <span className={`size-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}