import { JobOpening } from "./types";

export const jobsSectionHeader = {
  subtitle: "انضم لفريقنا المبدع",
  title: "شكل مستقبل التكنولوجيا معنا اليوم",
  description: "نحن نبحث باستمرار عن العقول الشغوفة بالتحديات التقنية والابتكار."
};

export const jobsContent: JobOpening[] = [
  {
    id: "senior-frontend-dev",
    title: "مطور واجهات أمامية (Senior Frontend)",
    type: "دوام كامل",
    workplace: "عن بُعد / هجين",
    description: "خبرة لا تقل عن 4 سنوات في React أو Vue أو Tailwind CSS، وشغف بتطوير وتصميم واجهات مستخدم مذهلة وسريعة للغاية.",
    location: "جدة / الرياض",
    ctaLabel: "قدم الآن",
    ctaHref: "#contact"
  },
  {
    id: "devops-cloud-engineer",
    title: "مهندس خوادم وحوسبة سحابية (DevOps)",
    type: "دوام كامل",
    workplace: "عن بُعد / هجين",
    description: "خبرة في إدارة AWS أو Azure، مع معرفة قوية بأدوات الـ CI/CD، Docker، وKubernetes، وإدارة قواعد البيانات الضخمة وتأمينها.",
    location: "عن بُعد",
    ctaLabel: "قدم الآن",
    ctaHref: "#contact"
  },
  {
    id: "cybersecurity-specialist",
    title: "أخصائي أمن سيبراني وثغرات (Cybersecurity)",
    type: "دوام كامل",
    workplace: "عن بُعد / هجين",
    description: "خبرة في فحص ثغرات الأنظمة وبناء جدران الحماية، والتقييم الأمني الشامل، وشهادة معتمدة مثل CEH أو OSCP.",
    location: "الرياض",
    ctaLabel: "قدم الآن",
    ctaHref: "#contact"
  }
];
