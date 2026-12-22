import { Link } from 'react-router'
import { LogOut, Moon, Sun, Terminal } from 'lucide-react'

import { useAuth } from '../../features/auth/context/auth-context'
import { useTheme } from '../contexts/theme-context'

export const Header = () => {
    const { isDark, toggleTheme } = useTheme()
    const { isAuthenticated, logout } = useAuth()

    return (
        <header className="
            flex h-[70px] shrink-0 items-center
            justify-between border-b border-border
            bg-surface px-4 sm:px-8 lg:px-10
        ">
            <Link
                to={isAuthenticated ? '/' : '/login'}
                className="
                    inline-flex items-center gap-3
                    font-display text-xl font-extrabold
                    tracking-tight text-foreground
                "
            >
                <span className="
                    grid size-9 place-items-center
                    rounded-xl bg-primary
                    text-primary-foreground
                ">
                    <Terminal size={20} />
                </span>

                LC2<span className="text-primary">.</span>
            </Link>

            <nav
                aria-label="Application controls"
                className="flex items-center gap-2"
            >
                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={
                        isDark ? 'Switch to light mode' : 'Switch to dark mode'
                    }
                    title={
                        isDark ? 'Switch to light mode' : 'Switch to dark mode'
                    }
                    aria-pressed={isDark}
                    className="
                        grid size-10 place-items-center
                        rounded-xl text-muted-foreground
                        transition-colors
                        hover:bg-secondary
                        hover:text-secondary-foreground
                    "
                >
                    {isDark ? <Sun size={19} /> : <Moon size={19} />}
                </button>

                {isAuthenticated && (
                    <button
                        type="button"
                        onClick={logout}
                        className="
                            inline-flex h-10 items-center
                            gap-2 rounded-xl border
                            border-border px-3.5
                            text-sm font-semibold text-foreground
                            transition-colors
                            hover:border-danger/30
                            hover:bg-danger/10 hover:text-danger
                        "
                    >
                        <LogOut size={17} />
                        <span>Sign out</span>
                    </button>
                )}
            </nav>
        </header>
    )
}