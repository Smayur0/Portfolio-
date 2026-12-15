"use server";
import { user } from "@/features/data/user";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; message: string };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const values = { name, email, message };

  // Honeypot: real people never fill this hidden field.
  if (String(formData.get("company") ?? "")) {
    return { status: "success", message: "Thanks! Your message is on its way." };
  }

  const errors: ContactState["errors"] = {};
  if (name.length < 2 || name.length > 80) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email) || email.length > 120)
    errors.email = "Please enter a valid email address.";
  if (message.length < 10 || message.length > 3000)
    errors.message = "Message should be between 10 and 3000 characters.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  // Formspree form ID, e.g. "xyzabcd" from https://formspree.io/f/xyzabcd
  const formId = process.env.FORMSPREE_FORM_ID?.trim();
  if (!formId || !/^[A-Za-z0-9]+$/.test(formId)) {
    return {
      status: "error",
      message: `The form isn’t set up yet — please email ${user.email} directly.`,
      values,
    };
  }

  try {
    const res = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email, // Formspree uses this as the reply-to address
        message,
        _subject: `Portfolio message from ${name}`,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`Formspree responded ${res.status} ${detail}`);
    }
  } catch (err) {
    console.error("Contact form send failed:", err);
    return {
      status: "error",
      message: `Something went wrong sending your message. Please email ${user.email} instead.`,
      values,
    };
  }

  return { status: "success", message: "Thanks! I’ll get back to you within a day." };
}
