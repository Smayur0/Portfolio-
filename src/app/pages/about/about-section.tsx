import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GithubChart from "./compo/github-chart";
import SectionHeader from "../../../registry/section-header";
import { user } from "@/features/data/user";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="border-border border-t py-14 md:py-20"
    >
      <SectionHeader label="About" title="A bit more about me" />

      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-start md:gap-10">
        {/* Photo */}
        <div className="shrink-0">
          <div className="bg-muted relative h-40 w-40 overflow-hidden rounded-2xl sm:h-44 sm:w-44 md:h-52 md:w-52">
            <Image
              src={user.avatar}
              alt={`Portrait of ${user.userName}`}
              fill
              sizes="(min-width: 768px) 208px, 176px"
              className="object-cover object-[center_15%]"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="flex min-w-0 flex-col gap-4">
          <div>
            <h2 className="text-foreground mb-2 text-xl font-bold sm:text-2xl">
              {user.userName}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed sm:text-base sm:leading-7">
              {user.about}
            </p>
          </div>
          <Link
            href="/about"
            className="text-primary inline-flex min-h-10 w-fit items-center gap-1 text-sm font-medium hover:underline"
          >
            More about {user.userName} <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      <GithubChart />
    </section>
  );
};

export default AboutSection;
