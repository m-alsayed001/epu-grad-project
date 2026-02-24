import { useLanguage } from '../../contexts/LanguageContext'

const newsItems = [
  { id: 1, date: '2025-02-20', titleKey: 'News 1', descKey: 'Desc 1' },
  { id: 2, date: '2025-02-18', titleKey: 'News 2', descKey: 'Desc 2' },
  { id: 3, date: '2025-02-15', titleKey: 'News 3', descKey: 'Desc 3' },
]

const newsContent: Record<string, { en: string; ar: string }> = {
  'News 1': { en: 'New Smart Assistant features now available', ar: 'ميزات جديدة للمساعد الذكي متاحة الآن' },
  'Desc 1': { en: 'Explore enhanced guidance for graduation projects and subject selection.', ar: 'استكشف الإرشاد المحسّن لمشاريع التخرج واختيار المواد.' },
  'News 2': { en: 'Research platform submission deadline announced', ar: 'الإعلان عن موعد تقديم الأبحاث على المنصة' },
  'Desc 2': { en: 'Submit your research before the end of the semester.', ar: 'قدّم بحثك قبل نهاية الفصل الدراسي.' },
  'News 3': { en: 'Academic calendar and exam schedule updated', ar: 'تحديث التقويم الأكاديمي وجدول الامتحانات' },
  'Desc 3': { en: 'Check the portal for the latest dates and rooms.', ar: 'راجع البوابة لآخر المواعيد والقاعات.' },
}

export function NewsSection() {
  const { t, locale } = useLanguage()

  return (
    <section className="py-20 lg:py-24 bg-slate-50 dark:bg-slate-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">
          {t('news.title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map(({ id, date, titleKey, descKey }) => {
            const title = newsContent[titleKey]?.[locale] ?? titleKey
            const desc = newsContent[descKey]?.[locale] ?? descKey
            return (
              <article
                key={id}
                className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-soft overflow-hidden hover:shadow-md transition-all duration-300"
              >
                <div className="p-6">
                  <time className="text-sm text-slate-500 dark:text-slate-400 mb-2 block">
                    {new Date(date).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  <h3 className="font-semibold text-slate-900 dark:text-white text-lg mb-2">
                    {title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                    {desc}
                  </p>
                  <button
                    type="button"
                    className="text-primary dark:text-indigo-400 font-medium text-sm hover:underline"
                  >
                    {t('news.readMore')}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
