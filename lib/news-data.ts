export interface NewsItem {
  id: string
  slug: string
  title: string
  titleEn?: string
  category: string
  categoryEn?: string
  date: string
  readTime: string
  readTimeEn?: string
  author: string
  authorEn?: string
  summary: string
  summaryEn?: string
  content: string
  contentEn?: string
  imageUrl?: string
  videoUrl?: string
  images?: string[]
  isPublished: boolean
  views?: number
}

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: '1',
    slug: 'cloud-platform-launch-2026',
    title: 'شركة نسر العالمية تطلق منصتها السحابية الجيل الجديد للمؤسسات',
    titleEn: 'NSR IT International Launches Enterprise Next-Gen Cloud Platform',
    category: 'أنظمة سحابية',
    categoryEn: 'Cloud Systems',
    date: '2026-08-08',
    readTime: '4 دقائق',
    readTimeEn: '4 mins read',
    author: 'فريق التحرير التقني',
    authorEn: 'Tech Editorial Team',
    summary: 'أعلنت الشركة اليوم عن إطلاق المنصة التقنية الحديثة لدعم التحول الرقمي السريع للشركات والمؤسسات الكبرى.',
    summaryEn: 'The company today announced the rollout of its next-generation cloud architecture designed to accelerate digital transformation for enterprises.',
    content: `في خطوة تعزز مكانتها كأحد أبرز قادة التكنولوجيا في المنطقة، أعلنت شركة نسر العالمية لتقنية المعلومات اليوم عن إطلاق الجيل الجديد من منصتها السحابية المخصصة للقطاعات الحكومية والمؤسسات الكبرى.

تتميز المنصة الجديدة بمعمارية هجينة تضمن أعلى مستويات الأمن والسرعة، مع دعم أتمتة العمليات باستخدام نماذج الذكاء الاصطناعي التكيفية. وتوفر حلول توازن الأحمال الذكية والمرونة التشغيلية المطلوبة لتغطية كافة متطلبات التحول الرقمي.

وصرح الرئيس التنفيذي للتكنولوجيا في نسر العالمية بأن هذا الإطلاق يمثل ثمرة جهود متواصلة من أبحاث التطوير والهندسة البرمجية المستدامة، بهدف تزويد شركائنا بأداة قوية ومرنة تمكنهم من التوسع دون تكاليف إضافية غير محسوبة.`,
    contentEn: `In a milestone reinforcing its position as a leading technology vendor in the region, NSR IT International today announced the launch of its next-generation hybrid cloud platform tailored for government and enterprise sectors.

The new platform features a resilient hybrid architecture guaranteeing maximum security and low latency, backed by AI-driven automation capabilities. It delivers intelligent load balancing and elastic scaling required to support mission-critical workloads.

"This launch represents the culmination of continuous software engineering research aimed at empowering our partners with scalable, high-performance infrastructure," stated the Chief Technology Officer at NSR IT International.`,
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isPublished: true,
    views: 1420,
  },
  {
    id: '2',
    slug: 'cybersecurity-partnership-agreement',
    title: 'توقيع اتفاقية شراكة استراتيجية لتأمين البنى التحتية الرقمية',
    titleEn: 'Signing of Strategic Partnership Agreement to Secure Digital Infrastructure',
    category: 'شراكات',
    categoryEn: 'Partnerships',
    date: '2026-08-02',
    readTime: '3 دقائق',
    readTimeEn: '3 mins read',
    author: 'إدارة العلاقات العامة',
    authorEn: 'PR & Corporate Comms',
    summary: 'تعزيز التعاون التقني في مجالات الأمن السيبراني لحماية البيانات الحساسة والبنى التحتية الحيوية.',
    summaryEn: 'Fostering technical collaboration in cybersecurity to protect sensitive enterprise data and critical infrastructure.',
    content: `وقعت شركة نسر العالمية لتقنية المعلومات عقد شراكة استراتيجية مع كبرى الجهات الأمنية التقنية لتطوير البنى التحتية الرقمية ورفع كفاءة الجدران النارية والأنظمة الذكية.

تهدف هذه الشراكة إلى تبادل الخبرات وبناء كوادر متخصصة في الكشف المبكر عن الهجمات التهديدية، بالإضافة إلى تقديم استشارات دورية لحماية أصول المعلومات.`,
    contentEn: `NSR IT International has signed a strategic partnership agreement with leading global cybersecurity alliances to fortify digital infrastructure and deploy AI-driven firewall defense systems.

This partnership aims to foster knowledge sharing, build specialized threat intelligence capabilities, and perform continuous risk assessments for critical information assets.`,
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop',
    videoUrl: '',
    isPublished: true,
    views: 980,
  },
  {
    id: '3',
    slug: 'iso-27001-certification-achievement',
    title: 'حصلت نسر العالمية على شهادة الجودة ISO 27001 للأمن السيبراني',
    titleEn: 'NSR Awarded Prestigious ISO 27001 Certification for Information Security',
    category: 'إنجازات',
    categoryEn: 'Achievements',
    date: '2026-07-25',
    readTime: '5 دقائق',
    readTimeEn: '5 mins read',
    author: 'قسم الجودة والحوكمة',
    authorEn: 'Quality & Governance Dept.',
    summary: 'تأكيد الالتزام الكامل بأعلى معايير إدارة أمن المعلومات العالمية وضمان حماية أصول المعرفة وبيانات العملاء.',
    summaryEn: 'Reaffirming strict compliance with international information security standards and client data governance.',
    content: `نجحت شركة نسر العالمية في اجتياز كافة التقييمات وتوجت بالحصول على شهادة الجودة العالمية ISO 27001 المعترف بها دولياً في مجال إدارة أمن المعلومات.

ويعكس هذا الإنجاز المستمر حرص الشركة على تطبيق أقصى ضوابط الأمان لحماية بيانات العملاء وتقديم خدمات برمجية وسحابية موثوقة ذات كفاءة استثنائية.`,
    contentEn: `NSR IT International has successfully passed all rigorous audits and achieved international ISO 27001 certification for Information Security Management Systems (ISMS).

This milestone reflects NSR's unwavering commitment to enforcing robust cybersecurity frameworks and delivering trusted software and cloud services to enterprise clients.`,
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isPublished: true,
    views: 2150,
  },
  {
    id: '4',
    slug: 'quarterly-cyber-threats-report-2026',
    title: 'تقرير الأمن السيبراني الربع سنوي لعام 2026 والتحليلات المستقبليّة',
    titleEn: 'Q3 2026 Cybersecurity Threat Intelligence & Future Risk Analysis',
    category: 'أمن سيبراني',
    categoryEn: 'Cybersecurity',
    date: '2026-08-09',
    readTime: '6 دقائق',
    readTimeEn: '6 mins read',
    author: 'مركز البحوث والابتكار',
    authorEn: 'Research & Innovation Center',
    summary: 'استعراض شامل لأهم الثغرات الشائعة والحلول الوقائية الواجب اتباعها لحماية الأنظمة الموزعة.',
    summaryEn: 'Comprehensive insights into common software vulnerabilities and preventive strategies for distributed systems.',
    content: `أصدر قسم الأبحاث والتحليل في نسر العالمية تقريره الدشين للربع الثالث من عام 2026، والذي يسلّط الضوء على اتجاهات الهجمات الرقمية المتطورة وأحدث الطرق للوقاية منها.`,
    contentEn: `NSR's Research & Innovation division has released its Q3 2026 Threat Intelligence Report, highlighting evolving cyber risk vectors and proactive defense strategies.`,
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    videoUrl: '',
    isPublished: false,
    views: 0,
  },
]
