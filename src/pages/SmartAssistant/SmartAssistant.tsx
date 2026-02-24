import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { AssistantSidebar } from './AssistantSidebar'
import { ChatArea } from './ChatArea'

export type AssistantTool = 'graduation' | 'subjects' | 'rag'

export function SmartAssistant() {
  const { t } = useLanguage()
  const [activeTool, setActiveTool] = useState<AssistantTool>('graduation')
  const [isProcessing, setIsProcessing] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([])

  const sendMessage = (content: string) => {
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/56d8b674-984d-47d6-a603-a2b6d9d9c1ac',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'SmartAssistant.tsx:sendMessage',message:'sendMessage called',data:{contentLength:content.length,trimmed:content.trim().length,activeTool},timestamp:Date.now(),hypothesisId:'A'})}).catch(()=>{});
    // #endregion
    if (!content.trim()) {
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/56d8b674-984d-47d6-a603-a2b6d9d9c1ac',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'SmartAssistant.tsx:sendMessage',message:'early return empty content',data:{},timestamp:Date.now(),hypothesisId:'B'})}).catch(()=>{});
      // #endregion
      return
    }
    setMessages((prev) => [...prev, { role: 'user', content }])
    setIsProcessing(true)
    setTimeout(() => {
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/56d8b674-984d-47d6-a603-a2b6d9d9c1ac',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'SmartAssistant.tsx:setTimeout',message:'timeout fired',data:{},timestamp:Date.now(),hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      try {
        const toolKey = 'assistant.' + (activeTool === 'graduation' ? 'graduation' : activeTool === 'subjects' ? 'subjects' : 'rag')
        const label = t(toolKey)
        const replyContent = `Response for "${content.slice(0, 30)}..." (${label}). This is a placeholder response.`
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: replyContent },
        ])
        setIsProcessing(false)
        // #region agent log
        fetch('http://127.0.0.1:7243/ingest/56d8b674-984d-47d6-a603-a2b6d9d9c1ac',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'SmartAssistant.tsx:setTimeout',message:'setMessages+setIsProcessing done',data:{replyLength:replyContent.length},timestamp:Date.now(),hypothesisId:'C'})}).catch(()=>{});
        // #endregion
      } catch (err) {
        // #region agent log
        fetch('http://127.0.0.1:7243/ingest/56d8b674-984d-47d6-a603-a2b6d9d9c1ac',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'SmartAssistant.tsx:setTimeout',message:'catch',data:{err:String(err)},timestamp:Date.now(),hypothesisId:'C'})}).catch(()=>{});
        // #endregion
        setIsProcessing(false)
      }
    }, 1200)
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-8rem)] rounded-2xl overflow-hidden bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 shadow-md m-4 lg:mx-8 lg:my-6">
      <AssistantSidebar activeTool={activeTool} onSelectTool={setActiveTool} />
      <ChatArea
        title={t('assistant.title')}
        statusKey={isProcessing ? 'assistant.status.processing' : 'assistant.status.active'}
        messages={messages}
        onSend={sendMessage}
        placeholder={t('assistant.placeholder')}
        sendLabel={t('assistant.send')}
        isProcessing={isProcessing}
      />
    </div>
  )
}
