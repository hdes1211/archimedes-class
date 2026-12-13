import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react'

export type Language = 'id' | 'en'

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>(() => {
    return window.localStorage.getItem('archimedes-language') === 'en' ? 'en' : 'id'
  })

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem('archimedes-language', language)
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider')
  return value
}
