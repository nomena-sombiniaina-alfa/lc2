import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
    ArrowLeft,
    LoaderCircle,
    PanelLeftClose,
    PanelLeftOpen,
} from 'lucide-react'

import { ComputerSidebarItem } from './computer-sidebar-item'
import { useComputers } from '../../computers/hooks/use-computers'
import { filterDeletedComputer } from '../services/delete-computer'

interface ComputerSidebarProps {
    activeComputerId?: string
}

export function ComputerSidebar({
    activeComputerId,
}: ComputerSidebarProps) {
    const [isOpen, setIsOpen] = useState(true)

    const navigate = useNavigate()

    const {
        data: computers = [],
        isPending,
        isError,
    } = useComputers()

    const visibleComputers = filterDeletedComputer(computers)

    return (
        <aside
            className={`
                flex h-full shrink-0 flex-col overflow-hidden
                border-r border-border bg-surface
                transition-[width] duration-200 ease-in-out
                ${isOpen ? 'w-[260px]' : 'w-[56px]'}
            `}
        >
            {/* Sidebar toggle */}
            <div className={`
                flex shrink-0 items-center py-5
                ${isOpen ? 'justify-between px-4' : 'justify-center px-2'}
            `}>
                {isOpen && (
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        aria-label="Back to dashboard"
                        title="Back to dashboard"
                        className="
                            grid size-9 shrink-0 place-items-center
                            rounded-lg border border-border
                            text-muted-foreground transition
                            hover:bg-surface-muted hover:text-foreground
                        "
                    >
                        <ArrowLeft size={17} />
                    </button>
                )}

                <button
                    type="button"
                    onClick={() => setIsOpen(prev => !prev)}
                    aria-label={isOpen ? 'Hide sidebar' : 'Show sidebar'}
                    title={isOpen ? 'Hide sidebar' : 'Show sidebar'}
                    className="
                        grid size-9 shrink-0 place-items-center
                        rounded-lg text-muted-foreground
                        transition hover:bg-surface-muted
                        hover:text-foreground
                    "
                >
                    {isOpen ? (
                        <PanelLeftClose size={18} />
                    ) : (
                        <PanelLeftOpen size={18} />
                    )}
                </button>
            </div>

            {/* Sidebar content */}
            <div className={`
                flex min-h-0 flex-1 flex-col overflow-hidden
                transition-opacity duration-150
                ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}
            `}>
                {/* Computer list header */}
                <div className="
                    flex shrink-0 items-center justify-between px-6
                ">
                    <span className="
                        whitespace-nowrap text-[11px] font-semibold
                        uppercase tracking-wider text-muted-foreground
                    ">
                        All machines
                    </span>

                    <span className="
                        text-xs tabular-nums text-muted-foreground
                    ">
                        {visibleComputers.length}
                    </span>
                </div>

                {/* Computer navigation */}
                <nav
                    aria-label="Computer navigation"
                    className="
                        mt-3 flex min-h-0 flex-1 flex-col
                        gap-2 overflow-x-hidden overflow-y-auto px-3 pb-4
                    "
                >
                    {isPending && (
                        <div className="
                            grid min-h-10 place-items-center
                            text-muted-foreground
                        ">
                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                            />
                        </div>
                    )}

                    {isError && (
                        <p className="px-2 py-3 text-xs text-danger">
                            Unable to load machines.
                        </p>
                    )}

                    {!isPending && !isError && visibleComputers.length === 0 && (
                        <p className="
                            px-2 py-3 text-xs text-muted-foreground
                        ">
                            No machines available.
                        </p>
                    )}

                    {!isError && visibleComputers.map(computer => (
                        <ComputerSidebarItem
                            key={computer.id}
                            computer={computer}
                            active={computer.id === activeComputerId}
                            onClick={() => navigate(`/computer/${computer.id}`)}
                        />
                    ))}
                </nav>
            </div>
        </aside>
    )
}