
import {
    ChevronDown,
    ChevronUp,
    Clock3,
    MessageSquare,
    Monitor,
    RefreshCw,
    Wifi,
    WifiOff,
} from 'lucide-react'

import { ComputerStatCard } from './computer-stat-card'

interface ComputerOverviewProps {
    showOverview: boolean
    onToggleOverview: () => void
    isFetching: boolean
    isError: boolean
    onRefresh: () => void
    stats: {
        registered: number
        online: number
        stale: number
        dead: number
        responses: number
    }
}

export const ComputerOverview = ({
    showOverview,
    onToggleOverview,
    isFetching,
    isError,
    onRefresh,
    stats,
}: ComputerOverviewProps) => {
    return (
        <section className="
            shrink-0 border-b border-border
            bg-surface/80 px-4 pt-7 backdrop-blur-xl
            sm:px-8 lg:px-10
        ">
            <div className="mx-auto max-w-[1600px]">

                <div className="
                    flex flex-col justify-between gap-5
                    sm:flex-row sm:items-center
                ">
                    <div className="min-w-0">
                        <p className="
                            flex items-center gap-2
                            font-mono text-[10px] font-bold
                            tracking-[0.18em] text-primary
                        ">
                            <span className="size-1.5 rounded-full bg-primary" />
                            OPERATOR CONSOLE
                        </p>

                        <h1 className="
                            mt-2 font-display text-2xl
                            font-extrabold tracking-tight sm:text-3xl
                        ">
                            Workspace
                        </h1>

                        <p className="
                            mt-1 text-sm text-muted-foreground
                        ">
                            Monitor and manage your connected systems.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onToggleOverview}
                        aria-expanded={showOverview}
                        className="
                            inline-flex w-fit shrink-0 items-center
                            gap-2 rounded-xl border border-border
                            bg-surface px-3.5 py-2.5 text-xs
                            font-semibold text-muted-foreground
                            transition hover:bg-secondary
                            hover:text-secondary-foreground
                        "
                    >
                        {showOverview ? 'Hide overview' : 'Show overview'}

                        {showOverview
                            ? <ChevronUp size={15} />
                            : <ChevronDown size={15} />
                        }
                    </button>
                </div>

                {showOverview && (
                    <div className="
                        mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4
                    ">
                        <ComputerStatCard
                            label="Registered"
                            value={stats.registered}
                            icon={Monitor}
                            color="text-primary"
                            background="bg-primary/10"
                        />

                        <ComputerStatCard
                            label="Online"
                            value={stats.online}
                            icon={Wifi}
                            color="text-success"
                            background="bg-success/10"
                        />

                        <ComputerStatCard
                            label="Stale"
                            value={stats.stale}
                            icon={Clock3}
                            color="text-warning"
                            background="bg-warning/10"
                        />

                        <ComputerStatCard
                            label="Offline"
                            value={stats.dead}
                            icon={WifiOff}
                            color="text-danger"
                            background="bg-danger/10"
                        />
                    </div>
                )}

                <div className="
                    mt-5 flex min-h-12 items-center
                    justify-between gap-3 border-t border-border
                ">
                    <div className="
                        flex min-w-0 items-center gap-2
                        text-xs text-muted-foreground
                    ">
                        <span className={`
                            size-2 shrink-0 rounded-full
                            ${isFetching
                                ? 'animate-pulse bg-warning'
                                : isError
                                    ? 'bg-warning'
                                    : 'bg-success'
                            }
                        `} />

                        <span className="truncate">
                            {isFetching
                                ? 'Updating systems...'
                                : isError
                                    ? 'Refresh failed'
                                    : 'Workspace synchronized'
                            }
                        </span>

                        {stats.responses > 0 && (
                            <>
                                <span className="text-border">/</span>

                                <span className="
                                    inline-flex shrink-0 items-center
                                    gap-1.5 font-semibold text-primary
                                ">
                                    <MessageSquare size={13} />
                                    {stats.responses} unread
                                </span>
                            </>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onRefresh}
                        disabled={isFetching}
                        aria-label="Refresh computers"
                        title="Refresh computers"
                        className="
                            grid size-9 shrink-0 place-items-center
                            rounded-lg text-muted-foreground
                            transition hover:bg-secondary
                            hover:text-secondary-foreground
                            disabled:opacity-50
                        "
                    >
                        <RefreshCw
                            size={15}
                            className={isFetching ? 'animate-spin' : ''}
                        />
                    </button>
                </div>
            </div>
        </section>
    )
}
