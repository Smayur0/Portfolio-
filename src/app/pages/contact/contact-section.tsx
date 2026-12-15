import { Github, Linkedin, Mail } from "lucide-react";
import { user } from "@/features/data/user";
import ContactForm from "./compo/contact-form";

const linkClass =
  "border-background/25 hover:bg-background/10 inline-flex min-h-12 items-center gap-3 rounded-xl border px-4 transition-colors";

const ContactSection = () => {
  return (
    <section id="contact" className="pb-6 md:pb-10">
      <div className="bg-foreground text-background relative grid gap-10 rounded-3xl p-6 sm:p-10 md:p-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="flex flex-col">
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Let’s build something together.
          </h2>
          <p className="text-background/70 mt-4 max-w-md text-base sm:text-lg">
            I’m open to full-stack and frontend roles. Send a message here or
            reach me directly — I usually reply within a day.
          </p>
          <div className="mt-8 flex flex-col gap-3 lg:mt-auto lg:pt-8">
            <a href={`mailto:${user.email}`} className={linkClass}>
              <Mail className="size-4 shrink-0" />
              <span className="min-w-0 truncate">{user.email}</span>
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={user.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <Github className="size-4" /> GitHub
              </a>
              <a
                href={user.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <Linkedin className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
};

export default ContactSection;
