import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 py-20 lg:py-28">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%234f46e5\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-80 dark:opacity-40" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-primary dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-4">
          Ebla Private University
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 dark:text-white leading-tight max-w-4xl mx-auto mb-6">
          {t('hero.title')}
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10">
          {t('hero.subtitle')}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/assistant"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-primary dark:bg-indigo-600 text-white font-semibold shadow-md hover:opacity-90 hover:shadow-lg transition-all duration-300"
          >
            {t('hero.cta.assistant')}
          </Link>
          <Link
            to="/research"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 text-primary dark:text-indigo-300 font-semibold border-2 border-primary/20 dark:border-indigo-500/30 hover:border-primary dark:hover:border-indigo-400 hover:shadow-md transition-all duration-300"
          >
            {t('hero.cta.research')}
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-300"
          >
            {t('hero.cta.login')}
          </Link>
        </div>
      </div>
    </section>
  )
}
