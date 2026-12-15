"use client";
import { ArrowRight, Download, MapPin } from "lucide-react";
import Image from "next/image";
import { motion } from "motion/react";
import { user } from "@/features/data/user";
import { experiences } from "@/features/data/experience-data";
import { projects } from "@/features/data/project-data";
import { toDownloadUrl } from "@/features/utills/utils";
import { FlipSentences } from "@/registry/flip-sentenses/flip-sentences";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const currentJob = experiences.find((e) => e.current) ?? experiences[0];

const stats = [
  { value: "3+", label: "years professional" },
  { value: String(experiences.length), label: "companies & teams" },
  { value: String(projects.length), label: "featured projects" },
];

const Hero = () => {
  return (
    <section id="home" className="pt-12 pb-14 sm:pt-16 md:pt-24 md:pb-20">
      <div className="flex flex-col gap-8 md:flex-row-reverse md:items-center md:justify-between md:gap-12">
        {/* Portrait — above the text on phones, right column on desktop */}
        <motion.div
          className="shrink-0"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="border-border bg-muted relative size-36 overflow-hidden rounded-3xl border shadow-xl shadow-black/10 sm:size-44 md:size-64 lg:size-80 dark:shadow-black/40">
            <Image
              src={user.avatar}
              alt={`Portrait of ${user.userName}`}
              fill
              priority
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 256px, 176px"
              className="object-cover object-[center_15%]"
            />
          </div>
        </motion.div>

        <div className="min-w-0 flex-1">
          <motion.div
            className="mb-7 flex flex-wrap items-center gap-3"
            {...fadeUp}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col gap-1">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-green-600/25 bg-green-500/10 px-3 py-0.5 text-xs font-medium text-green-700 sm:text-sm dark:text-green-400">
                <span className="size-2 animate-pulse rounded-full bg-green-500" />
                Open to opportunities
              </span>
              <span className="text-muted-foreground flex items-center gap-1 text-xs sm:text-sm">
                <MapPin className="size-3.5" />
                {user.address}
              </span>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
            <h1 className="font-display text-foreground max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
              {user.userName}
            </h1>
            <div className="text-primary mt-3 text-lg font-semibold sm:text-xl md:text-2xl">
              <FlipSentences interval={3}>
                {user.flipSentences.map((sentence, i) => (
                  <span key={i}>{sentence}</span>
                ))}
              </FlipSentences>
            </div>
          </motion.div>

          <motion.p
            className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Full Stack Developer with 3+ years shipping production apps — from
            pixel-perfect interfaces to REST APIs on AWS and Vercel. Currently{" "}
            {currentJob.title} at{" "}
            <span className="text-foreground font-medium">
              {currentJob.company}
            </span>
            .
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a
              href="#projects"
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 font-semibold shadow-sm transition-colors"
            >
              View my work
              <ArrowRight className="size-4" />
            </a>
            {user.resumeUrl && (
              <a
                href={toDownloadUrl(user.resumeUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border text-foreground hover:bg-muted inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-6 font-medium transition-colors"
              >
                <Download className="size-4" />
                Download résumé
              </a>
            )}
          </motion.div>
        </div>
      </div>

      <motion.dl
        className="bg-border border-border mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border md:mt-16"
        {...fadeUp}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="bg-background p-4 sm:p-6">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-display text-foreground text-3xl font-semibold sm:text-4xl">
              {stat.value}
            </dd>
            <dd className="text-muted-foreground mt-1 text-xs sm:text-sm">
              {stat.label}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
};

export default Hero;
