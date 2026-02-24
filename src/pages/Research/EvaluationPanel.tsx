import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import toast from 'react-hot-toast'

export function EvaluationPanel() {
  const { t } = useLanguage()
  const [comments, setComments] = useState('')
  const [score, setScore] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Evaluation submitted')
    setComments('')
    setScore('')
  }

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-soft p-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
        {t('research.evaluation')}
      </h2>
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
        For professors: add comments and score for the selected research.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            {t('research.comments')}
          </label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-indigo-500/30"
            placeholder="Add your evaluation comments..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            {t('research.score')}
          </label>
          <input
            type="number"
            min={0}
            max={100}
            value={score}
            onChange={(e) => setScore(e.target.value)}
            className="w-full max-w-[120px] px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="0–100"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 rounded-2xl bg-primary dark:bg-indigo-600 text-white font-medium hover:opacity-90 transition-opacity"
        >
          Submit evaluation
        </button>
      </form>
    </div>
  )
}
