import React from "react";
import {
  contactInfo,
  educationList,
  experiences,
  personalInfo,
  projects,
  services,
  skillCategories,
} from "@/data/portfolio";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://shehzalijaz.dev";

/**
 * Emits comprehensive Schema.org JSON-LD (`Person`, `ProfilePage`, `WebSite`, `ItemList`)
 * using verified portfolio data for rich search engine indexing and knowledge graph linking.
 */
export const StructuredData: React.FC = () => {
  const allSkillNames = skillCategories.flatMap((cat) => cat.skills.map((s) => s.name));
  const socialLinks = contactInfo.socials
    .map((s) => s.url)
    .filter((url) => url.startsWith("http"));

  const structuredGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Shehzal Ijaz — Senior Full Stack Web Developer & AI-Native Engineer",
        description: personalInfo.tagline,
        inLanguage: "en-US",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${personalInfo.name} Portfolio`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        about: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: personalInfo.name,
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/shehzal-ijaz.jpg`,
          width: 1024,
          height: 1024,
          caption: `${personalInfo.name} - ${personalInfo.title}`,
        },
        jobTitle: personalInfo.title,
        description: personalInfo.bio.join(" "),
        email: `mailto:${personalInfo.email}`,
        telephone: personalInfo.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Karachi",
          addressRegion: "Sindh",
          addressCountry: "PK",
        },
        worksFor: experiences.map((exp) => ({
          "@type": "Organization",
          name: exp.company,
        })),
        alumniOf: educationList.map((edu) => ({
          "@type": "EducationalOrganization",
          name: edu.institution,
        })),
        knowsAbout: allSkillNames,
        knowsLanguage: personalInfo.languages,
        sameAs: socialLinks,
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Selected Full Stack & E-Commerce Projects by Shehzal Ijaz",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            url: project.liveUrl || `${SITE_URL}/#projects`,
            image: `${SITE_URL}${project.image}`,
            creator: { "@id": `${SITE_URL}/#person` },
            keywords: project.technologies.join(", "),
            dateCreated: project.year,
          },
        })),
      },
      {
        "@type": "OfferCatalog",
        "@id": `${SITE_URL}/#services`,
        name: "Engineering Services & Technical Capabilities",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.fullDescription || service.shortDescription,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredGraph) }}
    />
  );
};

export default StructuredData;
