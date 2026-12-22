import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import React from "react";
import { Project } from "@/features/types/project";
import SkillsIcons from "@/registry/skills-icons";

const ProjectCard: React.FC<Project> = ({
  title,
  description,
  image,
  githubUrl,
  deployedUrl,
  technologies,
  isDeployed,
  inProgress,
}) => {
  const status = inProgress
    ? { label: "In progress", dot: "bg-amber-500 animate-pulse" }
    : isDeployed
      ? { label: "Live", dot: "bg-green-500" }
      : { label: "Finished", dot: "bg-blue-500" };

  return (
    <article className="border-border bg-card group hover:border-primary/40 flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-lg hover:shadow-black/5">
      <div className="bg-muted relative aspect-video w-full overflow-hidden">
        <Image
          src={image}
          alt={`${title} screenshot`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-foreground text-lg leading-snug font-semibold">
            {title}
          </h3>
          <span className="border-border text-muted-foreground inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs">
            <span className={`size-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        </div>

        <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
          {description}
        </p>

        {technologies.length > 0 && <SkillsIcons icons={technologies} />}

        <div className="mt-auto flex gap-5 pt-2 text-sm font-medium empty:hidden">
          {isDeployed && deployedUrl && (
            <a
              href={deployedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary inline-flex min-h-10 items-center gap-1 hover:underline"
            >
              Live site <ArrowUpRight className="size-4" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground inline-flex min-h-10 items-center gap-1 hover:underline"
            >
              Source <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
