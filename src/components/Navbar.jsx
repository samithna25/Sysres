import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../content'

export default function Navbar({ currentPath = '/' }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8">
        <a href="/" className="flex items-center gap-1.5">
          <img src="/sysres-logo.png" alt="SysRes logo" className="h-10 w-auto mix-blend-multiply" />
          <span className="hidden text-sm font-semibold text-navy sm:block">{site.name}</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const active = currentPath === l.href
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-sky hover:text-navy ${active ? 'bg-sky text-navy' : 'text-mute'}`}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>
        <button className="rounded-md p-2 text-navy hover:bg-sky md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-white px-5 py-3 md:hidden">
          {navLinks.map((l) => {
            const active = currentPath === l.href
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-3 text-base font-medium hover:bg-sky ${active ? 'bg-sky text-navy' : 'text-navy'}`}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </header>
  )
}
