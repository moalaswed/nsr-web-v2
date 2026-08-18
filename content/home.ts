import { HeroContent, StatItem } from "./types";

export const heroContent: HeroContent = {
  badgeText: "ريادة التقنية وحلول الغد اليوم",
  titlePrefix: "نصنع المستقبل الرقمي بذكاء مع",
  titleHighlight: "شركة نسر العالمية لتقنية المعلومات",
  description: "نحن شركة متخصصة في تقديم أحدث الاستشارات والحلول البرمجية المتكاملة، البنية التحتية السحابية، وابتكارات التحول الرقمي التي تدفع عجلة نمو وتطور الشركات والمؤسسات في العصر الرقمي.",
  ctaPrimary: {
    label: "استكشف خدماتنا",
    href: "#services"
  },
  ctaSecondary: {
    label: "تواصل معنا",
    href: "#contact"
  },
  availabilityStatus: "متاحون لخدمتكم الآن"
};

export const statsContent: StatItem[] = [
  {
    id: "completed-projects",
    targetNumber: 150,
    suffix: "+",
    label: "مشروع مكتمل"
  },
  {
    id: "client-satisfaction",
    targetNumber: 98,
    suffix: "%",
    label: "نسبة رضا العملاء"
  },
  {
    id: "tech-experts",
    targetNumber: 35,
    suffix: "+",
    label: "خبير تقني"
  },
  {
    id: "years-excellence",
    targetNumber: 40,
    suffix: "",
    label: "سنوات من التميز"
  }
];
