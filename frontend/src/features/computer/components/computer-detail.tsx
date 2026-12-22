
import {
  CalendarDays,
  Clock3,
  Folder,
  Monitor,
  User,
  UserRound,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'
import type { ComputerDetailInterface } from '../services/retrieve-computer'

interface ComputerDetailsProps {
  computer: ComputerDetailInterface
}

interface DetailItemProps {
  label: string
  value: string | null | undefined
  icon: LucideIcon
}

function DetailItem({ label, value, icon: Icon }: DetailItemProps) {
  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <div className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md bg-surface-muted text-muted-foreground">
        <Icon size={14} strokeWidth={1.8} />
      </div>

      <div className="min-w-0">
        <dt className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </dt>

        <dd
          className="mt-0.5 break-words text-xs font-medium leading-5 text-foreground"
          title={value || undefined}
        >
          {value || '—'}
        </dd>
      </div>
    </div>
  )
}

export function ComputerDetails({ computer }: ComputerDetailsProps) {
  const details: DetailItemProps[] = [
    {
      label: 'Last seen',
      value: computer.lastSeen,
      icon: Clock3,
    },
    {
      label: 'Created at',
      value: computer.createdAt,
      icon: CalendarDays,
    },
    {
      label: 'Owner',
      value: computer.owner,
      icon: UserRound,
    },
    {
      label: 'Installation user',
      value: computer.installationUser,
      icon: User,
    },
    {
      label: 'Home user',
      value: computer.homeUser,
      icon: User,
    },
    {
      label: 'Operating system',
      value: [
        computer.osRelease,
        computer.osVersion,
        computer.architecture,
      ].filter(Boolean).join(' · ') || computer.os,
      icon: Monitor,
    },
    {
      label: 'Installation path',
      value: computer.installationPath,
      icon: Folder,
    },
  ]

  return (
    <section className="shrink-0 border-b border-border bg-surface px-4 py-3 sm:px-6">
      <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3 xl:grid-cols-4">
        {details.map(detail => (
          <DetailItem key={detail.label} {...detail} />
        ))}
      </dl>
    </section>
  )
}
