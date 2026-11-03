"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CircleAlert, Copy, Check, Info, Loader2, Mail, MapPin, Phone, RotateCcw, Send, type LucideIcon } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { personal } from "@/data/personal";
import { ContactVisual } from "@/components/three/Scenes";
import { activeSocials } from "@/data/socials";
import { BrandIcon, WhatsAppIcon } from "@/components/ui/BrandIcon";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalBar } from "@/components/ui/TerminalBar";
import {
  budgetRanges,
  composeMessage,
  DESCRIPTION_MAX,
  emptyForm,
  projectTypes,
  validateAll,
  validateField,
  type ContactErrors,
  type ContactForm,
} from "./validation";

const hasEmail = personal.email.trim() !== "";
const hasWhatsApp = personal.whatsapp.trim() !== "";
const hasPhone = personal.phone.trim() !== "";

/**
 * Formspree form ID (the part after /f/ in your form endpoint).
 * Set NEXT_PUBLIC_FORMSPREE_ID in .env.local and in your hosting provider.
 * When it's empty the form falls back to the preview + email/copy flow.
 */
const FORMSPREE_ID = (process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "").trim();
const formspreeEnabled = FORMSPREE_ID !== "";

type SendStatus = "idle" | "sending" | "sent" | "error";

async function sendToFormspree(form: ContactForm, gotcha: string): Promise<void> {
  const { subject } = composeMessage(form);
  const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      name: form.name.trim(),
      email: form.email.trim(),
      projectType: form.projectType,
      budget: form.budget,
      message: form.description.trim(),
      _subject: subject,
      _gotcha: gotcha,
    }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { errors?: { message: string }[] } | null;
    throw new Error(data?.errors?.map((e) => e.message).join(", ") || `Request failed (${res.status})`);
  }
}

/** Shown after Formspree accepts the message. */
function SentPanel({ name, email, onReset }: { name: string; email: string; onReset: () => void }) {
  return (
    <motion.div
      key="sent"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.6 }}
      role="status"
      aria-live="polite"
      className="flex flex-col items-start gap-6 py-6"
    >
      <motion.span
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
        className="grid size-14 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent shadow-[0_0_24px_-8px_rgb(0_255_136/0.7)]"
      >
        <Check className="size-7" />
      </motion.span>
      <div>
        <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
          Message sent — thanks, {name.trim().split(" ")[0]}!
        </h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          I&apos;ve received your enquiry and will reply to <span className="font-mono text-sm text-fg">{email.trim()}</span> soon.
        </p>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 rounded-md border border-line-strong px-5 py-3 text-sm transition-colors hover:border-accent/50 hover:text-accent"
      >
        <RotateCcw className="size-4" /> Send another message
      </button>
    </motion.div>
  );
}
const telHref = `tel:${personal.phone.replace(/[^\d+]/g, "")}`;

