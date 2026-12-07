import { createContext, useContext, useEffect, useState } from 'react'
import { translations, type Lang, type Translations } from '../utils/translation'

type LanguageContextType = {
  lang: Lang
  t: Translations
  setLang: (lang: Lang) => void
  toggle: () => void
}

const LanguageContext = createContext<LanguageContextType>({} as LanguageContextType)

function initialLang(): Lang {
  const saved = localStorage.getItem('lang')
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language.startsWith('pt') ? 'pt' : 'en'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = translations[lang]

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = t.meta.title
  }, [lang, t])

  const toggle = () => setLang(prev => (prev === 'pt' ? 'en' : 'pt'))

  return (
    <LanguageContext.Provider value={{ lang, t, setLang, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
