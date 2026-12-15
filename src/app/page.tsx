import React from "react";
import Hero from "./pages/hero-section";
import ProjectsSection from "./pages/projects/projects-section";
import ExperienceSection from "./pages/experience/experience-section";
import BlogsSection from "./pages/blogs/blogs-section";
import AboutSection from "./pages/about/about-section";
import TechStackSection from "./pages/tech-stack/tech-stack-section";
import ContactSection from "./pages/contact/contact-section";
import JsonLd from "@/registry/json-ld";
import { SITE_INFO } from "@/features/data/site";
import { user } from "@/features/data/user";

const personId = `${SITE_INFO.url}/#person`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: user.userName,
      givenName: user.firstName,
      familyName: user.lastName,
      alternateName: user.gitUser,
      url: SITE_INFO.url,
      image: `${SITE_INFO.url}${user.avatar}`,
      jobTitle: SITE_INFO.role,
      description: SITE_INFO.description,
      email: `mailto:${user.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      worksFor: user.jobs[0] && {
        "@type": "Organization",
        name: user.jobs[0].company,
      },
      knowsAbout: user.techStack,
      sameAs: Object.values(user.socials),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_INFO.url}/#website`,
      url: SITE_INFO.url,
      name: SITE_INFO.name,
      description: SITE_INFO.description,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_INFO.url}/#profilepage`,
      url: SITE_INFO.url,
      name: SITE_INFO.title,
      isPartOf: { "@id": `${SITE_INFO.url}/#website` },
      mainEntity: { "@id": personId },
    },
  ],
};

const page = () => {
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <ExperienceSection />
      <TechStackSection />
      <ProjectsSection />
      <BlogsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
};

export default page;
