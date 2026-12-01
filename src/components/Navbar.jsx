import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="/" className="flex items-center gap-3">
          <img src="/sysres-logo.png" alt="SysRes logo" className="h-14 w-[4.75rem] object-cover" />
          <span className="hidden text-sm font-semibold text-navy sm:block">{site.name}</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-md px-3 py-2 text-sm font-medium text-mute transition-colors hover:bg-sky hover:text-navy">{l.label}</a>
            </li>
          ))}
        </ul>
        <button className="rounded-md p-2 text-navy hover:bg-sky md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-white px-5 py-3 md:hidden">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-base font-medium text-navy hover:bg-sky">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
