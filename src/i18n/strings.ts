/**
 * Interface text in both languages.
 * Content (projects, certificates, bio…) lives in src/content — Arabic versions in src/content/ar.ts.
 */
const en = {
  skip: 'Skip to content',
  loading: 'Loading',
  home: 'home',
  letsTalk: 'Let’s talk',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  toDark: 'Switch to dark mode',
  toLight: 'Switch to light mode',
  switchLang: 'التبديل إلى العربية',
  langShort: 'ع',

  nav: {
    about: 'About',
    expertise: 'Expertise',
    work: 'Work',
    journey: 'Journey',
    recognition: 'Recognition',
    contact: 'Contact',
  },

  portfolio: 'Portfolio',
  exploreWork: 'Explore My Work',
  contactMe: 'Contact Me',
  disciplines: 'Disciplines',

  about: {
    label: 'About',
    title: 'A scientist’s patience, a builder’s itch',
    vision: 'Vision & ambition',
    interests: 'Professional interests',
    values: 'Values I work by',
  },

  skills: {
    label: 'Expertise',
    title: 'Six disciplines, one way of thinking',
    intro: 'The areas I work across and keep learning in. Each one sharpens the others',
    focus: 'Focus areas',
  },

  work: {
    label: 'Selected work',
    title: 'Featured projects',
    intro: 'A growing body of work across science, software, design and ventures',
    samplesNote: 'Entries tagged Sample are starter concepts and will be replaced with finished work',
    filter: 'Filter projects by field',
    all: 'All',
    sample: 'Sample',
    view: 'View Project',
    live: 'Live Demo',
    repo: 'Source code',
    caseStudy: 'Case study',
    technologies: 'Technologies',
    close: 'Close',
    closeProject: 'Close project',
    sampleBanner: 'Sample entry — starter concept, not finished work',
    field: 'Field',
    status: 'Status',
    year: 'Year',
    role: 'Role',
    highlights: 'Highlights',
    techMethods: 'Technologies & methods',
    preview: 'Preview artwork for',
  },

  journey: {
    label: 'Experience & journey',
    title: 'The path so far',
    intro: 'Education, experience, initiatives and the projects that shaped how I work',
    empty: 'This timeline is being documented — check back soon',
    template: 'Template',
  },

  recognition: {
    label: 'Achievements & certificates',
    title: 'Learning, on the record',
    intro: 'Certificates, courses and recognition — open any certificate to view it',
    empty: 'Certificates and achievements will be listed here soon',
    show: 'Show certificate',
    hide: 'Hide',
    verify: 'Verify credential',
    closeCert: 'Close certificate',
  },

  contact: {
    label: 'Contact',
    title: 'Have an idea worth building? Let’s talk',
    intro:
      'Open to collaborations, projects and conversations with companies, institutions and founders. Send a message and I’ll get back to you',
    name: 'Your name',
    email: 'Email address',
    subject: 'Subject (optional)',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    errName: 'Please enter your name',
    errEmail: 'Please enter a valid email address',
    errMessage: 'Please write at least a short message (10+ characters)',
    sent: 'Thank you — your message has been sent. I’ll reply as soon as I can',
    mailto: 'Your email app should now be open with the message ready to send',
    error: 'Something went wrong while sending. Please try again in a moment',
    unconfigured: 'The contact form isn’t connected yet. Please use one of the channels listed here',
    newMessage: 'New message from',
    channels: { email: 'Email', linkedin: 'LinkedIn', github: 'GitHub', whatsapp: 'WhatsApp' },
  },

  footer: {
    navigate: 'Navigate',
    elsewhere: 'Elsewhere',
    top: 'Back to top',
    rights: 'All rights reserved',
  },

  status: { concept: 'Concept', 'in-progress': 'In progress', completed: 'Completed' },
  journeyKind: { education: 'Education', work: 'Experience', initiative: 'Initiative', project: 'Project' },
  achievementKind: { certificate: 'Certificate', course: 'Course', award: 'Award', participation: 'Participation' },
  category: {
    Biotechnology: 'Biotechnology',
    Software: 'Software',
    'UI/UX': 'UI/UX',
    'Digital Solutions': 'Digital Solutions',
    Creative: 'Creative',
    Entrepreneurship: 'Entrepreneurship',
  },
};

export type Strings = typeof en;

