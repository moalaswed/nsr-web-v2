/**
 * Content Types for NSR International Website (Next.js App Router)
 */

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface SiteConfig {
  name: string;
  nameEn: string;
  shortName: string;
  tagline: string;
  description: string;
  logo: {
    main: string;
    alt: string;
  };
  navigation: NavItem[];
  footer: {
    quickLinks: NavItem[];
    legalLinks: NavItem[];
    mapLink: NavItem;
    copyright: string;
    feedbackForm: {
      title: string;
      description: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      typePlaceholder: string;
      types: { value: string; label: string }[];
      messagePlaceholder: string;
      submitButtonText: string;
      successMessage: string;
    };
  };
}

export interface HeroContent {
  badgeText: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaPrimary: {
    label: string;
    href: string;
  };
  ctaSecondary: {
    label: string;
    href: string;
  };
  availabilityStatus: string;
}

export interface StatItem {
  id: string;
  targetNumber: number;
  suffix: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category?: string;
  iconName: string;
  logo?: string;
  tags?: string[];
}

export interface AboutContent {
  sectionTag: string;
  title: string;
  visionMissionCard: {
    tag: string;
    headline: string;
    metrics: {
      value: string;
      label: string;
    }[];
  };
  paragraphs: string[];
  coreValues: string[];
}

export interface JobOpening {
  id: string;
  title: string;
  type: string;
  workplace: string;
  description: string;
  location: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface OfficeAddress {
  type: string;
  title: string;
  address: string;
}

export interface ContactContent {
  sectionTag: string;
  title: string;
  subtitle: string;
  infoPanel: {
    title: string;
    description: string;
    phones: string[];
    emails: string[];
    offices: OfficeAddress[];
    workingHoursLabel: string;
    workingHoursValue: string;
  };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    serviceOptions: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitButtonText: string;
  };
}

export interface PartnerBrand {
  name: string;
  logo: string;
  category: string;
  description: string;
  descriptionEn?: string;
}

export interface PartnersContent {
  metaTitle: string;
  metaDescription: string;
  hero: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    badgeText: string;
    titleHighlight: string;
    titleMain: string;
    subtitle: string;
    stats: {
      value: string;
      label: string;
    }[];
  };
  partnersGridTitle: {
    main: string;
    highlight: string;
    subtitle: string;
  };
  partnersList: PartnerBrand[];
  ctaSection: {
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    ctaContactLabel: string;
    ctaHomeLabel: string;
  };
}

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs?: string[];
  listItems?: string[];
  subsections?: {
    heading: string;
    content: string[];
  }[];
}

export interface LegalDocument {
  metaTitle: string;
  metaDescription: string;
  hero: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    badgeText: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    lastUpdated: string;
    statusText: string;
  };
  tocTitle: string;
  sections: PolicySection[];
}
