import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

const quickLinks = [
  { path: '/research', key: 'quick.research' },
  { path: '/assistant', key: 'quick.assistant' },
  { path: '/', key: 'quick.public' },
  { path: '/login', key: 'quick.studentLogin' },
] as const

export function QuickAccess() {
  const { t } = useLanguage()

  return (
    <section className="py-20 lg:py-24 bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">
          {t('quick.title')}
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {quickLinks.map(({ path, key }) => (
            <Link
              key={key}
              to={path}
              className="px-8 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold border border-slate-200 dark:border-slate-700 hover:bg-primary hover:text-white dark:hover:bg-indigo-600 dark:hover:border-indigo-500 hover:border-primary transition-all duration-300"
            >
              {t(key)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
