import type { LucideIcon } from 'lucide-react'

interface ComputerStatCardProps {
    label: string
    value: number
    icon: LucideIcon
    color: string
    background: string
}

export const ComputerStatCard = ({
    label,
    value,
    icon: Icon,
    color,
    background,
}: ComputerStatCardProps) => {
    return (
        <div className="
            flex min-w-0 items-center gap-3
            rounded-xl border border-border
            bg-surface p-3.5 sm:p-4
        ">
            <div className={`
                hidden size-10 shrink-0 place-items-center
                rounded-xl sm:grid ${background} ${color}
            `}>
                <Icon size={18} />
            </div>

            <div className="min-w-0">
                <p className="
                    font-display text-xl font-extrabold
                    tabular-nums
                ">
                    {value}
                </p>

                <p className="
                    mt-0.5 truncate text-xs
                    text-muted-foreground
                ">
                    {label}
                </p>
            </div>
        </div>
    )
}