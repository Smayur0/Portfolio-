import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { experiences } from "@/features/data/experience-data";
import {
  currentJob,
  personId,
  personSchema,
} from "@/features/data/person-schema";
import { SITE_INFO } from "@/features/data/site";
import { user } from "@/features/data/user";
import JsonLd from "@/registry/json-ld";
import SectionHeader from "@/registry/section-header";

const title = `About ${user.userName}`;
const jobSummary = currentJob
  ? `${currentJob.title} at ${currentJob.company}`
  : SITE_INFO.role;
const description = `${user.userName} is a ${jobSummary}, based in ${user.address}. Read about his background, work experience and skills.`;

export const metadata: Metadata = {
  title: { absolute: `${title} — ${SITE_INFO.role}, ${user.address}` },
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.gitUser,
    url: "/about",
    siteName: SITE_INFO.name,
    title,
    description,
    locale: SITE_INFO.locale,
    images: [{ url: user.avatar, alt: `Portrait of ${user.userName}` }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    creator: SITE_INFO.twitterHandle,
    images: [user.avatar],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    {
      "@type": "ProfilePage",
      "@id": `${SITE_INFO.url}/about#profilepage`,
      url: `${SITE_INFO.url}/about`,
      name: title,
      description,
      isPartOf: { "@id": `${SITE_INFO.url}/#website` },
      mainEntity: { "@id": personId },
    },
  ],
};

const linkClass = "text-primary hover:underline";

const facts: { label: string; value: React.ReactNode }[] = [
  { label: "Full name", value: user.userName },
  { label: "Job", value: jobSummary },
  { label: "City", value: user.address },
  {
    label: "Email",
    value: (
      <a href={`mailto:${user.email}`} className={`${linkClass} break-all`}>
        {user.email}
      </a>
    ),
  },
  {
    label: "Profiles",
    value: (
      <span className="flex flex-wrap gap-x-4 gap-y-1">
        {[
          { label: "GitHub", href: user.socials.github },
          { label: "LinkedIn", href: user.socials.linkedin },
          { label: "X", href: user.socials.twitter },
        ].map((profile) => (
          <a
            key={profile.label}
            href={profile.href}
            target="_blank"
            rel="me noopener noreferrer"
            className={linkClass}
          >
            {profile.label}
          </a>
        ))}
      </span>
    ),
  },
];

type TimelineRow = { dates?: string; title: string; detail: string };

const Timeline = ({ rows }: { rows: TimelineRow[] }) => (
  <ul className="divide-border divide-y">
    {rows.map((row) => (
      <li
        key={`${row.title}-${row.detail}`}
        className="grid gap-1 py-5 first:pt-0 last:pb-0 md:grid-cols-[200px_1fr] md:gap-10"
      >
        <span className="text-muted-foreground text-sm font-medium md:pt-0.5">
          {row.dates}
        </span>
        <div>
          <h3 className="text-foreground font-semibold">{row.title}</h3>
          <p className="text-muted-foreground text-sm">{row.detail}</p>
        </div>
      </li>
    ))}
  </ul>
);

const AboutPage = () => {
  return (
    <>
      <JsonLd data={structuredData} />

      <section className="py-8 sm:py-12 md:pb-20">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1.5 text-sm transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <div className="flex flex-col gap-8 md:flex-row md:gap-12">
          <div className="border-border bg-muted relative size-44 shrink-0 overflow-hidden rounded-3xl border md:size-64">
            <Image
              src={user.avatar}
              alt={`Portrait of ${user.userName}`}
              fill
              priority
              sizes="(min-width: 768px) 256px, 176px"
              className="object-cover object-[center_15%]"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="font-display text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {user.userName}
            </h1>
            <p className="text-primary mt-2 text-lg font-semibold">
              {SITE_INFO.role}
            </p>
            <p className="text-muted-foreground mt-5 leading-relaxed">
              {user.about}
            </p>

            <dl className="border-border divide-border mt-8 divide-y border-y">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[6rem_1fr] gap-4 py-3 text-sm sm:text-base"
                >
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="text-foreground min-w-0 font-medium">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-border border-t py-14 md:py-20">
        <SectionHeader label="Experience" />
        <Timeline
          rows={experiences.map((e) => ({
            dates: `${e.startDate} – ${e.current ? "Present" : (e.endDate ?? "")}`,
            title: e.title,
            detail: [e.company, e.location].filter(Boolean).join(" · "),
          }))}
        />
      </section>

      {user.education.length > 0 && (
        <section className="border-border border-t py-14 md:py-20">
          <SectionHeader label="Education" />
          <Timeline
            rows={user.education.map((e) => ({
              dates: e.years,
              title: e.degree,
              detail: [e.institution, e.location].filter(Boolean).join(" · "),
            }))}
          />
        </section>
      )}
    </>
  );
};

export default AboutPage;
