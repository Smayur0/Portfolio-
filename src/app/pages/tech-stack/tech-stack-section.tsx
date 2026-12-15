import Image from "next/image";
import { techStack } from "@/features/data/tech-stack";
import SectionHeader from "@/registry/section-header";

const TechStackSection = () => {
  return (
    <section id="tech-stack" className="border-border border-t py-14 md:py-20">
      <SectionHeader label="Skills" title="Tools I work with" />

      <dl className="border-border bg-card divide-border divide-y rounded-2xl border">
        {techStack.map((group) => (
          <div
            key={group.title}
            className="grid gap-3 p-5 sm:p-6 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <dt className="text-muted-foreground text-sm font-semibold md:pt-1.5">
              {group.title}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="border-border bg-background hover:border-primary/40 inline-flex min-h-9 items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-2 text-sm font-medium transition-colors"
                  >
                    {item.icon ? (
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white p-1 ring-1 ring-black/5">
                        <Image
                          src={item.icon}
                          alt=""
                          width={16}
                          height={16}
                          className="size-4 object-contain"
                        />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="bg-primary/60 ml-1.5 size-1.5 shrink-0 rounded-full"
                      />
                    )}
                    <span className="text-foreground">{item.name}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default TechStackSection;
