import { MapPin } from "lucide-react";
import React from "react";
import Image from "next/image";
import { Experience } from "@/features/types/experience";
import TechIcon from "@/features/utills/tech-icon";
import { getTechIcon } from "@/features/utills/utils";

const ExperienceItem: React.FC<Experience> = ({
  title,
  company,
  companyImage,
  location,
  startDate,
  endDate,
  current = false,
  description,
  technologies,
}) => {
  const dates = `${startDate} – ${endDate ?? (current ? "Present" : "")}`;

  return (
    <article className="grid gap-4 py-8 first:pt-0 last:pb-0 md:grid-cols-[200px_1fr] md:gap-10">
      {/* Left rail: dates + location (stacks above content on phones) */}
      <div className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1 text-sm md:flex-col md:items-start md:pt-1">
        <span className="font-medium">
          {dates}
          {current && (
            <span className="bg-primary/10 text-primary ml-2 rounded-full px-2 py-0.5 text-xs">
              Now
            </span>
          )}
        </span>
        {location && (
          <span className="flex items-center gap-1">
            <MapPin className="size-3.5" />
            {location}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <div className="mb-3 flex items-center gap-3">
          {companyImage && (
            <div className="border-border flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white">
              <Image
                src={companyImage}
                alt=""
                width={44}
                height={44}
                className="h-full w-full object-contain p-1.5"
              />
            </div>
          )}
          <h3 className="text-foreground text-lg leading-snug font-semibold">
            {title} <span className="text-primary">· {company}</span>
          </h3>
        </div>

        {description && description.length > 0 && (
          <ul className="text-muted-foreground mb-4 space-y-2 text-sm leading-relaxed sm:text-base">
            {description.map((item, index) => (
              <li key={index} className="flex gap-2.5">
                <span className="bg-primary/60 mt-2.5 size-1.5 shrink-0 rounded-full" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {technologies && technologies.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {technologies.map((tech, index) => (
              <TechIcon
                key={index}
                img={getTechIcon(tech.toLowerCase())}
                tech={tech}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ExperienceItem;
