import { useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'

import { ErrorMessage } from '../../../shared/components/error-message'
import { getApiErrorMessage } from '../../../shared/constants/api-errors'
import { useAuth } from '../context/auth-context'

export const LoginForm = () => {
    const navigate = useNavigate()
    const { login } = useAuth()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const mutation = useMutation({
        mutationFn: () => login({
            username: username.trim(),
            password
        }),
        onSuccess: () => navigate('/', { replace: true }),
    })

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        mutation.mutate()
    }

    const handleChange = (
        setter: (value: string) => void,
        value: string
    ) => {
        setter(value)

        if (mutation.isError) {
            mutation.reset()
        }
    }

    const disabled = mutation.isPending

    const inputClass = `
        w-full rounded-xl border border-input
        bg-surface-muted px-4 py-3 text-sm
        outline-none transition
        placeholder:text-muted-foreground/60
        focus:border-ring focus:bg-surface
        focus:ring-4 focus:ring-ring/10
        disabled:cursor-not-allowed
        disabled:opacity-50
    `

    return (
        <form
            onSubmit={handleSubmit}
            className="
                rounded-2xl border border-border
                bg-surface p-6 shadow-sm sm:p-8
            "
        >
            <div className="grid gap-5">

                <div className="grid gap-2">
                    <label
                        htmlFor="username"
                        className="text-sm font-semibold"
                    >
                        Username
                    </label>

                    <input
                        id="username"
                        name="username"
                        type="text"
                        value={username}
                        onChange={e =>
                            handleChange(setUsername, e.target.value)
                        }
                        autoComplete="username"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="Enter your username"
                        required
                        disabled={disabled}
                        className={inputClass}
                    />
                </div>

                <div className="grid gap-2">
                    <label
                        htmlFor="password"
                        className="text-sm font-semibold"
                    >
                        Password
                    </label>

                    <div className="
                        flex items-center rounded-xl
                        border border-input bg-surface-muted
                        px-4 transition
                        focus-within:border-ring
                        focus-within:bg-surface
                        focus-within:ring-4
                        focus-within:ring-ring/10
                    ">
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={e =>
                                handleChange(setPassword, e.target.value)
                            }
                            autoComplete="current-password"
                            placeholder="Enter your password"
                            required
                            disabled={disabled}
                            className="
                                w-full min-w-0 bg-transparent
                                py-3 text-sm outline-none
                                placeholder:text-muted-foreground/60
                                disabled:opacity-50
                            "
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(v => !v)}
                            aria-label={
                                showPassword
                                    ? 'Hide password'
                                    : 'Show password'
                            }
                            aria-pressed={showPassword}
                            className="
                                ml-2 shrink-0 rounded-lg p-1
                                text-muted-foreground transition
                                hover:bg-secondary
                                hover:text-secondary-foreground
                            "
                        >
                            {showPassword
                                ? <EyeOff size={18} />
                                : <Eye size={18} />
                            }
                        </button>
                    </div>
                </div>

                {mutation.isError && (
                    <ErrorMessage
                        title="Authentication failed"
                        message={getApiErrorMessage(
                            mutation.error,
                            'Unable to authenticate.'
                        )}
                    />
                )}

                <button
                    type="submit"
                    disabled={
                        disabled ||
                        !username.trim() ||
                        !password
                    }
                    className="
                        mt-1 flex w-full items-center
                        justify-center gap-2 rounded-xl
                        bg-primary px-4 py-3 text-sm
                        font-semibold text-primary-foreground
                        transition hover:bg-primary/90
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >
                    {mutation.isPending ? (
                        <>
                            <span className="
                                size-4 animate-spin rounded-full
                                border-2 border-current/30
                                border-t-current
                            " />
                            Connecting...
                        </>
                    ) : (
                        <>
                            Enter workspace
                            <ArrowRight size={17} />
                        </>
                    )}
                </button>
            </div>
        </form>
    )
}