import { useNavigate } from 'react-router'
import {
    ArrowUpRight,
    Clock3,
    MessageSquare,
    Trash2,
} from 'lucide-react'

import type { ComputerListItemInterface } from '../services/list-computers'
import { MachineIcon } from '../../../shared/components/machine-icon'

interface ComputerCardProps {
    computer: ComputerListItemInterface
}

const statusStyles = {
    online: {
        label: 'Online',
        dot: 'bg-success',
        badge: 'bg-success/10 text-success',
    },
    stale: {
        label: 'Stale',
        dot: 'bg-warning',
        badge: 'bg-warning/10 text-warning',
    },
    dead: {
        label: 'Offline',
        dot: 'bg-danger',
        badge: 'bg-danger/10 text-danger',
    },
} as const

export const ComputerCard = ({ computer }: ComputerCardProps) => {
    const navigate = useNavigate()

    const newResponses = computer.newResponses ?? 0
    const status = statusStyles[computer.status]

    return (
        <button
            type="button"
            onClick={() => navigate(`/computer/${computer.id}`)}
            aria-label={`Open computer ${computer.hostname}`}
            className="
                group flex min-w-0 flex-col overflow-hidden
                rounded-2xl border border-border bg-surface
                text-left shadow-sm transition duration-200
                hover:-translate-y-0.5 hover:border-primary/40
                hover:shadow-lg hover:shadow-black/5
            "
        >
            <div className="
                relative flex h-24 items-center justify-between
                overflow-hidden border-b border-border
                bg-surface-muted px-5
            ">
                <div className="
                    pointer-events-none absolute -right-5 -top-12
                    size-32 rounded-full border border-primary/10
                    transition-transform duration-300
                    group-hover:scale-110
                " />

                <div className="
                    pointer-events-none absolute -right-1 -top-6
                    size-20 rounded-full border border-primary/10
                " />

                <div className="
                    relative grid size-12 place-items-center
                    rounded-xl border border-border
                    bg-surface text-primary shadow-sm
                    transition-transform group-hover:scale-105
                ">
                    <MachineIcon />
                </div>

                <div className={`
                    relative inline-flex items-center gap-2
                    rounded-lg px-2.5 py-1.5
                    text-[11px] font-bold ${status.badge}
                `}>
                    <span className={`size-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                </div>
            </div>

            <div className="flex flex-1 flex-col p-4">
                <div className="min-w-0">
                    <div className="
                        flex items-center justify-between gap-2
                    ">
                        <h3 className="
                            truncate font-display text-base
                            font-extrabold tracking-tight
                        ">
                            {computer.hostname}
                        </h3>

                        <ArrowUpRight
                            size={17}
                            className="
                                shrink-0 text-muted-foreground
                                opacity-0 transition
                                group-hover:-translate-y-0.5
                                group-hover:translate-x-0.5
                                group-hover:opacity-100
                            "
                        />
                    </div>

                    <p className="
                        mt-1 truncate text-xs text-muted-foreground
                    ">
                        {computer.os}
                    </p>

                    <p className="
                        mt-3 truncate text-xs font-semibold text-primary
                    ">
                        {computer.owner}
                    </p>
                </div>

                <div className="my-4 border-t border-border" />

                <div className="
                    flex min-w-0 items-center justify-between gap-2
                ">
                    <div className="
                        flex min-w-0 items-center gap-2
                        text-xs text-muted-foreground
                    ">
                        <Clock3 size={14} className="shrink-0" />
                        <span className="truncate">
                            {computer.lastSeen}
                        </span>
                    </div>

                    {computer.isDeleted && (
                        <span className="
                            inline-flex shrink-0 items-center gap-1
                            rounded-md bg-danger/10 px-2 py-1
                            text-[10px] font-bold text-danger
                        ">
                            <Trash2 size={11} />
                            Deleted
                        </span>
                    )}
                </div>

                <div className="mt-4 flex min-h-9 items-center">
                    {newResponses > 0 ? (
                        <span className="
                            inline-flex items-center gap-2
                            rounded-lg bg-primary/10 px-3 py-2
                            text-xs font-bold text-primary
                        ">
                            <MessageSquare size={14} />
                            {newResponses} new{' '}
                            {newResponses === 1 ? 'response' : 'responses'}
                        </span>
                    ) : (
                        <span className="text-xs text-muted-foreground">
                            No new responses
                        </span>
                    )}
                </div>
            </div>

            <div className="
                flex items-center justify-between
                border-t border-border px-4 py-3
                transition-colors group-hover:bg-primary/5
            ">
                <span className="
                    text-xs font-semibold text-muted-foreground
                    transition-colors group-hover:text-primary
                ">
                    View machine
                </span>

                <ArrowUpRight
                    size={15}
                    className="
                        text-muted-foreground transition
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        group-hover:text-primary
                    "
                />
            </div>
        </button>
    )
}