
import {
    Terminal,
    Download,
    Radio,
    Monitor,
    ArrowRight,
    ShieldCheck,
    CircleDot,
    Activity,
} from 'lucide-react'

const steps = [
    {
        number: '01',
        icon: Download,
        title: 'Prepare your agent',
        description:
            'Configure the LC2 agent for the operating system and environment you want to manage.',
    },
    {
        number: '02',
        icon: Terminal,
        title: 'Deploy on your machine',
        description:
            'Run the agent on a machine you own or are authorized to administer.',
    },
    {
        number: '03',
        icon: Radio,
        title: 'Connect and manage',
        description:
            'Your agent registers itself automatically. Your machine is then ready to manage from LC2.',
    },
]

export const ComputerEmptyState = () => {
    return (
        <main className="
            mx-auto w-full max-w-[1440px]
            px-4 py-8 sm:px-8 sm:py-12 lg:px-10
        ">
            {/* Hero */}
            <section className="
                relative overflow-hidden rounded-3xl
                border border-border bg-surface
            ">
                <div className="
                    grid min-h-[350px] items-center
                    lg:grid-cols-[1fr_0.85fr]
                ">
                    {/* Hero content */}
                    <div className="
                        relative z-10 px-6 py-10
                        sm:px-10 sm:py-14 lg:py-16
                    ">
                        <div className="
                            inline-flex items-center gap-2
                            rounded-full border border-primary/20
                            bg-primary/5 px-3 py-1.5
                            font-mono text-[10px] font-bold
                            tracking-widest text-primary
                        ">
                            <CircleDot size={12} />
                            YOUR WORKSPACE IS READY
                        </div>

                        <h1 className="
                            mt-6 max-w-xl font-display
                            text-3xl font-extrabold
                            leading-tight tracking-[-0.04em]
                            sm:text-4xl lg:text-5xl
                        ">
                            Your infrastructure.
                            <span className="block text-primary">
                                One agent away.
                            </span>
                        </h1>

                        <p className="
                            mt-5 max-w-lg text-sm
                            leading-7 text-muted-foreground
                            sm:text-base
                        ">
                            Connect your first machine to LC2.
                            Deploy the agent, let it register itself,
                            and start managing your systems from
                            one central workspace.
                        </p>

                        <div className="
                            mt-8 flex flex-wrap items-center gap-3
                        ">
                            <div className="
                                inline-flex items-center gap-2
                                rounded-xl bg-primary px-4 py-3
                                text-sm font-semibold
                                text-primary-foreground
                            ">
                                <Terminal size={17} />
                                Ready for deployment
                            </div>

                            <span className="
                                text-xs text-muted-foreground
                            ">
                                No machines connected yet
                            </span>
                        </div>
                    </div>

                    {/* Agent connection illustration */}
                    <div className="
                        relative flex min-h-[280px]
                        items-center justify-center
                        overflow-hidden bg-surface-muted
                        px-6 py-10 sm:min-h-[340px]
                    ">
                        {/* Background grid */}
                        <div
                            className="
                                pointer-events-none absolute inset-0
                                opacity-40
                            "
                            style={{
                                backgroundImage: `
                                    linear-gradient(var(--color-border) 1px, transparent 1px),
                                    linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
                                `,
                                backgroundSize: '32px 32px',
                            }}
                        />

                        <div className="
                            relative flex w-full max-w-[360px]
                            flex-col items-center
                        ">
                            {/* Agent */}
                            <div className="
                                flex w-full items-center gap-4
                                rounded-2xl border border-border
                                bg-surface p-4 shadow-lg
                            ">
                                <div className="
                                    grid size-12 shrink-0
                                    place-items-center rounded-xl
                                    bg-primary/10 text-primary
                                ">
                                    <Terminal size={23} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="
                                        text-sm font-bold
                                    ">
                                        LC2 Agent
                                    </p>
                                    <p className="
                                        mt-1 text-xs
                                        text-muted-foreground
                                    ">
                                        Waiting to connect
                                    </p>
                                </div>

                                <span className="
                                    rounded-lg bg-warning/10
                                    px-2 py-1 text-[10px]
                                    font-bold text-warning
                                ">
                                    Pending
                                </span>
                            </div>

                            {/* Connection line */}
                            <div className="
                                flex h-14 flex-col
                                items-center justify-center
                            ">
                                <div className="
                                    h-full w-px border-l
                                    border-dashed border-primary/50
                                " />
                                <ArrowRight
                                    size={15}
                                    className="
                                        rotate-90 text-primary
                                    "
                                />
                            </div>

                            {/* Central console */}
                            <div className="
                                flex w-full items-center gap-4
                                rounded-2xl border-2 border-primary/30
                                bg-surface p-4 shadow-xl
                            ">
                                <div className="
                                    grid size-12 shrink-0
                                    place-items-center rounded-xl
                                    bg-primary text-primary-foreground
                                ">
                                    <Monitor size={23} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-bold">
                                        LC2 Console
                                    </p>
                                    <p className="
                                        mt-1 text-xs
                                        text-muted-foreground
                                    ">
                                        Central management
                                    </p>
                                </div>

                                <div className="
                                    flex items-center gap-1.5
                                    text-success
                                ">
                                    <span className="
                                        size-2 rounded-full
                                        bg-success
                                    " />
                                    <span className="
                                        text-[10px] font-bold
                                    ">
                                        Ready
                                    </span>
                                </div>
                            </div>

                            {/* Decorative metadata */}
                            <div className="
                                mt-5 flex w-full items-center
                                justify-between font-mono
                                text-[9px] tracking-wider
                                text-muted-foreground
                            ">
                                <span>AGENT → CONSOLE</span>
                                <span>CONNECTION IDLE</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Getting started */}
            <section className="mt-10">
                <div className="
                    flex flex-col justify-between gap-2
                    sm:flex-row sm:items-end
                ">
                    <div>
                        <p className="
                            font-mono text-[10px] font-bold
                            tracking-[0.18em] text-primary
                        ">
                            GETTING STARTED
                        </p>

                        <h2 className="
                            mt-2 font-display text-2xl
                            font-extrabold tracking-tight
                        ">
                            Three steps to get connected.
                        </h2>
                    </div>

                    <p className="
                        max-w-sm text-sm leading-6
                        text-muted-foreground
                    ">
                        From deployment to management.
                        Everything starts with your agent.
                    </p>
                </div>

                <div className="
                    mt-6 grid gap-4
                    md:grid-cols-3
                ">
                    {steps.map(({ number, icon: Icon, title, description }) => (
                        <article
                            key={number}
                            className="
                                relative overflow-hidden
                                rounded-2xl border border-border
                                bg-surface p-5 sm:p-6
                            "
                        >
                            <div className="
                                flex items-center justify-between
                            ">
                                <div className="
                                    grid size-11 place-items-center
                                    rounded-xl bg-primary/10
                                    text-primary
                                ">
                                    <Icon size={21} />
                                </div>

                                <span className="
                                    font-mono text-2xl font-bold
                                    tracking-tight text-muted-foreground/30
                                ">
                                    {number}
                                </span>
                            </div>

                            <h3 className="
                                mt-6 font-display text-lg
                                font-extrabold tracking-tight
                            ">
                                {title}
                            </h3>

                            <p className="
                                mt-2 text-sm leading-6
                                text-muted-foreground
                            ">
                                {description}
                            </p>

                            {number !== '03' && (
                                <div className="
                                    absolute bottom-0 left-0
                                    h-0.5 w-1/3 bg-primary/40
                                " />
                            )}
                        </article>
                    ))}
                </div>
            </section>

            {/* Bottom note */}
            <footer className="
                mt-8 flex flex-col gap-3
                rounded-2xl border border-border
                bg-surface-muted px-5 py-4
                sm:flex-row sm:items-center
            ">
                <div className="
                    grid size-9 shrink-0 place-items-center
                    rounded-lg bg-success/10 text-success
                ">
                    <ShieldCheck size={19} />
                </div>

                <p className="
                    text-xs leading-6
                    text-muted-foreground
                ">
                    <strong className="text-foreground">
                        Your systems, your control.
                    </strong>
                    {' '}Only deploy agents on machines you own
                    or have explicit authorization to manage.
                </p>

                <div className="
                    flex shrink-0 items-center gap-2
                    font-mono text-[10px] font-bold
                    tracking-wider text-muted-foreground
                    sm:ml-auto
                ">
                    <Activity size={13} className="text-primary" />
                    LC2 READY
                </div>
            </footer>
        </main>
    )
}
