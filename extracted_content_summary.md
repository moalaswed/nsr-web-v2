# Comprehensive Content & Data Extraction Report

**Source Project:** Laravel Blade Views (`welcome.blade.php`, `partners.blade.php`, `privacy.blade.php`, `terms.blade.php`)  
**Target Architecture:** Next.js App Router (`c:/next/nsr-web-v2/content`)  
**Extraction Status:** Completed (100% Arabic Copywriting, Media, Links, and Labels Extracted)

---

## 1. Overview of Generated Data Modules

All static copywriting and data structures have been extracted and converted into strongly-typed TypeScript constants ready for direct import in Next.js App Router components (`@/content`).

| Module File | Target Path | Description |
| :--- | :--- | :--- |
| **`types.ts`** | [`content/types.ts`](file:///c:/next/nsr-web-v2/content/types.ts) | TypeScript interfaces for all section data objects. |
| **`site.ts`** | [`content/site.ts`](file:///c:/next/nsr-web-v2/content/site.ts) | Brand metadata, logo paths, navigation items, footer links, and feedback form strings. |
| **`home.ts`** | [`content/home.ts`](file:///c:/next/nsr-web-v2/content/home.ts) | Hero section badges, title, description, CTAs, availability status, and 4 statistical counter metrics. |
| **`services.ts`** | [`content/services.ts`](file:///c:/next/nsr-web-v2/content/services.ts) | Detailed definitions and copywriting for all 6 core IT services. |
| **`projects.ts`** | [`content/projects.ts`](file:///c:/next/nsr-web-v2/content/projects.ts) | 8 featured client success story projects with categories and detailed descriptions. |
| **`about.ts`** | [`content/about.ts`](file:///c:/next/nsr-web-v2/content/about.ts) | Company background (44+ years experience in Libya), vision & mission card, metrics, and 4 core values. |
| **`jobs.ts`** | [`content/jobs.ts`](file:///c:/next/nsr-web-v2/content/jobs.ts) | Careers section header and 3 open job positions. |
| **`contact.ts`** | [`content/contact.ts`](file:///c:/next/nsr-web-v2/content/contact.ts) | Contact info panel, phone numbers, email addresses, Tripoli & Benghazi office locations, working hours, and form options. |
| **`partners.ts`** | [`content/partners.ts`](file:///c:/next/nsr-web-v2/content/partners.ts) | Partners page hero, metrics, marquee lists, 18 global partner brands with SVG paths, and CTA card. |
| **`privacy.ts`** | [`content/privacy.ts`](file:///c:/next/nsr-web-v2/content/privacy.ts) | Full 8-section Privacy Policy legal document content and table of contents. |
| **`terms.ts`** | [`content/terms.ts`](file:///c:/next/nsr-web-v2/content/terms.ts) | Full 9-section Terms & Conditions legal document content and table of contents. |
| **`media.ts`** | [`content/media.ts`](file:///c:/next/nsr-web-v2/content/media.ts) | Consolidated static image paths, logo vectors, maps links, and external resource URLs. |
| **`index.ts`** | [`content/index.ts`](file:///c:/next/nsr-web-v2/content/index.ts) | Central export barrel for single-line imports in Next.js. |

---

## 2. Key Extracted Data Summary

### Media & Contact Details
- **Company Name (AR):** شركة نسر العالمية لتقنية المعلومات
- **Company Name (EN):** NSR Global Information Technology
- **Logo Asset:** `/img/nsr-logo.png`
- **Primary Phone:** `+218915669281` (`tel:+218915669281`)
- **Primary Email:** `info@nsr-it.com` (`mailto:info@nsr-it.com`)
- **Tripoli Address (العنوان الرئيسي):** شمال حديقة باب الحرية ,باب بن غشير , طرابلس - ليبيا
- **Benghazi Address (العنوان الفرعي):** ارض بلعون , بالقرب من الجامعة الدولية للعلوم الطبية , بنغازي - ليبيا
- **Google Maps Location:** [NSR on Google Maps](https://maps.app.goo.gl/jveCJ1KXMBHFWtPv7)
- **Working Hours:** الأحد - الخميس (9:00 ص - 5:00 م)

---

### Core Services Extracted (`content/services.ts`)
1. **تطوير البرمجيات المخصصة (Custom Software Development)**
2. **حلول الحوسبة السحابية (Cloud Computing Solutions)**
3. **الأمن السيبراني وحماية البيانات (Cybersecurity & Data Protection)**
4. **الذكاء الاصطناعي وتحليل البيانات (AI & Big Data Analysis)**
5. **الاستشارات والتحول الرقمي (IT Consulting & Digital Transformation)**
6. **إدارة البنية التحتية والـ DevOps (Managed IT & DevOps)**

---

### Featured Client Projects Extracted (`content/projects.ts`)
1. **مصرف ليبيا المركزي (Central Bank of Libya)** - مشاريع تقنية متقدمة، توريد معدات، وتصميم وتركيب منظومة إنذار مبكر للحرائق.
2. **مصلحة الضرائب (Tax Authority)** - مشاريع التطوير التقني والتدريب لتطوير القطاع المالي.
3. **الجامعات الليبية (Libyan Universities)** - تجهيز معامل حاسوب متكاملة وتلبية الاحتياجات التقنية لجامعتي المرقب ومصراتة.
4. **وزارة التربية والتعليم (Ministry of Education)** - تركيب وتجهيز 549 معمل حاسوب في مختلف المدارس الليبية.
5. **مصلحة التسجيل العقاري (Real Estate Registry)** - نظام أرشفة إلكترونية متكامل لحفظ، تخزين، وتتبع سير المستندات.
6. **شركة البريقة لتسويق النفط (Brega Petroleum Marketing)** - نظام أرشفة إلكتروني حديث بالتعاون مع شركة Kardex.
7. **المؤسسة الوطنية للنفط (National Oil Corporation)** - حلول الحوسبة السحابية، البنية التحتية، وأنظمة الأمن والسلامة والإنذار المبكر.
8. **وزارة العمل والتأهيل (Ministry of Labor & Rehabilitation)** - بوابة إلكترونية (Portal) شاملة ورقمنة إدارة الموارد البشرية وشؤون المتقاعدين.

---

### Global Partners Extracted (`content/partners.ts`)
- **Count:** 18 Certified Partners
- **Partners:** HP, Dell, Microsoft, Adobe, Huawei, Lenovo, Red Hat, Fortinet, Combo, NEC, SEDCO, Kaspersky, Hikvision, APS, Juniper Networks, BTI Wireless, Sophos, Forcepoint.

---

## 3. How to Import and Use in Next.js

Importing the content into your Next.js App Router page components (e.g. `app/page.tsx` or `app/partners/page.tsx`) is straightforward:

```tsx
import { 
  siteConfig, 
  heroContent, 
  servicesContent, 
  projectsContent, 
  aboutContent, 
  jobsContent, 
  contactContent, 
  partnersContent 
} from "@/content";

export default function HomePage() {
  return (
    <main dir="rtl" className="font-sans">
      <h1>{heroContent.titlePrefix} <span>{heroContent.titleHighlight}</span></h1>
      <p>{heroContent.description}</p>
      
      {/* Services List */}
      <section id="services">
        <h2>{servicesContent.length} خدمات متميزة</h2>
        {servicesContent.map((service) => (
          <div key={service.id}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
```
