import { Github, Linkedin, Twitter } from "lucide-react";
import { user } from "@/features/data/user";

const Footer = () => {
  return (
    <footer className="border-border mt-10 border-t py-8">
      <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
        {/* Social links */}
        <div className="flex items-center gap-4">
          <a
            href={user.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground hover:bg-muted flex size-10 items-center justify-center rounded-lg transition-colors"
            aria-label="GitHub"
          >
            <Github className="size-4" />
          </a>
          <a
            href={user.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground hover:bg-muted flex size-10 items-center justify-center rounded-lg transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href={user.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground hover:bg-muted flex size-10 items-center justify-center rounded-lg transition-colors"
            aria-label="X / Twitter"
          >
            <Twitter className="size-4" />
          </a>
        </div>

        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="text-muted-foreground text-sm">
            Designed & built by{" "}
            <span className="text-foreground font-semibold">Mayur Shelke</span>
          </p>
          <p className="text-muted-foreground/60 text-xs">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
