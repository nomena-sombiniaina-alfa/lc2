
import { useState } from 'react'

import { useComputers } from '../hooks/use-computers'

import { ComputerOverview } from '../components/computer-overview'
import { ComputerToolbar } from '../components/computer-toolbar'
import { ComputerGrid } from '../components/computer-grid'
import { ComputerEmptyState } from '../components/computer-empty-state'
import { ComputerLoadError } from '../components/computer-load-error'

export const ComputerListPage = () => {
    const [showOverview, setShowOverview] = useState(true)

    const {
        data: computers,
        isPending,
        isError,
        isFetching,
        refetch,
        stats,
        filteredComputers,
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        clearFilters,
    } = useComputers()

    if (isPending) {
        return (
            <main className="
                flex min-h-full items-center justify-center
                bg-background px-4
            ">
                <div className="
                    flex items-center gap-3 text-sm
                    text-muted-foreground
                ">
                    <span className="
                        size-4 animate-spin rounded-full
                        border-2 border-primary/30 border-t-primary
                    " />
                    Loading computers...
                </div>
            </main>
        )
    }

    if (isError && !computers) {
        return (
            <ComputerLoadError
                onRetry={() => void refetch()}
                isRetrying={isFetching}
            />
        )
    }

    if (!computers?.length) {
        return <ComputerEmptyState />
    }

    return (
        <main className="
            flex min-h-full min-w-0 flex-col bg-background
        ">
            <ComputerOverview
                showOverview={showOverview}
                onToggleOverview={() => setShowOverview(value => !value)}
                isFetching={isFetching}
                isError={isError}
                onRefresh={() => void refetch()}
                stats={stats}
            />

            <section className="
                mx-auto flex min-h-0 w-full
                flex-1 flex-col px-4 sm:px-8 lg:px-10
            ">
                <ComputerToolbar
                    count={filteredComputers.length}
                    total={computers.length}
                    search={search}
                    onSearchChange={setSearch}
                    statusFilter={statusFilter}
                    onStatusChange={setStatusFilter}
                    counts={{
                        all: computers.length,
                        online: stats.online,
                        stale: stats.stale,
                        dead: stats.dead,
                    }}
                />

                {isError && (
                    <div className="
                        mb-4 flex shrink-0 items-center gap-2.5
                        rounded-xl border border-warning/30
                        bg-warning/10 px-4 py-3 text-sm text-warning
                    ">
                        <span>
                            Could not refresh the machine list.
                            Showing cached data.
                        </span>
                    </div>
                )}

                <div className="min-h-0 flex-1 overflow-y-auto pb-8">
                    <ComputerGrid
                        computers={filteredComputers}
                        onClearFilters={clearFilters}
                    />
                </div>
            </section>
        </main>
    )
}
