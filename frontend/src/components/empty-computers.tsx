import { Hero } from "./hero"
import Icon, { type IconName } from "./Icon"

interface SectionContentInterface {
    icon: IconName,
    label: string;
    title: string;
    description: string
}

export const EmptyComputers = () => {
    const sections : SectionContentInterface[] = [
    {
        icon: 'machine',
        label: 'Machines',
        title: 'No machines registered',
        description: 'Machines will appear here once they have been added to your workspace.',
    },
    {
        icon: 'terminal',
        label: 'Commands',
        title: 'No commands available',
        description: 'Available commands will appear here once they have been configured.',
    },
    ] 
    return <main className="mx-auto px-4 sm:px-8 lg:px-10 pt-2 sm:pt-4 md:pt-6 lg:pt-8">
        <Hero />
        <section className="relative overflow-hidden py-3 sm:py-8 grid gap-4 sm:gap-8 sm:grid-cols-2">
            {sections.map(({ icon, label, title, description }) => (
                <section key={icon} className="rounded-[20px] border border-line bg-surface p-3 sm:p-7">
                <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-tint text-accent">
                    <Icon name={icon} />
                    </span>
                    <p className="text-sm font-bold text-muted">{label}</p>
                    <span className="ml-auto rounded-full bg-tint px-2.5 py-0.5 text-sm font-bold text-accent" aria-label={`${label}: 0`}>
                    0
                    </span>
                </div>

                <h2 className="mt-3 sm:mt-5 font-display text-xl font-extrabold">{title}</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{description}</p>
                </section>
            ))}
        </section>
    </main>
}