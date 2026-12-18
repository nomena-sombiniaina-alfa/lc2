
import Icon from "./Icon"

export const Hero = () => {
  return (
    <section className="relative flex flex-col justify-between sm:gap-4 gap-2 overflow-hidden rounded-3xl border border-line bg-tint px-5 py-4 sm:py-7 sm:flex-row md:items-center">

      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-field bg-soft px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-accent">
          <Icon name="users" size={15} />
          Management workspace
        </div>

        <h1
          tabIndex={-1}
          className="mt-2 sm:mt-5 max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-2xl md:text-3xl xl:text-6xl"
        >
          Manage your C2 in one place
        </h1>

        <p className="mt-2 sm:mt-4 max-w-3xl text-sm leading-6 text-muted sm:text-base">
          Manage your computers, send commands and monitor their activity from one place.
        </p>
      </div>

      <img
        src="/hero.png"
        alt=""
        aria-hidden="true"
        className="relative z-0 mx-auto w-auto max-w-[240px] object-contain sm:max-w-[300px] lg:mx-0 lg:w-[42%] lg:max-w-[500px]"
      />
    </section>
  )
}
