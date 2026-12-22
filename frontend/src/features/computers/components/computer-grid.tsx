import { SlidersHorizontal } from 'lucide-react'

import { ComputerCard } from './computer-card'
import type { ComputerListItemInterface } from '../services/list-computers'

interface ComputerGridProps {
    computers: ComputerListItemInterface[]
    onClearFilters: () => void
}

export const ComputerGrid = ({
    computers,
    onClearFilters,
}: ComputerGridProps) => {
    if (!computers.length) {
        return (
            <div className="
                flex min-h-72 flex-col items-center
                justify-center rounded-2xl border
                border-dashed border-border bg-surface/50
                text-center
            ">
                <div className="
                    grid size-12 place-items-center
                    rounded-xl bg-secondary text-muted-foreground
                ">
                    <SlidersHorizontal size={21} />
                </div>

                <h3 className="mt-4 font-display font-bold">
                    No machines found
                </h3>

                <p className="
                    mt-1 max-w-xs text-sm leading-6
                    text-muted-foreground
                ">
                    No systems match your current search or status filter.
                </p>

                <button
                    type="button"
                    onClick={onClearFilters}
                    className="
                        mt-5 rounded-lg px-3 py-2
                        text-sm font-semibold text-primary
                        transition hover:bg-primary/10
                    "
                >
                    Clear filters
                </button>
            </div>
        )
    }

    return (
        <div className="
            grid content-start grid-cols-1 gap-4
            sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4
        ">
            {computers.map(computer => (
                <ComputerCard
                    key={computer.id}
                    computer={computer}
                />
            ))}
        </div>
    )
}