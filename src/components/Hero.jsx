import { site } from '../content'

export default function Hero() {
  return (
    <section className="bg-sky">
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">{site.name}</h1>
          <p className="mt-5 text-xl font-medium text-navy-soft">{site.tagline}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mute">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/projects" className="rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft">Explore Our Research</a>
            <a href="/team" className="rounded-md border border-navy/25 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white/60">Meet Our Team</a>
          </div>
        </div>
        <img
          src="/hero-systems.jpg"
          alt="Minimalist illustration of layered operating system architecture connected to server and cloud network nodes"
          className="h-auto w-full rounded-2xl"
        />
      </div>
    </section>
  )
}
