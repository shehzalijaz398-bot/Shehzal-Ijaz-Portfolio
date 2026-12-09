/**
 * Core TypeScript definitions for Shehzal Ijaz Portfolio
 */

export interface NavItem {
  id: string;
  label: string;
  href: string;
  badge?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  username?: string;
  iconName: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string[];
  location: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  languages: string[];
  availability: "Available for Projects" | "In Contract" | "Consulting Only";
  resumeUrl?: string;
  socials: SocialLink[];
}

export interface SkillItem {
  name: string;
  category:
    | "Frontend Development"
    | "CMS & E-commerce"
    | "Programming & Backend"
    | "AI-Native Engineering"
    | "Development Tools";
  description?: string;
  isPrimary?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  techStack: string[];
  applications?: string[];
  accentColor?: string;
  conceptIcon?: string;
  connectedIds?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  featured: boolean;
  year: string;
  role: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  fullImage?: string;
  video?: string;
  videoStart?: number;
  features?: string[];
  isFullPageCapture?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  logo?: string;
  period: string;
  location?: string;
  type: "Full-Time" | "Contract" | "Remote" | "Freelance";
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  marks: string;
  duration: string;
  location?: string;
}

export interface InternshipOfferItem {
  id: string;
  company: string;
  companyTagline?: string;
  position: string;
  domain: string;
  duration: string;
  period?: string;
  issueDate: string;
  workMode?: string;
  referenceId?: string;
  referenceLabel?: string;
  location?: string;
  signatory?: string;
  summary: string;
  documentUrl: string;
  previewImageUrl: string;
  documentType: "pdf" | "image";
  downloadFilename: string;
  accentColor: string;
  brandEmblem: "logicveda" | "craftclash" | "codealpha";
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  storeName: string;
  projectType: string;
  projectLabel: string;
  websiteUrl: string;
  photoUrl: string;
  proposedRating: 1 | 2 | 3 | 4 | 5;
  ratingStatus: "pending" | "confirmed";
  /** Keep as "draft" until the client approves final feedback; switch to "approved" to publish in production. */
  status: "draft" | "approved";
  quote: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsappUrl: string;
  location: string;
  languages: string[];
  status: string;
  socials: SocialLink[];
}

export interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  alignment?: "left" | "center" | "right";
  className?: string;
}
