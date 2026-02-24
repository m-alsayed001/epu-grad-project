import { useLanguage } from '../../contexts/LanguageContext'

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage()

  return (
    <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 p-0.5">
      <button
        type="button"
        onClick={() => setLocale('en')}
        className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-300 ${
          locale === 'en'
            ? 'bg-white dark:bg-slate-700 text-primary dark:text-indigo-300 shadow-soft'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale('ar')}
        className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-300 ${
          locale === 'ar'
            ? 'bg-white dark:bg-slate-700 text-primary dark:text-indigo-300 shadow-soft'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
        }`}
      >
        AR
      </button>
    </div>
  )
}
