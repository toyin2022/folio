import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { profile } from "../constants";

const Contact = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: "success" | "info" | "error", text: string }
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address (for example, name@company.com).";
    }
    if (!form.message.trim()) nextErrors.message = "Share a brief note about your role or project.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setLoading(true);
    setStatus(null);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID || "service_default",
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID || "template_default",
        {
          from_name: form.name.trim(),
          to_name: "Toyin",
          from_email: form.email.trim(),
          to_email: profile.email,
          message: form.message.trim(),
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY || "public_key_default"
      )
      .then(
        () => {
          setLoading(false);
          setStatus({
            type: "success",
            text: "Message sent. I will get back to you shortly.",
          });
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          setStatus({
            type: "info",
            text: `Direct form relay is not configured in this environment. Email me directly at ${profile.email} or use WhatsApp on the left.`,
          });
        }
      );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-28 border-t border-hairline"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Conversion Channels */}
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink text-balance"
            >
              Let’s Work Together
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ink-secondary max-w-[46ch]">
              Open to senior full-stack, backend systems, and React Native roles
              as well as architecture consulting. Reach out directly through any
              channel below.
            </p>

            <div className="mt-8 space-y-3">
              {/* Email + Copy */}
              <div className="panel-surface rounded-lg p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="min-w-0 flex-1 group"
                >
                  <span className="font-mono text-[11px] text-ink-muted block">
                    Email
                  </span>
                  <span className="text-sm font-medium text-ink group-hover:text-brass transition-colors duration-150 truncate block mt-0.5">
                    {profile.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-3 py-1.5 rounded-md border border-hairline-strong bg-surface-elevated text-xs font-medium text-ink hover:border-brass transition-colors duration-150 flex-shrink-0"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>

              {/* Phone & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${profile.phone}`}
                  className="panel-surface rounded-lg p-4 hover:border-hairline-strong transition-colors duration-150 block"
                >
                  <span className="font-mono text-[11px] text-ink-muted block">
                    Phone
                  </span>
                  <span className="text-sm font-medium text-ink tabular-nums block mt-0.5">
                    {profile.phone}
                  </span>
                </a>

                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-surface rounded-lg p-4 hover:border-hairline-strong transition-colors duration-150 block"
                >
                  <span className="font-mono text-[11px] text-ink-muted block">
                    WhatsApp
                  </span>
                  <span className="text-sm font-medium text-brass block mt-0.5">
                    Message Directly
                  </span>
                </a>
              </div>

              {/* GitHub & Resume */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-surface rounded-lg p-4 hover:border-hairline-strong transition-colors duration-150 block"
                >
                  <span className="font-mono text-[11px] text-ink-muted block">
                    GitHub
                  </span>
                  <span
                    translate="no"
                    className="text-sm font-medium text-ink block mt-0.5"
                  >
                    github.com/toyin2022
                  </span>
                </a>

                <a
                  href={profile.resumePath}
                  download={profile.resumeFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-surface rounded-lg p-4 hover:border-hairline-strong transition-colors duration-150 block"
                >
                  <span className="font-mono text-[11px] text-ink-muted block">
                    Resume PDF
                  </span>
                  <span className="text-sm font-medium text-ink block mt-0.5">
                    Download CV
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Structured Message Form */}
          <div className="lg:col-span-7 panel-surface rounded-lg p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-ink">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Include your timeline, role details, or project scope.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 flex flex-col gap-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-ink mb-2"
                >
                  Name
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe…"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className="w-full rounded-md bg-[#0A0B0D] border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brass transition-colors duration-150"
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink mb-2"
                >
                  Email
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com…"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className="w-full rounded-md bg-[#0A0B0D] border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brass transition-colors duration-150"
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink mb-2"
                >
                  Message
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  rows={5}
                  name="message"
                  autoComplete="off"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, architecture challenge, or product you are building…"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className="w-full rounded-md bg-[#0A0B0D] border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-brass transition-colors duration-150 resize-y"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-md p-3.5 text-xs sm:text-sm border ${
                    status.type === "success"
                      ? "bg-status/10 border-status/40 text-ink"
                      : "bg-surface-elevated border-brass/40 text-ink-secondary"
                  }`}
                >
                  {status.text}
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-ink text-canvas font-semibold text-sm hover:bg-white disabled:opacity-60 transition-colors duration-150"
                >
                  {loading ? (
                    <>
                      <svg
                        aria-hidden="true"
                        className="animate-spin h-4 w-4 text-canvas"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      <span>Sending…</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
