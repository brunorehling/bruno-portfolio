import { useLanguage } from '../../context/LenguageContext'

const SCREENSHOT = '/print_aertamei.png'

export function AppPreview() {
  const { t } = useLanguage()
  const p = t.projetos.preview

  return (
    <figure>
      <a
        href={SCREENSHOT}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={p.abrir}
        className="group block overflow-hidden rounded-[14px] border border-line-strong bg-surface shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8),0_12px_24px_-12px_rgba(0,0,0,0.6)] transition-colors duration-200 hover:border-white/25"
      >
        <div className="flex h-9.5 items-center gap-2 border-b border-line px-3.5">
          <i className="size-2.5 rounded-full bg-[#2a2a30]" />
          <i className="size-2.5 rounded-full bg-[#2a2a30]" />
          <i className="size-2.5 rounded-full bg-[#2a2a30]" />
          <span className="ml-2.5 font-mono text-xs leading-none text-text-3">alertamei / dashboard</span>
        </div>
        <img
          src={SCREENSHOT}
          alt={p.alt}
          width={1900}
          height={912}
          loading="lazy"
          decoding="async"
          className="block aspect-[1900/912] w-full object-cover object-top transition-transform duration-500 ease-(--ease-out-expo) group-hover:scale-[1.015]"
        />
      </a>
    </figure>
  )
}
