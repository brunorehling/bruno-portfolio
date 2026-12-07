import { useLanguage } from '../context/LenguageContext'
import { links } from '../utils/translation'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons'

const socials = [
  { label: 'GitHub', href: links.github, Icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: links.linkedin, Icon: LinkedinIcon, external: true },
  { label: 'Email', href: `mailto:${links.email}`, Icon: MailIcon, external: false },
]

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="pt-24 pb-20 md:pt-34 md:pb-28">
      <div className="mx-auto max-w-280 px-6 md:px-10">
        <h1 className="rise max-w-[17ch] text-[clamp(2.25rem,1.2rem+4.2vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-balance text-text">
          {t.hero.titulo}
        </h1>

        <p className="rise mt-6 max-w-[56ch] text-[1.0625rem] text-pretty [animation-delay:80ms]">
          {t.hero.descricao}
        </p>

        <div className="rise mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 [animation-delay:160ms]">
          <p className="inline-flex items-center gap-2.5 text-[0.9375rem] text-text">
            {t.hero.status}
          </p>

          <ul className="flex gap-1">
            {socials.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="grid size-10 place-items-center rounded-lg text-text-3 transition-colors duration-200 hover:bg-surface-2 hover:text-text"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
