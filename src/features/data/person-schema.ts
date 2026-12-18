import { experiences } from "./experience-data";
import { SITE_INFO } from "./site";
import { user } from "./user";

export const currentJob = experiences.find((e) => e.current);

export const personId = `${SITE_INFO.url}/#person`;

/** schema.org Person, shared by every page that describes the site owner. */
export const personSchema = {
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
  worksFor: currentJob && {
    "@type": "Organization",
    name: currentJob.company,
  },
  alumniOf: user.education.length
    ? user.education.map((e) => ({
        "@type": "EducationalOrganization",
        name: e.institution,
      }))
    : undefined,
  knowsAbout: user.techStack,
  sameAs: Object.values(user.socials),
};
