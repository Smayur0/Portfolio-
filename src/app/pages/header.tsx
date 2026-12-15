"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ModeToggle from "../providers/theme-toggle";
import { OPTIONS, options } from "@/features/data/header-options";
import { useActiveSection } from "@/features/utills/use-active-section";
import { cn } from "@/features/utills/utils";

const Header = () => {
  const pathname = usePathname();
  const active = useActiveSection(options.map((o) => o.value));
  const isHome = pathname === "/";

  return (
    <header className="border-border bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 md:py-4">
        <Link
          href="/#home"
          className="font-display text-foreground text-xl font-bold tracking-tight transition-opacity hover:opacity-75"
        >
          mayur<span className="text-primary">.</span>
        </Link>

        {/* Desktop nav — on phones the bottom tab bar takes over */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {options
            .filter((o) => o.value !== "home")
            .map((option: OPTIONS) => (
              <Link
                key={option.value}
                href={`/#${option.value}`}
                aria-current={isHome && active === option.value ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isHome && active === option.value
                    ? "text-foreground bg-muted"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted",
                )}
              >
                {option.label}
              </Link>
            ))}
          <Link
            href="/#contact"
            className="bg-foreground text-background ml-2 rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-85"
          >
            Contact
          </Link>
        </nav>

        <div className="md:ml-1">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
