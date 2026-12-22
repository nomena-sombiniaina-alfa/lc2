import { AlertCircle, RefreshCw } from 'lucide-react'

interface ComputerLoadErrorProps {
    onRetry: () => void
    isRetrying: boolean
}

export const ComputerLoadError = ({
    onRetry,
    isRetrying,
}: ComputerLoadErrorProps) => {
    return (
        <main className="
            flex min-h-full items-center justify-center
            bg-background px-4 py-12
        ">
            <div className="
                w-full max-w-md rounded-2xl border
                border-border bg-surface p-8 text-center shadow-sm
            ">
                <div className="
                    mx-auto grid size-12 place-items-center
                    rounded-xl bg-danger/10 text-danger
                ">
                    <AlertCircle size={23} />
                </div>

                <h2 className="
                    mt-5 font-display text-xl font-extrabold
                ">
                    Unable to load computers
                </h2>

                <p className="
                    mt-2 text-sm leading-6 text-muted-foreground
                ">
                    Something went wrong while retrieving your systems.
                    Please try again.
                </p>

                <button
                    type="button"
                    onClick={onRetry}
                    disabled={isRetrying}
                    className="
                        mt-6 inline-flex items-center justify-center
                        gap-2 rounded-xl bg-primary px-5 py-2.5
                        text-sm font-semibold text-primary-foreground
                        transition hover:bg-primary/90
                        disabled:cursor-not-allowed disabled:opacity-50
                    "
                >
                    <RefreshCw
                        size={15}
                        className={isRetrying ? 'animate-spin' : ''}
                    />
                    Try again
                </button>
            </div>
        </main>
    )
}