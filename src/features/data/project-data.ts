import { Project } from "../types/project";

export const projects: Project[] = [
  {
    title: "_space",
    description:
      "A personal space to manage your everyday life in one place — track expenses, notes, upcoming events and daily habits, with AI-powered insights that summarise your spending and habit trends each week. Built with Next.js as an installable PWA, it works on any device and is designed for quick, distraction-free daily use.",
    image: "/projects/space-cover.png",
    deployedUrl: "https://personal-tracker-eight-virid.vercel.app/",
    technologies: [
      "Nextjs",
      "React",
      "TypeScript",
      "TailwindCSS",
      "MongoDB",
      "JavaScript",
    ],
    isDeployed: true,
  },
  {
    title: "Personal Assistant",
    description:
      "An AI-powered personal assistant that helps with everyday tasks — answering questions, setting reminders, and keeping notes and schedules organised through simple, natural conversation.",
    image: "/projects/PersonalAssistant.png",
    technologies: [],
    isDeployed: false,
    inProgress: true,
  },
  {
    title: "DevTinder",
    description:
      "A social networking platform designed specifically for developers to connect, collaborate, and share their coding journey. Features include profile matching, project showcases, and real-time messaging to help developers find their perfect coding partner or mentor.",
    image: "/projects/DevTinder.png",
    technologies: [
      "React",
      "Nodejs",
      "daisyui",
      "Stripe",
      "Socketio",
      "MongoDB",
      "JavaScript",
    ],
    isDeployed: false,
  },
  {
    title: "E-Commerce (Mobile App)",
    description:
      "A comprehensive e-commerce solution with advanced features including product catalog management, secure payment processing, order tracking, and customer reviews. Built with scalability and performance in mind to handle high traffic volumes.",
    image: "/projects/Ecom-1.png",
    technologies: ["React", "Nextjs", "TypeScript", "Nodejs", "MySQL", "AWS"],
    isDeployed: false,
  },
];
