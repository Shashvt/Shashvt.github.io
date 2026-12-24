import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );

    setSubmitted(true);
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
              <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#4a0d18]">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#f9f4ef] px-4 py-3 text-sm text-black outline-none focus:border-[#821f2d]"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#4a0d18]">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#f9f4ef] px-4 py-3 text-sm text-black outline-none focus:border-[#821f2d]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-[#4a0d18]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Project, internship, or collaboration"
              className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#f9f4ef] px-4 py-3 text-sm text-black outline-none focus:border-[#821f2d]"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#4a0d18]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me a bit about what you're building..."
              className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#f9f4ef] px-4 py-3 text-sm text-black outline-none focus:border-[#821f2d]"
            />
          </div>

          {error && (
            <p className="text-xs font-semibold text-rose-700" role="alert">
              {error}
            </p>
          )}

          {submitted && (
            <p className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" /> Opening your email client with your message ready to send.
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#4a0d18] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-[#f1decb] transition hover:bg-[#6b0d21]"
          >
            Compose Email <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </section>
  );
};
