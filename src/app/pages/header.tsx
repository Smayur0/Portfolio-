"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PenLine } from "lucide-react";
import ModeToggle from "../providers/theme-toggle";
import SiteSearch from "./site-search";
import { OPTIONS, options } from "@/features/data/header-options";
import type { SearchItem } from "@/features/data/search-items";
import { useActiveSection } from "@/features/utills/use-active-section";
import { cn } from "@/features/utills/utils";

const navOptions = options.filter((o) => o.value !== "home");

const Header = ({ searchItems }: { searchItems: SearchItem[] }) => {
  const pathname = usePathname();
  const active = useActiveSection(options.map((o) => o.value));
  const isHome = pathname === "/";

  const isActive = (option: OPTIONS) =>
    isHome
      ? active === option.value
      : pathname === option.href || pathname.startsWith(`${option.href}/`);

  return (
    <header className="border-border bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur-md md:border-transparent">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 md:py-4">
        <Link
          href="/#home"
          className="font-display text-foreground text-xl font-bold tracking-tight transition-opacity hover:opacity-75"
        >
          mayur<span className="text-primary">.</span>
        </Link>

        {/* Desktop nav — on phones the bottom tab bar takes over */}
        <nav
          aria-label="Primary"
          className="border-border bg-muted/40 hidden h-9 items-center rounded-full border md:flex"
        >
          {navOptions.map((option) => (
            <Link
              key={option.value}
              href={option.href}
              aria-current={isActive(option) ? "page" : undefined}
              className={cn(
                "inline-flex h-full items-center rounded-full px-3 text-sm font-medium transition-colors lg:px-4",
                isActive(option)
                  ? "bg-muted text-foreground"
                  : "text-foreground/85 hover:bg-muted hover:text-foreground",
              )}
            >
              {option.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SiteSearch items={searchItems} />
          <ModeToggle className="md:hover:bg-muted md:rounded-full md:border-transparent md:dark:border-transparent" />
          <Link
            href="/#contact"
            className="bg-foreground text-background hidden h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-opacity hover:opacity-85 md:inline-flex"
          >
            <PenLine className="size-4" />
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
