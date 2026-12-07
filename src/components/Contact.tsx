import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LenguageContext'
import { links } from '../utils/translation'
import { CheckIcon, CopyIcon, MailIcon } from './Icons'

const btn =
  'inline-flex h-11.5 items-center gap-2.5 rounded-[10px] px-4.5 text-[0.9375rem] font-medium leading-none transition-[background-color,border-color,transform] duration-200 active:scale-[0.97]'
const ghost = `${btn} border border-line-strong text-text hover:border-white/20 hover:bg-surface-2`

export function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }

  return (
    <section id="contato" aria-labelledby="h-contato" className="border-t border-line pt-24 pb-18">
      <div className="mx-auto max-w-280 px-6 md:px-10">
        <h2
          id="h-contato"
          className="max-w-[18ch] text-[clamp(2rem,1.3rem+2.8vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance text-text"
        >
          {t.contato.titulo}
        </h2>
        <p className="mt-4.5 max-w-[50ch]">{t.contato.sub}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href={`mailto:${links.email}`} className={`${btn} border border-text bg-text text-bg hover:bg-white`}>
            <MailIcon className="size-4 flex-none" />
            {t.contato.email}
          </a>

          <button type="button" onClick={copyEmail} aria-label={t.contato.copiar} className={`${ghost} cursor-pointer`}>
            {copied ? <CheckIcon className="size-4 flex-none text-accent" /> : <CopyIcon className="size-4 flex-none" />}
            <span className="font-mono text-sm">{links.email}</span>
          </button>

          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={ghost}>
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className={ghost}>
            GitHub
          </a>
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {copied ? t.contato.copiado : ''}
        </p>
      </div>
    </section>
  )
}
