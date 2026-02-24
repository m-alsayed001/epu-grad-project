import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'

type Message = { role: 'user' | 'assistant'; content: string }

type ModelKey = 'fast' | 'balanced' | 'advanced'

type Props = {
  onClose: () => void
}

export function AssistantPopup({ onClose }: Props) {
  const { t } = useLanguage()
  const [model, setModel] = useState<ModelKey>('balanced')
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    const content = input.trim()
    if (!content) return

    setMessages((prev) => [...prev, { role: 'user', content }])
    setInput('')
    setIsProcessing(true)

    setTimeout(() => {
      const modelLabel = t(`assistant.model.${model}`)
      const reply: Message = {
        role: 'assistant',
        content: `(${modelLabel}) This is a demo response for: "${content.slice(0, 40)}..."`,
      }
      setMessages((prev) => [...prev, reply])
      setIsProcessing(false)
    }, 900)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-end md:items-center md:justify-center bg-slate-900/20 md:bg-slate-900/40 backdrop-blur-sm">
      <div className="w-full max-w-md md:max-w-lg mx-2 mb-3 md:mb-0 rounded-3xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden">
        <header className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 bg-linear-to-r from-primary/10 via-indigo-500/5 to-primary/5 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t('assistant.popup.title')}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
              {t('assistant.popup.subtitle')}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span>{t('assistant.model.label')}:</span>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value as ModelKey)}
                className="px-2 py-1 rounded-full bg-white/70 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-[11px] text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-primary/30"
              >
                <option value="fast">{t('assistant.model.fast')}</option>
                <option value="balanced">{t('assistant.model.balanced')}</option>
                <option value="advanced">{t('assistant.model.advanced')}</option>
              </select>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <span className="sr-only">{t('assistant.popup.close')}</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-[220px] max-h-[380px] overflow-y-auto px-4 py-3 space-y-3 bg-slate-50/60 dark:bg-slate-900">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 dark:text-slate-400 py-6">
              <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-primary/10 to-indigo-500/10 dark:from-indigo-500/20 dark:to-primary/20 flex items-center justify-center mb-3">
                <svg className="w-7 h-7 text-primary dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m12.728 0L18.343 5.343M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-xs font-medium">Start chatting with the assistant</p>
              <p className="text-[11px] mt-0.5">Ask about research topics, courses, or university info.</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-3 py-2.5 rounded-2xl text-xs ${
                  msg.role === 'user'
                    ? 'bg-primary text-white rounded-br-md'
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-md border border-slate-100 dark:border-slate-700'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex justify-start">
              <div className="px-3 py-2.5 rounded-2xl rounded-bl-md bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '120ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '240ms' }} />
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <div className="flex sm:hidden items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <select
                value={model}
                onChange={(e) => setModel(e.target.value as ModelKey)}
                className="px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-[11px] text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-primary/30"
              >
                <option value="fast">{t('assistant.model.fast')}</option>
                <option value="balanced">{t('assistant.model.balanced')}</option>
                <option value="advanced">{t('assistant.model.advanced')}</option>
              </select>
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('assistant.placeholder')}
              className="flex-1 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-indigo-500/30 focus:border-primary dark:focus:border-indigo-500"
              disabled={isProcessing}
            />
            <button
              type="submit"
              disabled={isProcessing || !input.trim()}
              className="px-4 py-2 rounded-2xl bg-primary dark:bg-indigo-600 text-white text-xs font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {t('assistant.send')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

