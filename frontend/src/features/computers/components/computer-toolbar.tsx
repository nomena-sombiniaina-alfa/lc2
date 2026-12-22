import { Search, X, Server } from 'lucide-react'
import type { StatusFilter } from '../hooks/use-computers'

interface ComputerToolbarProps {
    count: number
    total: number
    search: string
    onSearchChange: (value: string) => void
    statusFilter: StatusFilter
    onStatusChange: (value: StatusFilter) => void
    counts: {
        all: number
        online: number
        stale: number
        dead: number
    }
}

export const ComputerToolbar = ({
    count,
    total,
    search,
    onSearchChange,
    statusFilter,
    onStatusChange,
    counts,
}: ComputerToolbarProps) => {
    const filters: {
        label: string
        value: StatusFilter
        count: number
    }[] = [
        { label: 'All', value: 'all', count: counts.all },
        { label: 'Online', value: 'online', count: counts.online },
        { label: 'Stale', value: 'stale', count: counts.stale },
        { label: 'Offline', value: 'dead', count: counts.dead },
    ]

    return (
        <div className="
            flex shrink-0 flex-col gap-4 py-6
            lg:flex-row lg:items-center lg:justify-between
        ">
            <div className="flex items-center gap-3">
                <div className="
                    grid size-10 shrink-0 place-items-center
                    rounded-xl border border-border
                    bg-surface text-primary
                ">
                    <Server size={19} />
                </div>

                <div>
                    <h2 className="
                        font-display text-lg font-extrabold
                    ">
                        Machines
                    </h2>

                    <p className="text-xs text-muted-foreground">
                        {count} of {total} systems
                    </p>
                </div>
            </div>

            <div className="
                flex min-w-0 flex-col gap-3
                sm:flex-row sm:items-center
            ">
                <div className="
                    flex min-w-0 items-center gap-2.5
                    rounded-xl border border-input
                    bg-surface px-3.5 transition
                    focus-within:border-ring
                    focus-within:ring-4 focus-within:ring-ring/10
                    sm:w-64
                ">
                    <Search
                        size={16}
                        className="shrink-0 text-muted-foreground"
                    />

                    <input
                        value={search}
                        onChange={event => onSearchChange(event.target.value)}
                        placeholder="Search machines..."
                        aria-label="Search machines"
                        className="
                            w-full min-w-0 bg-transparent
                            py-2.5 text-sm outline-none
                            placeholder:text-muted-foreground/60
                        "
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label="Clear search"
                            className="
                                grid size-6 shrink-0 place-items-center
                                rounded-md text-muted-foreground
                                hover:bg-secondary
                                hover:text-secondary-foreground
                            "
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>

                <div className="
                    flex min-w-0 items-center gap-1
                    overflow-x-auto rounded-xl border
                    border-border bg-surface p-1
                ">
                    {filters.map(filter => {
                        const selected = statusFilter === filter.value

                        return (
                            <button
                                key={filter.value}
                                type="button"
                                onClick={() => onStatusChange(filter.value)}
                                aria-pressed={selected}
                                className={`
                                    inline-flex shrink-0 items-center
                                    gap-1.5 rounded-lg px-3 py-2
                                    text-xs font-semibold transition
                                    ${selected
                                        ? 'bg-primary text-primary-foreground shadow-sm'
                                        : 'text-muted-foreground hover:bg-secondary hover:text-secondary-foreground'
                                    }
                                `}
                            >
                                {filter.label}

                                <span className={`
                                    text-[10px] tabular-nums
                                    ${selected
                                        ? 'text-primary-foreground/75'
                                        : 'text-muted-foreground/70'
                                    }
                                `}>
                                    {filter.count}
                                </span>
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}