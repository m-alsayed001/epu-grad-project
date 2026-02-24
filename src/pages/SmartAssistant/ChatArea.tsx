import { useRef, useEffect, useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'

type Message = { role: 'user' | 'assistant'; content: string }

type Props = {
  title: string
  statusKey: string
  messages: Message[]
  onSend: (content: string) => void
  placeholder: string
  sendLabel: string
  isProcessing: boolean
}

export function ChatArea({ title, statusKey, messages, onSend, placeholder, sendLabel, isProcessing }: Props) {
  const { t } = useLanguage()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // #region agent log
  useEffect(() => {
    if (messages.length > 0) {
      fetch('http://127.0.0.1:7243/ingest/56d8b674-984d-47d6-a603-a2b6d9d9c1ac',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChatArea.tsx:useEffect',message:'messages prop',data:{messagesCount:messages.length,lastRole:messages[messages.length-1]?.role},timestamp:Date.now(),hypothesisId:'E'})}).catch(()=>{});
    }
  }, [messages])
  // #endregion

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/56d8b674-984d-47d6-a603-a2b6d9d9c1ac',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ChatArea.tsx:handleSubmit',message:'handleSubmit',data:{inputLength:input.length,trimmedLength:input.trim().length,willCallOnSend:!!input.trim()},timestamp:Date.now(),hypothesisId:'D'})}).catch(()=>{});
    // #endregion
    if (input.trim()) {
      onSend(input.trim())
      setInput('')
    }
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50">
        <h2 className="font-semibold text-slate-900 dark:text-white text-lg">{title}</h2>
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
              isProcessing
                ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200'
                : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${isProcessing ? 'animate-pulse bg-amber-500' : 'bg-emerald-500'}`}
            />
            {t(statusKey)}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 dark:text-slate-400 py-12">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-indigo-500/10 dark:from-indigo-500/20 dark:to-primary/20 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-primary dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="font-medium text-slate-700 dark:text-slate-300">Start a conversation</p>
            <p className="text-sm mt-1">Type your message below</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] lg:max-w-[75%] px-4 py-3 rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-primary dark:bg-indigo-600 text-white rounded-br-md'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-md'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-slate-100 dark:bg-slate-700 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-indigo-500/30 focus:border-primary dark:focus:border-indigo-500 transition-all duration-300"
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={isProcessing || !input.trim()}
            className="px-6 py-3 rounded-2xl bg-primary dark:bg-indigo-600 text-white font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-300"
          >
            {sendLabel}
          </button>
        </div>
      </form>
    </div>
  )
}
