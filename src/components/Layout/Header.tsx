import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import { LanguageToggle } from '../ui/LanguageToggle'
import { ThemeToggle } from '../ui/ThemeToggle'

const navItems = [
  { path: '/', key: 'nav.home' },
  { path: '/assistant', key: 'nav.assistant' },
  { path: '/research', key: 'nav.research' },
] as const

export function Header() {
  const { t } = useLanguage()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/50 dark:border-slate-700/50 shadow-soft transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Link
            to="/"
            className="flex items-center gap-2 text-primary dark:text-slate-100 font-bold text-lg"
          >
            <span className="bg-primary dark:bg-indigo-500 text-white px-2 py-0.5 rounded-lg text-sm font-semibold">
              EPU
            </span>
            <span className="hidden sm:inline">
              {location.pathname === '/' ? 'Ebla Private University' : 'EPU'}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ path, key }) => (
              <Link
                key={path}
                to={path}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  location.pathname === path
                    ? 'bg-primary/10 dark:bg-indigo-500/20 text-primary dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {t(key)}
              </Link>
            ))}
            <Link
              to="/login"
              className="ml-2 px-4 py-2 rounded-xl bg-primary dark:bg-indigo-600 text-white text-sm font-medium hover:opacity-90 transition-opacity duration-300"
            >
              {t('nav.login')}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              className="md:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="md:hidden py-4 border-t border-slate-200 dark:border-slate-700 flex flex-col gap-1">
            {navItems.map(({ path, key }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium ${
                  location.pathname === path
                    ? 'bg-primary/10 dark:bg-indigo-500/20 text-primary dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {t(key)}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="mx-4 mt-2 py-3 rounded-xl bg-primary dark:bg-indigo-600 text-white text-sm font-medium text-center"
            >
              {t('nav.login')}
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