const ar: Strings = {
  skip: 'انتقل إلى المحتوى',
  loading: 'جارٍ التحميل',
  home: 'الرئيسية',
  letsTalk: 'لنتحدث',
  openMenu: 'فتح القائمة',
  closeMenu: 'إغلاق القائمة',
  toDark: 'التبديل إلى الوضع الداكن',
  toLight: 'التبديل إلى الوضع الفاتح',
  switchLang: 'Switch to English',
  langShort: 'EN',

  nav: {
    about: 'نبذة',
    expertise: 'الخبرات',
    work: 'الأعمال',
    journey: 'المسيرة',
    recognition: 'الشهادات',
    contact: 'تواصل',
  },

  portfolio: 'معرض الأعمال',
  exploreWork: 'استكشف أعمالي',
  contactMe: 'تواصل معي',
  disciplines: 'التخصصات',

  about: {
    label: 'نبذة عني',
    title: 'صبر العالِم، وشغف البنّاء',
    vision: 'الرؤية والطموح',
    interests: 'الاهتمامات المهنية',
    values: 'القيم التي أعمل بها',
  },

  skills: {
    label: 'الخبرات',
    title: 'ستة مجالات، وطريقة تفكير واحدة',
    intro: 'المجالات التي أعمل فيها وأواصل التعلّم فيها، وكل مجال منها يصقل الآخر',
    focus: 'مجالات التركيز',
  },

  work: {
    label: 'أعمال مختارة',
    title: 'أبرز المشاريع',
    intro: 'مجموعة متنامية من الأعمال في العلوم والبرمجيات والتصميم وريادة الأعمال',
    samplesNote: 'المشاريع الموسومة بـ «نموذج» أفكار أولية وسيتم استبدالها بأعمال منجزة',
    filter: 'تصفية المشاريع حسب المجال',
    all: 'الكل',
    sample: 'نموذج',
    view: 'عرض المشروع',
    live: 'معاينة مباشرة',
    repo: 'الكود المصدري',
    caseStudy: 'دراسة الحالة',
    technologies: 'التقنيات',
    close: 'إغلاق',
    closeProject: 'إغلاق المشروع',
    sampleBanner: 'مشروع نموذجي — فكرة أولية وليس عملاً منجزاً',
    field: 'المجال',
    status: 'الحالة',
    year: 'السنة',
    role: 'الدور',
    highlights: 'أبرز النقاط',
    techMethods: 'التقنيات والأساليب',
    preview: 'صورة توضيحية لمشروع',
  },

  journey: {
    label: 'الخبرة والمسيرة',
    title: 'المسيرة حتى الآن',
    intro: 'التعليم والخبرات والمبادرات والمشاريع التي شكّلت طريقة عملي',
    empty: 'يجري توثيق هذه المسيرة — تابعنا قريباً',
    template: 'قالب',
  },

  recognition: {
    label: 'الإنجازات والشهادات',
    title: 'تعلّم موثّق',
    intro: 'شهادات ودورات وتكريمات — يمكنك فتح أي شهادة لعرضها',
    empty: 'ستُعرض الشهادات والإنجازات هنا قريباً',
    show: 'عرض الشهادة',
    hide: 'إخفاء',
    verify: 'التحقق من الشهادة',
    closeCert: 'إغلاق الشهادة',
  },

  contact: {
    label: 'تواصل',
    title: 'لديك فكرة تستحق البناء؟ لنتحدث',
    intro:
      'منفتح على التعاون والمشاريع والحوار مع الشركات والمؤسسات وروّاد الأعمال. أرسل رسالتك وسأعود إليك',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    subject: 'الموضوع (اختياري)',
    message: 'الرسالة',
    send: 'إرسال الرسالة',
    sending: 'جارٍ الإرسال…',
    errName: 'يرجى إدخال اسمك',
    errEmail: 'يرجى إدخال بريد إلكتروني صحيح',
    errMessage: 'يرجى كتابة رسالة قصيرة على الأقل (10 أحرف أو أكثر)',
    sent: 'شكراً لك — تم إرسال رسالتك، وسأرد عليك في أقرب وقت',
    mailto: 'يُفترض أن يكون تطبيق البريد قد فُتح والرسالة جاهزة للإرسال',
    error: 'حدث خطأ أثناء الإرسال، يرجى المحاولة بعد قليل',
    unconfigured: 'نموذج التواصل غير مفعّل بعد، يرجى استخدام إحدى وسائل التواصل المذكورة',
    newMessage: 'رسالة جديدة من',
    channels: { email: 'البريد', linkedin: 'لينكدإن', github: 'GitHub', whatsapp: 'واتساب' },
  },

  footer: {
    navigate: 'التنقل',
    elsewhere: 'روابط أخرى',
    top: 'العودة للأعلى',
    rights: 'جميع الحقوق محفوظة',
  },

  status: { concept: 'فكرة', 'in-progress': 'قيد التنفيذ', completed: 'مكتمل' },
  journeyKind: { education: 'تعليم', work: 'خبرة', initiative: 'مبادرة', project: 'مشروع' },
  achievementKind: { certificate: 'شهادة', course: 'دورة', award: 'جائزة', participation: 'مشاركة' },
  category: {
    Biotechnology: 'التقنية الحيوية',
    Software: 'البرمجيات',
    'UI/UX': 'تجربة وواجهة المستخدم',
    'Digital Solutions': 'حلول رقمية',
    Creative: 'إبداعي',
    Entrepreneurship: 'ريادة الأعمال',
  },
};

export const strings = { en, ar };
export type Lang = keyof typeof strings;
