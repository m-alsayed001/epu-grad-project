import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { LanguageProvider } from './contexts/LanguageContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { Layout } from './components/Layout/Layout'
import { Landing } from './pages/Landing/Landing'
import { SmartAssistant } from './pages/SmartAssistant/SmartAssistant'
import { ResearchPlatform } from './pages/Research/ResearchPlatform'
import { Login } from './pages/Login/Login'

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Landing />} />
              <Route path="assistant" element={<SmartAssistant />} />
              <Route path="research" element={<ResearchPlatform />} />
              <Route path="login" element={<Login />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: '1rem',
              background: 'var(--color-surface)',
              color: 'var(--color-primary)',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
            },
          }}
        />
      </LanguageProvider>
    </ThemeProvider>
  )
}
