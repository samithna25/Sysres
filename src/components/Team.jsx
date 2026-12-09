import { User } from 'lucide-react'
import { team } from '../content'

/** Full-width profile card shared by the principal investigator and team members. */
function MemberCard({ member, Heading = 'h3' }) {
  const hasBio = Array.isArray(member.bio) && member.bio.length > 0
  const subtitle = member.position || member.qualifications

  return (
    <article className="rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-10">
      <div className={`grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12 ${hasBio ? 'items-start' : 'items-center'}`}>
        <div className="mx-auto w-full max-w-[280px] lg:mx-0">
          <img
            src={member.image}
            alt={member.name}
            className="aspect-square w-full rounded-xl border border-line object-cover object-top"
          />
        </div>

        <div>
          <span className="inline-block rounded-full bg-sky px-3 py-1 text-xs font-semibold text-accent">
            {member.role}
          </span>
          <Heading className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {member.name}
          </Heading>
          {subtitle && (
            <p className="mt-1 text-base font-medium text-navy-soft">{subtitle}</p>
          )}

          {hasBio && (
            <div className="mt-5 space-y-3 text-base leading-relaxed text-mute">
              {member.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

/** Compact grid section for team groups without full profile photos or bios. */
function CompactMemberSection({ title, people }) {
  if (!Array.isArray(people) || people.length === 0) return null

  return (
    <div>
      <h2 className="text-xl font-semibold text-navy">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => (
          <article
            key={person.name}
            className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-xs"
          >
            {person.image ? (
              <img
                src={person.image}
                alt={person.name}
                className="h-14 w-14 shrink-0 rounded-full border border-line object-cover object-top"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky text-accent">
                <User size={22} aria-hidden="true" />
              </div>
            )}
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-sky px-2.5 py-0.5 text-xs font-semibold text-accent">
                {person.role}
              </span>
              <h3 className="mt-1.5 text-base font-bold leading-snug text-navy">
                {person.name}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function Team() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[90rem] space-y-14 px-5 py-14 sm:px-8 lg:py-16">
        <div>
          <h1 className="text-xl font-semibold text-navy">Principal Investigator</h1>
          <div className="mt-6">
            <MemberCard member={team.principalInvestigator} Heading="h2" />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-navy">Team Members</h2>
          <div className="mt-6 space-y-6">
            {team.members.map((member) => (
              <MemberCard key={member.name} member={member} Heading="h3" />
            ))}
          </div>
        </div>

        <CompactMemberSection title="Advisors" people={team.advisors} />
        <CompactMemberSection title="Researchers" people={team.researchers} />
      </div>
    </section>
  )
}
