import { BookOpen, ExternalLink } from 'lucide-react'
import { publications } from '../content'

/** Full-width publication row (non-card editorial layout). */
function PublicationRow({ publication }) {
  const meta = [publication.year, publication.venue].filter(Boolean).join(' · ')

  return (
    <article className="py-8 first:pt-6 last:pb-6 sm:py-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-4xl">
          {meta && (
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent sm:text-sm sm:normal-case sm:tracking-normal">
              <BookOpen size={15} aria-hidden="true" className="shrink-0" />
              <span>{meta}</span>
            </p>
          )}

          <h2 className="mt-2 text-xl font-bold leading-snug tracking-tight text-navy sm:text-2xl">
            {publication.url ? (
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {publication.title}
              </a>
            ) : (
              publication.title
            )}
          </h2>

          {publication.authors && (
            <p className="mt-2 text-sm font-medium text-navy-soft sm:text-base">
              {publication.authors}
            </p>
          )}

          {publication.summary && (
            <p className="mt-3 text-sm leading-relaxed text-mute sm:text-base">
              {publication.summary}
            </p>
          )}
        </div>

        {publication.url && (
          <div className="shrink-0 lg:pt-1">
            <a
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-sky/60 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-accent/40 hover:bg-sky hover:text-accent"
            >
              <span>View Publication</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </article>
  )
}

export default function Publications() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[90rem] px-5 py-14 sm:px-8 lg:py-16">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Publications</h1>
          <p className="mt-3 text-base leading-relaxed text-mute">
            Peer-reviewed articles and research papers published by members of our systems research group.
          </p>
        </div>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {publications.map((publication) => (
            <PublicationRow key={publication.title} publication={publication} />
          ))}
        </div>
      </div>
    </section>
  )
}
