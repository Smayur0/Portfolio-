"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Briefcase, FolderGit2, House, PenLine } from "lucide-react";
import { useActiveSection } from "@/features/utills/use-active-section";
import { cn } from "@/features/utills/utils";
import { user } from "@/features/data/user";

type Tab = {
  label: string;
  value: string;
  icon?: React.ReactNode;
  avatar?: string;
  /** Separate page this tab opens; also marks the tab active on its sub-pages. */
  href?: string;
};

const tabs: Tab[] = [
  { label: "Home", value: "home", icon: <House className="size-5" /> },
  {
    label: "Work",
    value: "experience",
    icon: <Briefcase className="size-5" />,
  },
  {
    label: "Projects",
    value: "projects",
    icon: <FolderGit2 className="size-5" />,
  },
  {
    label: "Blogs",
    value: "blogs",
    href: "/blog",
    icon: <PenLine className="size-5" />,
  },
  { label: "About", value: "about", avatar: user.avatar },
];

const MobileNav = () => {
  const pathname = usePathname();
  const active = useActiveSection(tabs.map((t) => t.value));
  const isHome = pathname === "/";

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <ul className="border-border bg-background/85 mx-auto flex max-w-md items-stretch justify-between gap-1 rounded-full border p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl dark:shadow-black/40">
        {tabs.map((tab) => {
          const isActive = tab.href
            ? pathname === tab.href ||
              pathname.startsWith(`${tab.href}/`) ||
              (isHome && active === tab.value)
            : isHome && active === tab.value;
          return (
            <li key={tab.value} className="flex-1">
              <Link
                href={tab.href ?? `/#${tab.value}`}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[11px] font-medium transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    className="bg-primary/12 absolute inset-0 rounded-full"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {tab.avatar ? (
                    <Image
                      src={tab.avatar}
                      alt=""
                      width={24}
                      height={24}
                      className={cn(
                        "size-6 rounded-full object-cover ring-2",
                        isActive ? "ring-primary" : "ring-transparent",
                      )}
                    />
                  ) : (
                    tab.icon
                  )}
                </span>
                <span className="relative">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MobileNav;
