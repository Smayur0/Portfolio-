"use client";
import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { ContactState, sendContactMessage } from "../contact-action";
import { cn } from "@/features/utills/utils";

const initialState: ContactState = { status: "idle" };

const fieldClass =
  "bg-background/5 border-background/20 text-background placeholder:text-background/40 focus-visible:border-background/60 focus-visible:ring-background/20 w-full rounded-xl border px-4 py-3 text-base outline-none transition-colors focus-visible:ring-4";

const ContactForm = () => {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="border-background/20 flex flex-col items-start gap-3 rounded-2xl border p-6 sm:p-8"
      >
        <CheckCircle2 className="size-8 text-green-400 dark:text-green-600" />
        <p className="text-lg font-semibold">Message sent</p>
        <p className="text-background/70">{state.message}</p>
      </div>
    );
  }

  const v = state.values;
  const err = state.errors ?? {};

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            required
            defaultValue={v?.name}
            aria-invalid={!!err.name}
            aria-describedby={err.name ? "cf-name-err" : undefined}
            placeholder="Your name"
            className={fieldClass}
          />
          {err.name && (
            <p id="cf-name-err" className="text-sm text-red-300 dark:text-red-600">
              {err.name}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            defaultValue={v?.email}
            aria-invalid={!!err.email}
            aria-describedby={err.email ? "cf-email-err" : undefined}
            placeholder="you@company.com"
            className={fieldClass}
          />
          {err.email && (
            <p id="cf-email-err" className="text-sm text-red-300 dark:text-red-600">
              {err.email}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          defaultValue={v?.message}
          aria-invalid={!!err.message}
          aria-describedby={err.message ? "cf-message-err" : undefined}
          placeholder="Tell me about the role or project…"
          className={cn(fieldClass, "resize-y")}
        />
        {err.message && (
          <p id="cf-message-err" className="text-sm text-red-300 dark:text-red-600">
            {err.message}
          </p>
        )}
      </div>

      {/* Honeypot — hidden from people, bots tend to fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-red-300 dark:text-red-600">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-background text-foreground inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 sm:self-start"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="size-4" /> Send message
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;
