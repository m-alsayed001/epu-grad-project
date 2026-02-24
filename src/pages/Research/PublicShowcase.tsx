import { useLanguage } from '../../contexts/LanguageContext'

const projects = [
  {
    id: 1,
    title: 'Machine Learning Applications in Medical Diagnosis',
    student: 'Ahmed Hassan',
    supervisor: 'Dr. Sara Mohammed',
    abstract: 'This research explores the use of deep learning models for early detection of diseases from medical imaging, achieving improved accuracy over traditional methods.',
  },
  {
    id: 2,
    title: 'Blockchain for Transparent Supply Chain Management',
    student: 'Layla Ibrahim',
    supervisor: 'Dr. Omar Khalil',
    abstract: 'A decentralized system using smart contracts to ensure transparency and traceability in supply chains, with a focus on food and pharmaceutical sectors.',
  },
  {
    id: 3,
    title: 'Natural Language Processing for Arabic Sentiment Analysis',
    student: 'Youssef Ali',
    supervisor: 'Dr. Nadia Fathi',
    abstract: 'Development of NLP models tailored for Arabic text to perform sentiment analysis on social media and customer feedback with high accuracy.',
  },
]

export function PublicShowcase() {
  const { t } = useLanguage()

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        {t('research.showcase')}
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article
            key={p.id}
            className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-soft overflow-hidden hover:shadow-md transition-all duration-300"
          >
            <div className="p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white text-lg mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                Student: {p.student}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                Supervisor: {p.supervisor}
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-3">
                {p.abstract}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 dark:bg-indigo-500/20 text-primary dark:text-indigo-300 font-medium text-sm hover:bg-primary/20 dark:hover:bg-indigo-500/30 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {t('research.download')}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
