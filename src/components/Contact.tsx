import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  FolderGit2,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SectionHeader } from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormFeedback {
  type: 'success' | 'error';
  text: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  projectType: 'Responsive Website',
  message: '',
};

const projectTypes = [
  'Responsive Website',
  'React Web Application',
  'Landing Page',
  'Website Redesign',
  'Frontend & Integration',
  'Other / Collaboration',
];

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): string | null => {
    if (form.name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      return 'Please share a brief description of your project (at least 10 characters).';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const validationError = validate();
    if (validationError) {
      setFeedback({ type: 'error', text: validationError });
      return;
    }

    if (!siteConfig.contactFormEndpoint) {
      const subject = encodeURIComponent(
        `[${form.projectType}] Project Inquiry from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nProject Type: ${form.projectType}\n\n${form.message.trim()}`
      );
      window.location.href = `mailto:${siteConfig.links.email}?subject=${subject}&body=${body}`;
      setFeedback({
        type: 'success',
        text: `Opening your email app to send your message to ${siteConfig.links.email}.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(siteConfig.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setFeedback({
        type: 'success',
        text: 'Thank you! Your message has been sent. I will get back to you soon.',
      });
      setForm(initialForm);
    } catch {
      setFeedback({
        type: 'error',
        text: 'Unable to send the message right now. Please reach out via email or Fiverr instead.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `Name: ${form.name}\nEmail: ${form.email}\nProject Type: ${form.projectType}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setFeedback({
        type: 'error',
        text: 'Clipboard access was blocked by the browser.',
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto rounded-3xl border border-indigo-200/80 bg-white/85 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur-xl sm:p-10">
          <SectionHeader
            eyebrow="Scene 05 · Final Destination"
            title="HAVE AN IDEA? LET'S BUILD IT."
            accentWord="LET'S BUILD IT."
            description="Let's turn your next idea into something worth experiencing."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-slate-50/90 p-5 transition-all hover:border-sky-300 hover:bg-white"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      Email
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                      {siteConfig.links.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.links.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/80 p-5 transition-all hover:border-rose-300 hover:bg-rose-50"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                    Freelance Inquiries
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-slate-900">
                    Hire Me on Fiverr
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-rose-500" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-4">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-slate-50/90 p-4 hover:border-sky-300 hover:bg-white"
                >
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    <span className="text-sm font-semibold text-slate-900">GitHub</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-slate-50/90 p-4 hover:border-sky-300 hover:bg-white"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-sky-600" aria-hidden="true" />
                    <span className="text-sm font-semibold text-slate-900">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4 }}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-indigo-100 bg-slate-50/90 p-6 sm:p-8 lg:col-span-7"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-indigo-700"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-indigo-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-indigo-700"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-indigo-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-type"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-indigo-700"
                >
                  Project Type
                </label>
                <select
                  id="contact-type"
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="w-full rounded-xl border border-indigo-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-indigo-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project goals, timeline, and features..."
                  className="w-full resize-y rounded-xl border border-indigo-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                    feedback.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-rose-200 bg-rose-50 text-rose-700'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:bg-indigo-50"
                >
                  <Copy className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  {copied ? 'Copied!' : 'Copy Details'}
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};
