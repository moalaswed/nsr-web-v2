import { ServiceItem } from "./types";

export const servicesSectionHeader = {
  subtitle: "ماذا نقدم؟",
  title: "حلول وخدمات تقنية متكاملة لتسريع نمو أعمالك"
};

export const servicesContent: ServiceItem[] = [
  {
    id: "custom-software",
    title: "تطوير البرمجيات المخصصة",
    description: "بناء وتطوير تطبيقات الويب والهواتف والبرمجيات الخاصة بأعلى معايير الجودة لتلائم احتياجات أعمالك الفريدة وتسهل عملياتك.",
    iconName: "code-bracket",
    ctaLabel: "طلب الخدمة",
    ctaHref: "#contact"
  },
  {
    id: "cloud-solutions",
    title: "حلول الحوسبة السحابية",
    description: "تصميم وإدارة البنية التحتية السحابية (Cloud Infrastructure)، والترحيل السحابي الآمن لضمان مرونة وتوافرية بيانات شركتك في كل وقت.",
    iconName: "cloud",
    ctaLabel: "طلب الخدمة",
    ctaHref: "#contact"
  },
  {
    id: "cybersecurity",
    title: "الأمن السيبراني وحماية البيانات",
    description: "حماية وتأمين أصولك الرقمية وشبكتك ضد الهجمات الإلكترونية من خلال فحص الثغرات، التقييم الأمني، ووضع خطط الدفاع الاستباقية.",
    iconName: "shield-check",
    ctaLabel: "طلب الخدمة",
    ctaHref: "#contact"
  },
  {
    id: "ai-bigdata",
    title: "الذكاء الاصطناعي وتحليل البيانات",
    description: "تطوير نماذج ذكاء اصطناعي مخصصة وتطبيقات تعلم الآلة، وتحويل البيانات الضخمة إلى رؤى استراتيجية تدعم اتخاذ القرار وتزيد المبيعات.",
    iconName: "cpu-chip",
    ctaLabel: "طلب الخدمة",
    ctaHref: "#contact"
  },
  {
    id: "it-consulting",
    title: "الاستشارات والتحول الرقمي",
    description: "تقديم استشارات تقنية متخصصة لرسم خارطة طريق التحول الرقمي لمشروعك، مع تحسين كفاءة الأنظمة وتقليل التكاليف التشغيلية.",
    iconName: "light-bulb",
    ctaLabel: "طلب الخدمة",
    ctaHref: "#contact"
  },
  {
    id: "devops-managed",
    title: "إدارة البنية التحتية والـ DevOps",
    description: "إدارة وصيانة البنى التحتية للمؤسسات والشركات، وضمان التشغيل المستمر مع أتمتة عمليات النشر والاختبار لرفع جودة وكفاءة التطبيقات.",
    iconName: "cog-6-tooth",
    ctaLabel: "طلب الخدمة",
    ctaHref: "#contact"
  }
];
