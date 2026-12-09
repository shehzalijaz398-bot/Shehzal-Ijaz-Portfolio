"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Mail, RotateCcw } from "lucide-react";
import { WhatsappIcon } from "@/components/common/Icons";
import { contactInfo } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { PurposeIconTrigger } from "@/components/ui/purpose-button";

const PROJECT_TYPES = [
  "Website Development",
  "E-commerce Development",
  "WordPress Development",
  "AI-Powered Solutions",
  "Custom Software",
  "Other",
] as const;

type ProjectType = (typeof PROJECT_TYPES)[number];

interface FormValues {
  name: string;
  email: string;
  projectType: ProjectType | "";
  budget: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  description?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/mgayoeew";
const FORMSPREE_FORM_NAME = "Shehzal Portfolio Contact Form";

export const ProjectInquiryForm: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    description: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.projectType) {
      next.projectType = "Please select a project type.";
    }
    if (data.description.trim().length < 15) {
      next.description = "Please describe your project scope (at least 15 characters).";
    }
    return next;
  };

  const handleChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (submitError) {
      setSubmitError(null);
    }
    if (field in errors && errors[field as keyof FormErrors]) {
      const nextErrors = validate(updated);
      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field as keyof FormErrors],
      }));
    }
  };

  const buildMailtoHref = (data: FormValues) => {
    const subject = `Project Inquiry: ${data.projectType || "Development"} — ${data.name.trim()}`;
    const bodyLines = [
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      `Project Type: ${data.projectType}`,
      ...(data.budget.trim() ? [`Estimated Budget (Optional): ${data.budget.trim()}`] : []),
      "",
      "Project Description:",
      data.description.trim(),
    ];
    return `mailto:${contactInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  const buildWhatsappHref = (data: FormValues) => {
    const text = [
      `Hello Shehzal, my name is ${data.name.trim()} (${data.email.trim()}).`,
      `Project Type: ${data.projectType}`,
      ...(data.budget.trim() ? [`Budget: ${data.budget.trim()}`] : []),
      `Details: ${data.description.trim()}`,
    ].join("\n");
    return `${contactInfo.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent trap if hidden honeypot field is filled by an automated bot
    if (honeypot.trim().length > 0) {
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const trimmedValues: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      projectType: values.projectType,
      budget: values.budget.trim(),
      description: values.description.trim(),
    };

    const subjectLine = `Project Inquiry: ${trimmedValues.projectType || "Development"} — ${trimmedValues.name}`;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedValues.name,
          email: trimmedValues.email,
          _replyto: trimmedValues.email,
          _subject: subjectLine,
          subject: subjectLine,
          projectType: trimmedValues.projectType,
          budget: trimmedValues.budget || "Not specified",
          message: trimmedValues.description,
          formName: FORMSPREE_FORM_NAME,
          _gotcha: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; errors?: Array<{ message?: string }> }
        | null;

      if (!response.ok) {
        const apiMessage =
          data?.errors?.map((item) => item.message).filter(Boolean).join(" ") ||
          data?.error ||
          "Unable to deliver your inquiry right now. Please try again or reach out directly via email or WhatsApp.";
        setSubmitError(apiMessage);
        return;
      }

      // Reset inputs only after Formspree confirms successful submission
      setSubmittedData(trimmedValues);
      setValues({
        name: "",
        email: "",
        projectType: "",
        budget: "",
        description: "",
      });
    } catch {
      setSubmitError(
        "Network error while sending your inquiry. Please check your connection and try again, or contact directly via email or WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({
      name: "",
      email: "",
      projectType: "",
      budget: "",
      description: "",
    });
    setHoneypot("");
    setErrors({});
    setSubmitError(null);
    setSubmittedData(null);
  };

  const previewSource = submittedData ?? values;
  const mailtoHref = buildMailtoHref(previewSource);
  const whatsappHref = buildWhatsappHref(previewSource);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6 sm:p-9 backdrop-blur-2xl shadow-[0_22px_65px_-20px_rgba(23,20,18,0.18)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.58)]">
      {/* Subtle top glow accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-80"
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            Project Inquiry
          </span>
          <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Start a Conversation
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
          Direct Formspree Delivery
        </span>
      </div>

      {submittedData ? (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center space-y-5 py-8 text-center"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/12 text-emerald-500">
            <CheckCircle2 size={30} />
          </div>

          <div className="space-y-2 max-w-md">
            <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Inquiry Sent Successfully
            </h4>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Thank you, <strong className="text-[var(--text-primary)]">{submittedData.name}</strong>. Your inquiry has been sent to Shehzal Ijaz via Formspree. You can also follow up directly via email or WhatsApp below.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              <Mail size={14} />
              <span>Open Email Draft</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-950 shadow-md transition-transform hover:-translate-y-0.5"
            >
              <WhatsappIcon size={15} />
              <span>Send on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <RotateCcw size={13} />
              <span>Send Another Inquiry</span>
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot anti-spam trap (Formspree _gotcha) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="inquiry-gotcha">Leave this field empty</label>
            <input
              id="inquiry-gotcha"
              name="_gotcha"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>
          {/* Name & Email Row with Floating Labels */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <div className="relative">
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder=" "
                  value={values.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.name}
                  className={`peer w-full rounded-2xl border bg-[var(--bg-input)] px-4 pb-3 pt-6 text-sm text-[var(--text-primary)] placeholder-transparent transition-all focus:outline-none focus:ring-2 ${
                    errors.name
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
                      : "border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:ring-[var(--accent-primary)]/20"
                  }`}
                />
                <label
                  htmlFor="inquiry-name"
                  className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[var(--accent-primary)]"
                >
                  Full Name *
                </label>
              </div>
              {errors.name && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle size={12} />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="relative">
                <input
                  id="inquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder=" "
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.email}
                  className={`peer w-full rounded-2xl border bg-[var(--bg-input)] px-4 pb-3 pt-6 text-sm text-[var(--text-primary)] placeholder-transparent transition-all focus:outline-none focus:ring-2 ${
                    errors.email
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
                      : "border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:ring-[var(--accent-primary)]/20"
                  }`}
                />
                <label
                  htmlFor="inquiry-email"
                  className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[var(--accent-primary)]"
                >
                  Email Address *
                </label>
              </div>
              {errors.email && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle size={12} />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          {/* Project Type & Optional Budget Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <div className="relative">
                <select
                  id="inquiry-project-type"
                  name="projectType"
                  value={values.projectType}
                  onChange={(e) => handleChange("projectType", e.target.value as ProjectType | "")}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.projectType}
                  className={`w-full appearance-none rounded-2xl border bg-[var(--bg-input)] px-4 pb-3 pt-6 text-sm text-[var(--text-primary)] transition-all focus:outline-none focus:ring-2 ${
                    errors.projectType
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
                      : "border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:ring-[var(--accent-primary)]/20"
                  }`}
                >
                  <option value="">Select project category...</option>
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <label
                  htmlFor="inquiry-project-type"
                  className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]"
                >
                  Project Type *
                </label>
              </div>
              {errors.projectType && (
                <p className="flex items-center gap-1.5 text-xs text-red-500">
                  <AlertCircle size={12} />
                  <span>{errors.projectType}</span>
                </p>
              )}
            </div>

            <div className="relative">
              <input
                id="inquiry-budget"
                name="budget"
                type="text"
                placeholder=" "
                value={values.budget}
                onChange={(e) => handleChange("budget", e.target.value)}
                disabled={isSubmitting}
                className="peer w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-4 pb-3 pt-6 text-sm text-[var(--text-primary)] placeholder-transparent transition-all focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/20"
              />
              <label
                htmlFor="inquiry-budget"
                className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[var(--accent-primary)]"
              >
                Project Budget (Optional)
              </label>
            </div>
          </div>

          {/* Project Description with Floating Label */}
          <div className="space-y-1.5">
            <div className="relative">
              <textarea
                id="inquiry-description"
                name="message"
                rows={4}
                placeholder=" "
                value={values.description}
                onChange={(e) => handleChange("description", e.target.value)}
                disabled={isSubmitting}
                aria-invalid={!!errors.description}
                className={`peer w-full resize-none rounded-2xl border bg-[var(--bg-input)] px-4 pb-3 pt-6 text-sm text-[var(--text-primary)] placeholder-transparent transition-all focus:outline-none focus:ring-2 ${
                  errors.description
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/25"
                    : "border-[var(--border-subtle)] focus:border-[var(--accent-primary)] focus:ring-[var(--accent-primary)]/20"
                }`}
              />
              <label
                htmlFor="inquiry-description"
                className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[var(--accent-primary)]"
              >
                Project Description *
              </label>
            </div>
            {errors.description && (
              <p className="flex items-center gap-1.5 text-xs text-red-500">
                <AlertCircle size={12} />
                <span>{errors.description}</span>
              </p>
            )}
          </div>

          {submitError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-500"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            {isSubmitting ? (
              <button
                type="submit"
                disabled
                aria-busy="true"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent-primary)] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white opacity-80 shadow-[0_10px_28px_rgba(232,93,42,0.28)] cursor-not-allowed"
              >
                <Loader2 size={15} className="animate-spin" />
                <span>Sending Inquiry...</span>
              </button>
            ) : (
              <PurposeIconTrigger
                type="submit"
                purpose="send"
                iconSize={15}
                className="inline-flex flex-row-reverse items-center justify-center gap-2.5 rounded-full bg-[var(--accent-primary)] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_10px_28px_rgba(232,93,42,0.28)] transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:bg-[var(--accent-secondary)] hover:shadow-[0_14px_34px_rgba(232,93,42,0.42)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
              >
                <span>Send Inquiry</span>
              </PurposeIconTrigger>
            )}

            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              Sent securely to {contactInfo.email} via Formspree.
            </span>
          </div>
        </form>
      )}
    </div>
  );
};
