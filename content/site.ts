import { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  name: "شركة نسر العالمية لتقنية المعلومات",
  nameEn: "NSR Global Information Technology",
  shortName: "NSR IT",
  tagline: "حلول التكنولوجيا ونظم المعلومات",
  description: "شركة متخصصة في تقديم أحدث الاستشارات والحلول البرمجية المتكاملة، البنية التحتية السحابية، وابتكارات التحول الرقمي.",
  logo: {
    main: "/img/nsr-logo.png",
    alt: "NSR Global Information Technology Logo"
  },
  navigation: [
    { label: "الخدمات", href: "#services" },
    { label: "المشاريع", href: "#projects" },
    { label: "من نحن", href: "#about" },

    { label: "اتصل بنا", href: "#contact" },
    { label: "الشركاء", href: "/partners" }
  ],
  footer: {
    quickLinks: [
      { label: "الخدمات", href: "#services" },
      { label: "المشاريع", href: "#projects" },
      { label: "من نحن", href: "#about" },

      { label: "اتصل بنا", href: "#contact" },
      { label: "الشركاء", href: "/partners" }
    ],
    legalLinks: [
      { label: "سياسة الخصوصية", href: "/privacy" },
      { label: "الشروط والأحكام", href: "/terms" }
    ],
    mapLink: {
      label: "موقعنا على الخريطة",
      href: "https://maps.app.goo.gl/jveCJ1KXMBHFWtPv7",
      isExternal: true
    },
    copyright: "جميع الحقوق محفوظة © 2026 شركة نسر العالمية لتقنية المعلومات (NSR IT International).",
    feedbackForm: {
      title: "يسعدنا سماع رأيك ومساعدتك",
      description: "تواجه مشكلة أو لديك ملاحظة لتحسين تجربتك؟ شاركنا تفاصيلها ومقترحاتك لنتمكن من تطوير خدماتنا وتقديم الدعم الفوري لك.",
      namePlaceholder: "الاسم الكامل",
      emailPlaceholder: "بريدك الإلكتروني",
      typePlaceholder: "نوع الرسالة...",
      types: [
        { value: "suggestion", label: "ملاحظة / اقتراح" },
        { value: "complaint", label: "شكوى" },
        { value: "inquiry", label: "استفسار عام" }
      ],
      messagePlaceholder: "تفاصيل الملاحظة أو الشكوى...",
      submitButtonText: "إرسال الملاحظة",
      successMessage: "✓ تم الإرسال بنجاح!"
    }
  }
};
