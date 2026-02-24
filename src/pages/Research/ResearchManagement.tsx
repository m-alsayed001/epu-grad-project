import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import toast from 'react-hot-toast'

type ResearchRequestStatus = 'under_review' | 'accepted' | 'rejected'

type ResearchRequest = {
  id: string
  doctorId: string
  doctorName: string
  topic: string
  details: string
  status: ResearchRequestStatus
}

const doctors = [
  { id: 'd1', name: 'Dr. Ahmed Ali' },
  { id: 'd2', name: 'Dr. Sara Hassan' },
  { id: 'd3', name: 'Dr. Omar Khaled' },
] as const

export function ResearchManagement() {
  const { t } = useLanguage()
  const [requests, setRequests] = useState<ResearchRequest[]>([])
  const [selectedDoctorId, setSelectedDoctorId] = useState('')
  const [topic, setTopic] = useState('')
  const [details, setDetails] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDoctorId) {
      toast.error(t('research.doctor.placeholder'))
      return
    }
    if (!topic.trim()) {
      toast.error(t('research.field.topic'))
      return
    }

    setIsSubmitting(true)
    const doctor = doctors.find((d) => d.id === selectedDoctorId)!

    setTimeout(() => {
      const newRequest: ResearchRequest = {
        id: String(Date.now()),
        doctorId: doctor.id,
        doctorName: doctor.name,
        topic: topic.trim(),
        details: details.trim(),
        status: 'under_review',
      }

      setRequests((prev) => [newRequest, ...prev])
      setTopic('')
      setDetails('')
      setSelectedDoctorId('')
      setIsSubmitting(false)
      toast.success(t('research.submitted'))
    }, 800)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-soft p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
            {t('research.requestTitle')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t('research.requestDescription')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-200">
                {t('research.field.doctor')}
              </label>
              <select
                value={selectedDoctorId}
                onChange={(e) => setSelectedDoctorId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-indigo-500/30 focus:border-primary dark:focus:border-indigo-500"
              >
                <option value="">
                  {t('research.doctor.placeholder')}
                </option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-200">
                {t('research.field.topic')}
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-indigo-500/30 focus:border-primary dark:focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-200">
              {t('research.field.details')}
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={4}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-indigo-500/30 focus:border-primary dark:focus:border-indigo-500 resize-y"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-2xl bg-primary dark:bg-indigo-600 text-white font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {t('research.submitRequest')}
            </button>
          </div>
        </form>
      </div>

      {requests.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-soft p-6">
          <h3 className="text-md font-semibold text-slate-900 dark:text-white mb-4">
            {t('research.status')}
          </h3>
          <ul className="space-y-3">
            {requests.map((req) => (
              <li
                key={req.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600"
              >
                <div className="flex flex-wrap justify-between gap-2 mb-2">
                  <p className="font-medium text-slate-900 dark:text-white">
                    {req.topic}
                  </p>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200">
                    {t('research.underReview')}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-2 line-clamp-2">
                  {req.details || '-'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium">{t('research.assignedDoctor')}:</span> {req.doctorName}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
