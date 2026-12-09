import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Publications from './components/Publications'
import Projects from './components/Projects'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { navLinks, site } from './content'

function normalizePath(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
}

function ComingSoon({ path }) {
  const match = navLinks.find((l) => l.href === path)
  const title = match ? match.label : 'Page Not Found'

  return (
    <section className="bg-sky">
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-xl text-base text-mute">
          {match ? 'This section is currently being prepared and will be available soon.' : 'The page you requested could not be found.'}
        </p>
        <a href="/" className="mt-8 inline-block rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft">
          Back to Home
        </a>
      </div>
    </section>
  )
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const match = path !== '/' ? navLinks.find((l) => l.href === path) : null
    document.title = match ? `${match.label} | ${site.name}` : site.name
  }, [path])

  // Intercept same-origin navigation links for smooth client-side routing.
  function handleClick(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const anchor = e.target.closest('a')
    if (!anchor) return
    const href = anchor.getAttribute('href')
    if (!href || !href.startsWith('/')) return
    e.preventDefault()
    const next = normalizePath(href)
    if (next !== path) {
      window.history.pushState({}, '', next)
      setPath(next)
      window.scrollTo(0, 0)
    }
  }

  let page = <ComingSoon path={path} />
  if (path === '/') page = <Hero />
  else if (path === '/publications') page = <Publications />
  else if (path === '/projects') page = <Projects />
  else if (path === '/team') page = <Team />
  else if (path === '/contact') page = <Contact />

  return (
    <div onClick={handleClick} className="flex min-h-screen flex-col">
      <Navbar currentPath={path} />
      <main className="flex-1">{page}</main>
      <Footer />
    </div>
  )
}
