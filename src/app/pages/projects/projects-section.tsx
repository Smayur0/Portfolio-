import { projects } from "@/features/data/project-data";
import ProjectCard from "./compo/project-card";
import SectionHeader from "@/registry/section-header";

const ProjectsSection = () => {
  return (
    <section id="projects" className="border-border border-t py-14 md:py-20">
      <SectionHeader label="Selected projects" title="Things I’ve built" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
