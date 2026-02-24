import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { ResearchManagement } from './ResearchManagement'
import { FileUpload } from './FileUpload'
import { StatusTracker } from './StatusTracker'
import { EvaluationPanel } from './EvaluationPanel'
import { PublicShowcase } from './PublicShowcase'

export type ResearchStatus = 'draft' | 'under_review' | 'needs_revision' | 'accepted' | 'rejected'

export function ResearchPlatform() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'manage' | 'upload' | 'status' | 'evaluation' | 'showcase'>('manage')

  const tabs = [
    { id: 'manage' as const, label: t('research.manage') },
    { id: 'upload' as const, label: t('research.upload') },
    { id: 'status' as const, label: t('research.status') },
    { id: 'evaluation' as const, label: t('research.evaluation') },
    { id: 'showcase' as const, label: t('research.showcase') },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-8">
        {t('research.title')}
      </h1>

      <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 dark:border-slate-700 pb-4">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
              activeTab === id
                ? 'bg-primary dark:bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'manage' && <ResearchManagement />}
      {activeTab === 'upload' && <FileUpload />}
      {activeTab === 'status' && <StatusTracker />}
      {activeTab === 'evaluation' && <EvaluationPanel />}
      {activeTab === 'showcase' && <PublicShowcase />}
    </div>
  )
}
