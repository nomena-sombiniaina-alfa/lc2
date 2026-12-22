import { Terminal } from 'lucide-react'
import { LoginForm } from '../components/login-form'

export const LoginPage = () => {
    return (
        <main className="
            flex min-h-full items-center justify-center
            overflow-y-auto px-4 py-12
        ">
            <div className="w-full max-w-[400px]">

                <header className="mb-8 text-center">
                    <div className="
                        mx-auto mb-6 flex size-14
                        items-center justify-center
                        rounded-2xl border border-border
                        bg-primary/10 text-primary
                    ">
                        <Terminal size={25} />
                    </div>

                    <p className="
                        mb-3 font-mono text-[10px]
                        font-semibold tracking-[0.2em]
                        text-primary
                    ">
                        OPERATOR CONSOLE
                    </p>

                    <h1 className="
                        font-display text-3xl
                        font-extrabold tracking-tight
                    ">
                        Welcome back,
                        <span className="block text-primary">
                            operator.
                        </span>
                    </h1>

                    <p className="mt-3 text-sm text-muted-foreground">
                        Authenticate to access your workspace.
                    </p>
                </header>

                <LoginForm />

                <footer className="mt-7 text-center">
                    <p className="
                        font-mono text-[10px]
                        tracking-[0.16em] text-muted-foreground
                    ">
                        COMMAND · CONTROL · EXECUTION
                    </p>
                </footer>
            </div>
        </main>
    )
}