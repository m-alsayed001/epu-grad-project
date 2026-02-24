import { useLanguage } from '../../contexts/LanguageContext'
import type { AssistantTool } from './SmartAssistant'

const tools: { id: AssistantTool; key: string }[] = [
  { id: 'graduation', key: 'assistant.graduation' },
  { id: 'subjects', key: 'assistant.subjects' },
  { id: 'rag', key: 'assistant.rag' },
]

type Props = {
  activeTool: AssistantTool
  onSelectTool: (tool: AssistantTool) => void
}

export function AssistantSidebar({ activeTool, onSelectTool }: Props) {
  const { t } = useLanguage()

  return (
    <aside className="w-full lg:w-72 border-b lg:border-b-0 lg:border-e border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 p-4">
      <h3 className="font-semibold text-slate-700 dark:text-slate-200 mb-4 px-2">
        {t('assistant.title')}
      </h3>
      <nav className="space-y-1">
        {tools.map(({ id, key }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelectTool(id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-start font-medium transition-all duration-300 ${
              activeTool === id
                ? 'bg-primary dark:bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-white/20 dark:bg-white/10 flex items-center justify-center">
              {id === 'graduation' && (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                </svg>
              )}
              {id === 'subjects' && (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              )}
              {id === 'rag' && (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              )}
            </span>
            {t(key)}
          </button>
        ))}
      </nav>
    </aside>
  )
}
