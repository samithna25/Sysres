import { Mail, Phone, MapPin } from 'lucide-react'
import { navLinks, site, socialLinks } from '../content'

export default function Footer() {
  const links = [{ label: 'Home', href: '/' }, ...navLinks]
  return (
    <footer className="bg-navy text-sky-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-white">{site.name}</p>
          <p className="mt-2 text-sm">{site.affiliation}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> {site.address}</li>
            <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white"><Mail size={16} aria-hidden="true" /> {site.email}</a></li>
            <li className="flex items-center gap-2"><Phone size={16} aria-hidden="true" /> {site.phone}</li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-white">Quick links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="transition-colors hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-semibold text-white">Profiles</p>
          <ul className="mt-3 space-y-2 text-sm">
            {socialLinks.map((s) => (
              <li key={s.label}><a href={s.href} className="transition-colors hover:text-white">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  )
}
