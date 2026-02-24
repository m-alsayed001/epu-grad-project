import { useState } from 'react'
import { Hero } from './Hero'
import { ServicesSection } from './ServicesSection'
import { NewsSection } from './NewsSection'
import { QuickAccess } from './QuickAccess'
import { AssistantPopup } from './AssistantPopup'

export function Landing() {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false)

  return (
    <div className="relative">
      <Hero />
      <ServicesSection />
      <NewsSection />
      <QuickAccess />

      <button
        type="button"
        onClick={() => setIsAssistantOpen(true)}
        className="fixed bottom-6 right-6 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-primary dark:bg-indigo-600 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
      >
        <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M21 10c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 18l1.395-3.72C3.512 13.042 3 11.574 3 10c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </span>
        <span className="font-medium text-sm md:text-base">
          Smart Assistant
        </span>
      </button>

      {isAssistantOpen && (
        <AssistantPopup onClose={() => setIsAssistantOpen(false)} />
      )}
    </div>
  )
}
