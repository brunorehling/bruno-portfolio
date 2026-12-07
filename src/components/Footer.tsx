import { useLanguage } from '../context/LenguageContext'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-line pt-6 pb-10 text-[0.8125rem] text-text-3">
      <div className="mx-auto flex max-w-280 flex-wrap justify-between gap-2 px-6 md:px-10">
        <span>© 2026 Bruno Rehling · Pelotas, RS</span>
        <span>{t.footer.feito}</span>
      </div>
    </footer>
  )
}
