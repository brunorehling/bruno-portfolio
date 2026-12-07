import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LenguageContext'
import type { Lang } from '../utils/translation'

const SECTIONS = ['projetos', 'sobre', 'contato'] as const

export function Nav() {
  const { t, lang, setLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`sticky top-0 z-10 border-b bg-bg/80 backdrop-blur-md backdrop-saturate-150 transition-colors duration-300 ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <a
        href="#conteudo"
        className="absolute -top-12 left-4 rounded-lg bg-accent px-3.5 py-2 font-semibold text-[#1a1205] focus:top-3"
      >
        {t.nav.skip}
      </a>

      <div className="mx-auto flex h-15 max-w-280 items-center justify-between gap-4 px-6 md:px-10">
        <a href="#top" className="font-semibold tracking-tight text-text">
          Bruno Rehling
        </a>

        <nav aria-label={t.nav.label} className="hidden gap-1 md:flex">
          {SECTIONS.map(id => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-text-3 transition-colors duration-200 hover:bg-surface-2 hover:text-text aria-[current=true]:text-text"
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div
          role="group"
          aria-label={t.nav.idioma}
          className="inline-flex rounded-full border border-line-strong bg-surface p-0.75"
        >
          {(['pt', 'en'] as Lang[]).map(l => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className="cursor-pointer rounded-full px-2.75 py-1.25 font-mono text-xs font-medium uppercase leading-none text-text-3 transition-colors duration-200 hover:text-text aria-pressed:bg-text aria-pressed:text-bg"
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
