import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'

export type Locale = 'en' | 'ar'

type LanguageContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const translations: Record<Locale, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.assistant': 'Smart Assistant',
    'nav.research': 'Research Platform',
    'nav.login': 'Login',
    'hero.title': 'EPU Web Platform & Digital Services Ecosystem',
    'hero.subtitle': 'Smart Assistant • Research Platform • Digital Academic Services',
    'hero.cta.assistant': 'Access Smart Assistant',
    'hero.cta.research': 'Research Platform',
    'hero.cta.login': 'Login',
    'services.title': 'Our Services',
    'services.smart.title': 'Smart Assistant',
    'services.smart.desc': 'EPU Smart Assistant for guidance and support.',
    'services.research.title': 'Research Platform',
    'services.research.desc': 'Submit and manage your academic research.',
    'services.news.title': 'News & Announcements',
    'services.news.desc': 'Latest university news and updates.',
    'services.academic.title': 'Academic Services',
    'services.academic.desc': 'Digital academic and administrative services.',
    'news.title': 'News & Announcements',
    'news.readMore': 'Read More',
    'quick.title': 'Quick Access',
    'quick.research': 'Research Platform',
    'quick.assistant': 'Smart Assistant',
    'quick.public': 'Public Information',
    'quick.studentLogin': 'Student Login',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',
    'assistant.title': 'Smart Assistant',
    'assistant.graduation': 'Graduation Project Assistant',
    'assistant.subjects': 'Subjects Selection Assistant',
    'assistant.rag': 'Knowledge Retrieval (RAG)',
    'assistant.placeholder': 'Type your message...',
    'assistant.send': 'Send',
    'assistant.status.active': 'Active',
    'assistant.status.processing': 'Processing',
    'research.title': 'Research Platform',
    'research.manage': 'Research Management',
    'research.create': 'Create New Research',
    'research.edit': 'Edit',
    'research.delete': 'Delete',
    'research.upload': 'File Upload',
    'research.uploadDesc': 'Drag & drop PDF or Word files here',
    'research.status': 'Research Status',
    'research.draft': 'Draft',
    'research.underReview': 'Under Review',
    'research.needsRevision': 'Needs Revision',
    'research.accepted': 'Accepted',
    'research.rejected': 'Rejected',
    'research.evaluation': 'Evaluation Panel',
    'research.comments': 'Add Comments',
    'research.score': 'Score',
    'research.showcase': 'Public Research Showcase',
    'research.download': 'Download PDF',
    'research.requestTitle': 'Request a Research Consultation',
    'research.requestDescription': 'Choose a doctor, describe your research idea, and send it for review.',
    'research.field.doctor': 'Select Doctor',
    'research.field.topic': 'Research topic or question',
    'research.field.details': 'Additional details for the doctor',
    'research.submitRequest': 'Send for Review',
    'research.submitted': 'Your request has been submitted for review.',
    'research.doctor.placeholder': 'Choose a doctor',
    'research.statusLabel': 'Request status',
    'research.assignedDoctor': 'Assigned doctor',
    'assistant.popup.title': 'EPU Smart Assistant',
    'assistant.popup.subtitle': 'Ask anything about studies, research, or university services.',
    'assistant.popup.open': 'Chat with Assistant',
    'assistant.popup.close': 'Close',
    'assistant.model.label': 'Model',
    'assistant.model.fast': 'Fast',
    'assistant.model.balanced': 'Balanced',
    'assistant.model.advanced': 'Advanced',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.assistant': 'المساعد الذكي',
    'nav.research': 'منصة الأبحاث',
    'nav.login': 'تسجيل الدخول',
    'hero.title': 'منصة جامعة إيبلا الرقمية ومنظومة الخدمات الإلكترونية',
    'hero.subtitle': 'المساعد الذكي • منصة الأبحاث • الخدمات الأكاديمية الرقمية',
    'hero.cta.assistant': 'الدخول للمساعد الذكي',
    'hero.cta.research': 'منصة الأبحاث',
    'hero.cta.login': 'تسجيل الدخول',
    'services.title': 'خدماتنا',
    'services.smart.title': 'المساعد الذكي',
    'services.smart.desc': 'مساعد إيبلا الذكي للإرشاد والدعم.',
    'services.research.title': 'منصة الأبحاث',
    'services.research.desc': 'تقديم وإدارة أبحاثك الأكاديمية.',
    'services.news.title': 'الأخبار والإعلانات',
    'services.news.desc': 'آخر أخبار وتحديثات الجامعة.',
    'services.academic.title': 'الخدمات الأكاديمية',
    'services.academic.desc': 'خدمات أكاديمية وإدارية رقمية.',
    'news.title': 'الأخبار والإعلانات',
    'news.readMore': 'اقرأ المزيد',
    'quick.title': 'وصول سريع',
    'quick.research': 'منصة الأبحاث',
    'quick.assistant': 'المساعد الذكي',
    'quick.public': 'المعلومات العامة',
    'quick.studentLogin': 'دخول الطلاب',
    'footer.contact': 'تواصل',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'assistant.title': 'المساعد الذكي',
    'assistant.graduation': 'مساعد مشروع التخرج',
    'assistant.subjects': 'مساعد اختيار المواد',
    'assistant.rag': 'استرجاع المعرفة (RAG)',
    'assistant.placeholder': 'اكتب رسالتك...',
    'assistant.send': 'إرسال',
    'assistant.status.active': 'نشط',
    'assistant.status.processing': 'جاري المعالجة',
    'research.title': 'منصة الأبحاث',
    'research.manage': 'إدارة الأبحاث',
    'research.create': 'إنشاء بحث جديد',
    'research.edit': 'تعديل',
    'research.delete': 'حذف',
    'research.upload': 'رفع الملفات',
    'research.uploadDesc': 'اسحب وأفلت ملفات PDF أو Word هنا',
    'research.status': 'حالة البحث',
    'research.draft': 'مسودة',
    'research.underReview': 'قيد المراجعة',
    'research.needsRevision': 'يحتاج مراجعة',
    'research.accepted': 'مقبول',
    'research.rejected': 'مرفوض',
    'research.evaluation': 'لوحة التقييم',
    'research.comments': 'إضافة تعليقات',
    'research.score': 'الدرجة',
    'research.showcase': 'معرض الأبحاث العامة',
    'research.download': 'تحميل PDF',
    'research.requestTitle': 'طلب استشارة بحثية',
    'research.requestDescription': 'اختر الدكتور، ثم اكتب فكرة بحثك وأرسلها للمراجعة.',
    'research.field.doctor': 'اختيار الدكتور',
    'research.field.topic': 'عنوان أو سؤال البحث',
    'research.field.details': 'تفاصيل إضافية للدكتور',
    'research.submitRequest': 'إرسال للمراجعة',
    'research.submitted': 'تم إرسال طلبك للمراجعة.',
    'research.doctor.placeholder': 'اختر الدكتور',
    'research.statusLabel': 'حالة الطلب',
    'research.assignedDoctor': 'الدكتور المشرف',
    'assistant.popup.title': 'مساعد إيبلا الذكي',
    'assistant.popup.subtitle': 'اسأل عن الدراسة أو الأبحاث أو خدمات الجامعة.',
    'assistant.popup.open': 'الدردشة مع المساعد',
    'assistant.popup.close': 'إغلاق',
    'assistant.model.label': 'النموذج',
    'assistant.model.fast': 'سريع',
    'assistant.model.balanced': 'متوازن',
    'assistant.model.advanced': 'متقدم',
    'theme.light': 'فاتح',
    'theme.dark': 'داكن',
  },
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const stored = localStorage.getItem('epu-locale') as Locale | null
    return stored === 'ar' || stored === 'en' ? stored : 'en'
  })

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem('epu-locale', newLocale)
    document.documentElement.setAttribute('dir', newLocale === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', newLocale === 'ar' ? 'ar' : 'en')
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', locale === 'ar' ? 'ar' : 'en')
  }, [locale])

  const t = useCallback(
    (key: string) => translations[locale][key] ?? key,
    [locale]
  )

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
