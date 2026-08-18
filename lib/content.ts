/**
 * Central Content Repository for NSR Global Information Technology
 * Re-exports all strongly-typed content modules from `@/content`
 */

export * from "@/content/types";
export * from "@/content/site";
export * from "@/content/home";
export * from "@/content/services";
export * from "@/content/projects";
export * from "@/content/about";
export * from "@/content/jobs";
export * from "@/content/contact";
export * from "@/content/partners";
export * from "@/content/privacy";
export * from "@/content/terms";
export * from "@/content/media";

import { siteConfig } from "@/content/site";
import { heroContent, statsContent } from "@/content/home";
import { servicesSectionHeader, servicesContent } from "@/content/services";
import { projectsSectionHeader, projectsContent } from "@/content/projects";
import { aboutContent } from "@/content/about";
import { jobsContent } from "@/content/jobs";
import { contactContent } from "@/content/contact";
import { partnersContent } from "@/content/partners";
import { privacyContent } from "@/content/privacy";
import { termsContent } from "@/content/terms";
import { mediaAssets, externalLinks } from "@/content/media";

/**
 * Consolidated master content object for unified site data access
 */
export const websiteContent = {
  site: siteConfig,
  hero: heroContent,
  stats: statsContent,
  servicesHeader: servicesSectionHeader,
  services: servicesContent,
  projectsHeader: projectsSectionHeader,
  projects: projectsContent,
  about: aboutContent,
  jobs: jobsContent,
  contact: contactContent,
  partners: partnersContent,
  privacy: privacyContent,
  terms: termsContent,
  media: mediaAssets,
  links: externalLinks,
} as const;

export default websiteContent;
