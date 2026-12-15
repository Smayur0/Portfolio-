import { experiences } from "@/features/data/experience-data";
import ExperienceItem from "./compo/experience-item";
import SectionHeader from "@/registry/section-header";

const ExperienceSection = () => {
  return (
    <section id="experience" className="border-border border-t py-14 md:py-20">
      <SectionHeader label="Experience" title="Where I’ve worked" />
      <div className="divide-border divide-y">
        {experiences.map((experience, index) => (
          <ExperienceItem key={index} {...experience} />
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
