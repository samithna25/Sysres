import { ExternalLink, User } from 'lucide-react'
import { projects } from '../content'

/** Project card that links out when a URL is present, or renders statically otherwise. */
function ProjectCard({ project }) {
  const hasUrl = Boolean(project.url)
  const baseClass =
    'flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8'
  const interactiveClass =
    'group transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md'

  const content = (
    <>
      {Array.isArray(project.tags) && project.tags.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block rounded-full bg-sky px-3 py-1 text-xs font-semibold text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <h2
        className={`text-xl font-bold leading-snug tracking-tight text-navy ${
          hasUrl ? 'transition-colors group-hover:text-accent' : ''
        }`}
      >
        {project.title}
      </h2>

      {project.researcher && (
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-navy-soft">
          <User size={14} aria-hidden="true" className="shrink-0 text-accent" />
          <span>{project.researcher}</span>
        </p>
      )}

      {project.summary && (
        <p className="mt-3 flex-1 text-sm leading-relaxed text-mute sm:text-base">
          {project.summary}
        </p>
      )}

      {hasUrl && (
        <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          <span>View Research</span>
          <ExternalLink
            size={15}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      )}
    </>
  )

  if (hasUrl) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} ${interactiveClass}`}
      >
        {content}
      </a>
    )
  }

  return <article className={baseClass}>{content}</article>
}

export default function Projects() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[90rem] px-5 py-14 sm:px-8 lg:py-16">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Projects</h1>
          <p className="mt-3 text-base leading-relaxed text-mute">
            Explore our ongoing and published systems research projects.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
