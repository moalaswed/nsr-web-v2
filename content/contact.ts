import { ContactContent } from "./types";

export const contactContent: ContactContent = {
  sectionTag: "دعنا نتعاون",
  title: "ابدأ رحلتك التقنية معنا اليوم",
  subtitle: "املأ النموذج أدناه، وسيقوم مستشارنا التقني بالتواصل معك في غضون 24 ساعة.",
  infoPanel: {
    title: "معلومات الاتصال",
    description: "يمكنك التواصل معنا مباشرة عبر أي من القنوات التالية أو بزيارة مقرنا الرئيسي.",
    phones: ["00218 91 2243 773"],
    emails: ["info@nsr-it.com"],
    offices: [
      {
        type: "main",
        title: "العنوان الرئيسي",
        address: "شمال حديقة باب الحرية ,باب بن غشير , طرابلس - ليبيا"
      },
      {
        type: "secondary",
        title: "العنوان الفرعي",
        address: "ارض بلعون , بالقرب من الجامعة الدولية للعلوم الطبية , بنغازي - ليبيا"
      }
    ],
    workingHoursLabel: "ساعات العمل:",
    workingHoursValue: "الأحد - الخميس (9:00 ص - 5:00 م)"
  },
  form: {
    nameLabel: "الاسم بالكامل",
    namePlaceholder: "أدخل اسمك هنا",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "example@email.com",
    phoneLabel: "رقم الهاتف",
    phonePlaceholder: "+218 91 000 0000",
    serviceLabel: "الخدمة المطلوبة",
    servicePlaceholder: "اختر الخدمة...",
    serviceOptions: [
      { value: "software", label: "تطوير البرمجيات المخصصة" },
      { value: "cloud", label: "حلول الحوسبة السحابية" },
      { value: "security", label: "الأمن السيبراني وحماية البيانات" },
      { value: "ai", label: "الذكاء الاصطناعي وتحليل البيانات" },
      { value: "consulting", label: "الاستشارات والتحول الرقمي" },
      { value: "other", label: "أخرى" }
    ],
    messageLabel: "تفاصيل المشروع أو رسالتك",
    messagePlaceholder: "اشرح لنا تفاصيل مشروعك أو فكرتك...",
    submitButtonText: "إرسال الطلب الآن"
  }
};
