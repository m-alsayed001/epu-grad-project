import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import toast from 'react-hot-toast'

const allowedTypes = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
]

export function FileUpload() {
  const { t } = useLanguage()
  const [isDragging, setIsDragging] = useState(false)
  const [files, setFiles] = useState<File[]>([])

  const validate = (file: File) => {
    if (!allowedTypes.includes(file.type)) {
      toast.error(`Invalid file type: ${file.name}. Use PDF or Word.`)
      return false
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File must be under 10MB')
      return false
    }
    return true
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const dropped = Array.from(e.dataTransfer.files).filter(validate)
    setFiles((prev) => [...prev, ...dropped])
    if (dropped.length) toast.success(`${dropped.length} file(s) added`)
  }

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []).filter(validate)
    setFiles((prev) => [...prev, ...selected])
    if (selected.length) toast.success(`${selected.length} file(s) added`)
    e.target.value = ''
  }

  const remove = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-soft p-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        {t('research.upload')}
      </h2>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
          isDragging
            ? 'border-primary dark:border-indigo-500 bg-primary/5 dark:bg-indigo-500/10'
            : 'border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/30'
        }`}
      >
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          multiple
          onChange={handleSelect}
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="cursor-pointer block">
          <svg
            className="mx-auto w-12 h-12 text-slate-400 dark:text-slate-500 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="text-slate-600 dark:text-slate-400 font-medium">
            {t('research.uploadDesc')}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">PDF or Word, max 10MB</p>
          <span className="inline-block mt-4 px-4 py-2 rounded-xl bg-primary dark:bg-indigo-600 text-white text-sm font-medium">
            Browse files
          </span>
        </label>
      </div>
      {files.length > 0 && (
        <ul className="mt-6 space-y-2">
          {files.map((file, i) => (
            <li
              key={i}
              className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50"
            >
              <span className="text-sm text-slate-700 dark:text-slate-300 truncate">{file.name}</span>
              <button
                type="button"
                onClick={() => remove(i)}
                className="text-red-600 dark:text-red-400 text-sm font-medium hover:underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
