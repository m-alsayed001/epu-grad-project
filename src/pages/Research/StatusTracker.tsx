import { useLanguage } from '../../contexts/LanguageContext'
import type { ResearchStatus } from './ResearchPlatform'

const statusOrder: ResearchStatus[] = ['draft', 'under_review', 'needs_revision', 'accepted', 'rejected']
const statusKeys: Record<ResearchStatus, string> = {
  draft: 'research.draft',
  under_review: 'research.underReview',
  needs_revision: 'research.needsRevision',
  accepted: 'research.accepted',
  rejected: 'research.rejected',
}

const currentStatus: ResearchStatus = 'under_review'

export function StatusTracker() {
  const { t } = useLanguage()
  const currentIndex = statusOrder.indexOf(currentStatus)

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-soft p-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-8">
        {t('research.status')}
      </h2>
      <div className="relative flex justify-between gap-1 px-4">
        <div className="absolute top-6 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-600 rounded-full" style={{ marginLeft: '2rem', marginRight: '2rem' }} />
        <div
          className="absolute top-6 left-0 h-0.5 bg-primary dark:bg-indigo-500 rounded-full transition-all duration-500"
          style={{ marginLeft: '2rem', width: `calc(${(currentIndex / (statusOrder.length - 1)) * 100}% - 2rem)` }}
        />
        {statusOrder.map((status, i) => {
          const isActive = i <= currentIndex
          const isCurrent = status === currentStatus
          return (
            <div key={status} className="relative flex-1 flex flex-col items-center z-10">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-medium text-sm transition-all duration-300 ${
                  isCurrent
                    ? 'bg-primary dark:bg-indigo-600 text-white ring-4 ring-primary/20 dark:ring-indigo-500/30'
                    : isActive
                      ? 'bg-primary/10 dark:bg-indigo-500/20 text-primary dark:text-indigo-300'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500'
                }`}
              >
                {i + 1}
              </div>
              <p
                className={`mt-2 text-xs font-medium text-center max-w-[70px] sm:max-w-[80px] ${
                  isActive ? 'text-slate-700 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {t(statusKeys[status])}
              </p>
            </div>
          )
        })}
      </div>
      <p className="mt-8 text-center text-slate-600 dark:text-slate-400">
        Current status: <strong className="text-primary dark:text-indigo-400">{t(statusKeys[currentStatus])}</strong>
      </p>
    </div>
  )
}