/** Contact card: the value is a link (mailto / tel) with a one-click copy button. */
function CopyCard({ icon: Icon, href, value, label }: { icon: LucideIcon; href: string; value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="glow-hover flex items-center gap-2 rounded-lg border border-line bg-surface/60 p-2 pl-4">
      <Icon className="size-5 shrink-0 text-accent" />
      <a href={href} className="min-w-0 flex-1 truncate py-2 font-mono text-sm text-fg/90 hover:text-accent">
        {value}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent"
      >
        {copied ? <Check className="size-3.5 text-mint" /> : <Copy className="size-3.5" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-fg/90">
          {label}
        </label>
        {hint}
      </div>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 pt-2 text-sm text-[#ff7a8a]"
          >
            <CircleAlert className="size-3.5 shrink-0" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ChoiceGroup({
  name,
  legend,
  options,
  value,
  error,
  onChange,
}: {
  name: keyof ContactForm;
  legend: string;
  options: readonly string[];
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined} aria-invalid={!!error}>
      <legend className="mb-3 text-sm font-medium text-fg/90">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const checked = value === opt;
          return (
            <label
              key={opt}
              className={`cursor-pointer rounded-md border px-4 py-2 text-sm transition-all duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-soft ${
                checked
                  ? "border-accent bg-accent/10 text-accent shadow-[0_0_16px_-6px_rgb(0_255_136/0.6)]"
                  : "border-line text-muted hover:border-accent/40 hover:text-fg"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt}
                checked={checked}
                onChange={() => onChange(opt)}
                className="sr-only"
              />
              {opt}
            </label>
          );
        })}
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 pt-2 text-sm text-[#ff7a8a]"
          >
            <CircleAlert className="size-3.5 shrink-0" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </fieldset>
  );
}

const inputCls =
  "w-full rounded-lg border bg-ink/60 px-4 py-3.5 text-fg placeholder:text-dim outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:bg-ink focus-visible:outline-none";

function PreviewPanel({ form, onEdit, failed = false }: { form: ContactForm; onEdit: () => void; failed?: boolean }) {
  const [copied, setCopied] = useState(false);
  const { subject, body } = composeMessage(form);
  const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = `https://wa.me/${personal.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      key="preview"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.6 }}
      role="status"
      aria-live="polite"
      className="flex flex-col gap-6"
    >
      <div className="flex items-start gap-4">
        <motion.span
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
          className="grid size-12 shrink-0 place-items-center rounded-lg bg-mint/15 text-mint"
        >
          <Check className="size-6" />
        </motion.span>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">
            Thanks, {form.name.trim().split(" ")[0]} — your message is ready.
          </h3>
          <p className="mt-2 leading-relaxed text-muted">Everything checks out. Here&apos;s a preview of what you wrote.</p>
        </div>
      </div>

      {failed ? (
        <div className="flex gap-3 rounded-lg border border-[#ff7a8a]/30 bg-[#ff7a8a]/[0.07] p-4 text-sm leading-relaxed text-fg/85">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-[#ff7a8a]" />
          <p>
            <strong className="font-semibold text-fg">Your message couldn&apos;t be sent.</strong> Please check your
            connection and try again, or use one of the options below — your message is ready to go.
          </p>
        </div>
      ) : (
      <div className="flex gap-3 rounded-lg border border-iris/30 bg-iris/[0.07] p-4 text-sm leading-relaxed text-fg/85">
        <Info className="mt-0.5 size-4 shrink-0 text-iris" />
        <p>
          <strong className="font-semibold text-fg">Nothing has been sent yet.</strong> Online form submission
          isn&apos;t connected on this site at the moment
          {hasEmail || hasWhatsApp
            ? " — please use one of the direct options below to deliver your message. It will open pre-filled."
            : ". Copy your message below so you have it ready to send directly."}
        </p>
      </div>
      )}

      <div className="rounded-lg border border-line bg-ink/60 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Subject</p>
        <p className="mt-1.5 text-fg/90">{subject}</p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Message</p>
        <pre className="mt-1.5 max-h-56 overflow-y-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-muted">
          {body}
        </pre>
      </div>

      <div className="flex flex-wrap gap-3">
        {hasEmail && (
          <a
            href={mailto}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-ink shadow-[0_0_20px_-8px_rgb(0_255_136/0.7)] transition-colors hover:bg-accent-soft"
          >
            <Mail className="size-4" /> Send via email
          </a>
        )}
        {hasWhatsApp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
          >
            <WhatsAppIcon /> Send via WhatsApp
          </a>
        )}
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-md border border-line-strong px-5 py-3 text-sm transition-colors hover:border-accent/50 hover:text-accent"
        >
          {copied ? <Check className="size-4 text-mint" /> : <Copy className="size-4" />}
          {copied ? "Copied" : "Copy message"}
        </button>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-2 rounded-md px-4 py-3 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4" /> Edit message
        </button>
      </div>
    </motion.div>
  );
}

export function Contact() {
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactForm, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<SendStatus>("idle");
  const [gotcha, setGotcha] = useState("");
  const [focused, setFocused] = useState(false);
  const ids = { name: useId(), email: useId(), description: useId() };

  const update = (field: keyof ContactForm, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    // Validate live once the visitor has interacted with the field (or for choice groups).
    if (touched[field] || field === "projectType" || field === "budget") {
      setErrors((e) => ({ ...e, [field]: validateField(field, value) }));
    }
  };

  const blur = (field: keyof ContactForm) => {
    setFocused(false);
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateField(field, form[field]) }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const all = validateAll(form);
    setErrors(all);
    setTouched({ name: true, email: true, projectType: true, budget: true, description: true });
    const first = Object.keys(all)[0] as keyof ContactForm | undefined;
    if (first) {
      const el = e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
      return;
    }
    if (!formspreeEnabled) {
      setSubmitted(true);
      return;
    }
    setStatus("sending");
    sendToFormspree(form, gotcha)
      .then(() => setStatus("sent"))
      .catch(() => setStatus("error"));
  };

  const reset = () => {
    setForm(emptyForm);
    setErrors({});
    setTouched({});
    setSubmitted(false);
    setStatus("idle");
  };

  const filledCount = Object.values(form).filter((v) => v.trim() !== "").length;
  const energy = submitted || status === "sent" ? 2 : focused || filledCount > 0 ? 1 : 0;
  const borderFor = (k: keyof ContactForm) =>
    errors[k] ? "border-[#ff7a8a]/70" : "border-line hover:border-line-strong focus:border-accent/70 focus:shadow-[0_0_0_3px_rgb(0_255_136/0.12)]";

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[140px]" />
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              index="06"
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something <Accent>great together.</Accent>
                </>
              }
              description="Have an idea, a project, or a business problem that needs a technical solution? I'm open to freelance opportunities, collaborations, and product development projects."
            />
            <div className="relative -mt-6 hidden aspect-square w-full max-w-[380px] lg:block">
              <ContactVisual energy={energy} />
            </div>
            <div className="mt-2 space-y-3 lg:mt-0">
              {hasEmail && <CopyCard icon={Mail} href={`mailto:${personal.email}`} value={personal.email} label="Email" />}
              {hasPhone && <CopyCard icon={Phone} href={telHref} value={personal.phone} label="Phone number" />}
              {hasWhatsApp && (
                <a
                  href={`https://wa.me/${personal.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-lg border border-line p-4 transition-colors hover:border-line-strong"
                >
                  <WhatsAppIcon className="size-5 text-[#25D366]" />
                  <span className="text-fg/90 group-hover:text-fg">Chat on WhatsApp</span>
                </a>
              )}
              {activeSocials.length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  {activeSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glow-hover group flex items-center gap-3 rounded-lg border border-line bg-surface/60 p-4"
                    >
                      <BrandIcon icon={s.icon} className="size-5 text-muted transition-colors group-hover:text-accent" />
                      <span className="text-sm text-fg/90 group-hover:text-fg">{s.label}</span>
                      <ArrowUpRight className="ml-auto size-4 text-dim transition-transform group-hover:rotate-45 group-hover:text-accent" />
                    </a>
                  ))}
                </div>
              )}
              <p className="flex items-center gap-2 pt-1 font-mono text-xs text-dim">
                <MapPin className="size-3.5" /> {personal.location} · Open to remote work worldwide
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-xl border border-line bg-surface/80 p-6 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8),0_0_50px_-30px_rgb(0_255_136/0.4)] backdrop-blur md:p-10">
              <TerminalBar path="~/contact" className="-mx-6 -mt-6 mb-6 md:-mx-10 md:-mt-10 md:mb-8" />
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <SentPanel name={form.name} email={form.email} onReset={reset} />
                ) : submitted || status === "error" ? (
                  <PreviewPanel
                    form={form}
                    failed={status === "error"}
                    onEdit={() => {
                      setSubmitted(false);
                      setStatus("idle");
                    }}
                  />
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-7"
                    aria-label="Project enquiry"
                    onFocus={() => setFocused(true)}
                  >
                    {/* Spam honeypot: hidden from people, bots tend to fill it in. */}
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={gotcha}
                      onChange={(e) => setGotcha(e.target.value)}
                      className="absolute -left-[9999px] size-px opacity-0"
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field id={ids.name} label="Your name" error={errors.name}>
                        <input
                          id={ids.name}
                          name="name"
                          autoComplete="name"
                          placeholder="Jane Doe"
                          value={form.name}
                          onChange={(e) => update("name", e.target.value)}
                          onBlur={() => blur("name")}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? `${ids.name}-error` : undefined}
                          className={`${inputCls} ${borderFor("name")}`}
                        />
                      </Field>
                      <Field id={ids.email} label="Email" error={errors.email}>
                        <input
                          id={ids.email}
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="jane@company.com"
                          value={form.email}
                          onChange={(e) => update("email", e.target.value)}
                          onBlur={() => blur("email")}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                          className={`${inputCls} ${borderFor("email")}`}
                        />
                      </Field>
                    </div>

                    <ChoiceGroup
                      name="projectType"
                      legend="Project type"
                      options={projectTypes}
                      value={form.projectType}
                      error={errors.projectType}
                      onChange={(v) => update("projectType", v)}
                    />

                    <ChoiceGroup
                      name="budget"
                      legend="Budget range"
                      options={budgetRanges}
                      value={form.budget}
                      error={errors.budget}
                      onChange={(v) => update("budget", v)}
                    />

                    <Field
                      id={ids.description}
                      label="Project description"
                      error={errors.description}
                      hint={
                        <span
                          className={`font-mono text-xs ${form.description.length > DESCRIPTION_MAX ? "text-accent-soft" : "text-dim"}`}
                        >
                          {form.description.length}/{DESCRIPTION_MAX}
                        </span>
                      }
                    >
                      <textarea
                        id={ids.description}
                        name="description"
                        rows={5}
                        placeholder="Goals, timeline, links to anything that inspires you…"
                        value={form.description}
                        onChange={(e) => update("description", e.target.value)}
                        onBlur={() => blur("description")}
                        aria-invalid={!!errors.description}
                        aria-describedby={errors.description ? `${ids.description}-error` : undefined}
                        className={`${inputCls} resize-y ${borderFor("description")}`}
                      />
                    </Field>

                    <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs leading-relaxed text-dim">
                        {formspreeEnabled
                          ? "Sent securely via Formspree. I’ll reply to the email you provide."
                          : "Checked in your browser only — nothing is sent anywhere."}
                      </p>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        aria-busy={status === "sending"}
                        className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 text-sm font-semibold text-ink shadow-[0_0_24px_-8px_rgb(0_255_136/0.7)] transition-transform hover:scale-[1.03] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100"
                      >
                        {status === "sending" ? (
                          <>
                            Sending… <Loader2 className="size-4 animate-spin" />
                          </>
                        ) : (
                          <>
                            {formspreeEnabled ? "Send message" : "Review message"}
                            <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
