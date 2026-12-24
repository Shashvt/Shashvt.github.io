import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type FormStatus = 'idle' | 'error' | 'opening';

// Accepts Unicode letters, spaces, hyphens, and apostrophes; must start with a letter and contain no digits
const NAME_REGEX = /^\p{L}[\p{L}\s'-]*$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'opening') {
      setStatus('idle');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    const nextErrors: FormErrors = {};

    if (!trimmedName || !NAME_REGEX.test(trimmedName)) {
      nextErrors.name = 'Please enter a valid name (letters only).';
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedSubject) {
      nextErrors.subject = 'Please enter a subject.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter a message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('opening');

    const mailSubject = encodeURIComponent(trimmedSubject);
    const mailBody = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      className="relative bg-[#f1decb] py-16 md:py-24 px-5 md:px-10 text-[#0d0f0e]"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#821f2d]">
            Contact
          </p>
          <h2 className="font-display text-5xl sm:text-6xl uppercase leading-[0.95] tracking-tight text-[#4a0d18]">
            Have Something Interesting In Mind?
          </h2>
          <p className="text-base leading-relaxed text-black/80">
            Reach out directly via email or use the form to open a pre-filled message in your mail client.
          </p>

          <div className="space-y-3 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3 rounded-xl border border-[#4a0d18]/15 bg-white/80 p-4 text-sm font-semibold text-[#4a0d18] transition hover:bg-white"
            >
              <Mail className="h-4 w-4 text-[#821f2d]" /> {PROFILE.email}
            </a>
            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#4a0d18] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#f1decb] hover:bg-[#6b0d21]"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#4a0d18]/30 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#4a0d18] hover:bg-[#4a0d18] hover:text-[#f1decb] transition"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-3xl border border-[#4a0d18]/15 bg-white p-6 sm:p-8 shadow-lg space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-bold uppercase tracking-wider text-[#4a0d18]"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError('name');
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Your name"
                className={`mt-1.5 w-full rounded-xl border bg-[#f9f4ef] px-4 py-3 text-sm text-black outline-none transition ${
                  errors.name
                    ? 'border-rose-600 focus:border-rose-700'
                    : 'border-black/15 focus:border-[#821f2d]'
                }`}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-xs font-semibold text-rose-700" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-bold uppercase tracking-wider text-[#4a0d18]"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="you@example.com"
                className={`mt-1.5 w-full rounded-xl border bg-[#f9f4ef] px-4 py-3 text-sm text-black outline-none transition ${
                  errors.email
                    ? 'border-rose-600 focus:border-rose-700'
                    : 'border-black/15 focus:border-[#821f2d]'
                }`}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-xs font-semibold text-rose-700" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-bold uppercase tracking-wider text-[#4a0d18]"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                clearFieldError('subject');
              }}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              placeholder="Project, internship, or collaboration"
              className={`mt-1.5 w-full rounded-xl border bg-[#f9f4ef] px-4 py-3 text-sm text-black outline-none transition ${
                errors.subject
                  ? 'border-rose-600 focus:border-rose-700'
                  : 'border-black/15 focus:border-[#821f2d]'
              }`}
            />
            {errors.subject && (
              <p id="contact-subject-error" className="mt-1.5 text-xs font-semibold text-rose-700" role="alert">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-bold uppercase tracking-wider text-[#4a0d18]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                clearFieldError('message');
              }}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="Tell me a bit about what you're building..."
              className={`mt-1.5 w-full rounded-xl border bg-[#f9f4ef] px-4 py-3 text-sm text-black outline-none transition ${
                errors.message
                  ? 'border-rose-600 focus:border-rose-700'
                  : 'border-black/15 focus:border-[#821f2d]'
              }`}
            />
            {errors.message && (
              <p id="contact-message-error" className="mt-1.5 text-xs font-semibold text-rose-700" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          {status === 'opening' && Object.keys(errors).length === 0 && (
            <p className="flex items-center gap-2 text-xs font-semibold text-emerald-800" role="status">
              <CheckCircle2 className="h-4 w-4 shrink-0" /> Opening your email client with your message ready to send.
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#4a0d18] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-[#f1decb] transition hover:bg-[#6b0d21]"
          >
            Compose Email <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </section>
  );
};
