import { AlertCircle, RefreshCw } from 'lucide-react'
import type { ReactNode } from 'react'

interface ErrorMessageProps {
    title?: string
    message: string | ReactNode
    onRetry?: () => void
    retryLabel?: string
    className?: string
    variant?: 'inline' | 'card'
}

export const ErrorMessage = ({
    title = 'Something went wrong',
    message,
    onRetry,
    retryLabel = 'Try again',
    className = '',
    variant = 'inline',
}: ErrorMessageProps) => {
    return (
        <div
            role="alert"
            aria-live="assertive"
            className={`
                flex gap-3 rounded-xl border border-danger/20
                bg-danger/5 p-4 text-danger
                ${variant === 'card' ? 'shadow-sm' : ''}
                ${className}
            `}
        >
            <AlertCircle
                size={19}
                className="mt-0.5 shrink-0"
            />

            <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">
                    {title}
                </p>

                <div className="mt-1 text-sm leading-relaxed text-danger/90">
                    {message}
                </div>

                {onRetry && (
                    <button
                        type="button"
                        onClick={onRetry}
                        className="
                            mt-3 inline-flex items-center gap-2
                            rounded-lg text-xs font-semibold
                            underline underline-offset-4
                            transition hover:opacity-70
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-danger
                        "
                    >
                        <RefreshCw size={13} />
                        {retryLabel}
                    </button>
                )}
            </div>
        </div>
    )
}