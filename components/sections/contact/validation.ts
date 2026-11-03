export const projectTypes = [
  "Web application",
  "Mobile app",
  "Full-stack product",
  "Backend / API",
  "MVP for a startup",
  "Something else",
] as const;

export const budgetRanges = ["< $2k", "$2k – $5k", "$5k – $10k", "$10k – $25k", "$25k+", "Not sure yet"] as const;

export type ContactForm = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  description: string;
};

export type ContactErrors = Partial<Record<keyof ContactForm, string>>;

export const emptyForm: ContactForm = { name: "", email: "", projectType: "", budget: "", description: "" };

export const DESCRIPTION_MIN = 20;
export const DESCRIPTION_MAX = 1200;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: keyof ContactForm, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case "name":
      if (!v) return "Please tell me your name.";
      if (v.length < 2) return "That name looks a little short.";
      if (v.length > 80) return "Please keep your name under 80 characters.";
      return;
    case "email":
      if (!v) return "An email address is needed so I can reply.";
      if (!EMAIL_RE.test(v)) return "That email address doesn't look right.";
      return;
    case "projectType":
      if (!v) return "Pick the option closest to your project.";
      return;
    case "budget":
      if (!v) return "Choose a budget range — “Not sure yet” is fine.";
      return;
    case "description":
      if (!v) return "A few lines about the project help a lot.";
      if (v.length < DESCRIPTION_MIN) return `Please add a bit more detail (at least ${DESCRIPTION_MIN} characters).`;
      if (v.length > DESCRIPTION_MAX) return `Please keep it under ${DESCRIPTION_MAX} characters.`;
      return;
  }
}

export function validateAll(form: ContactForm): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(form) as (keyof ContactForm)[]).forEach((k) => {
    const e = validateField(k, form[k]);
    if (e) errors[k] = e;
  });
  return errors;
}

export function composeMessage(form: ContactForm): { subject: string; body: string } {
  const subject = `Project enquiry — ${form.projectType} (${form.name.trim()})`;
  const body = [
    `Hi, I'm ${form.name.trim()}.`,
    "",
    `Project type: ${form.projectType}`,
    `Budget: ${form.budget}`,
    `Reply to: ${form.email.trim()}`,
    "",
    form.description.trim(),
  ].join("\n");
  return { subject, body };
}
