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
  type: 'success' | 'error' | 'info';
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
      setFeedback({
        type: 'info',
        text: 'Form validated! Live submission requires configuring contactFormEndpoint in src/config/siteConfig.ts (e.g. Formspree). Use the email or Fiverr links on the left, or copy your message below.',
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
    <section
      id="contact"
      className="border-b border-[#232A2E]/70 bg-[#121619] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Something Great Together."
          description="Have a website idea, a project requirement or a collaboration opportunity? I'd love to hear about it."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="flex items-center justify-between rounded-2xl border border-[#232A2E] bg-[#171C1F] p-5 transition-all hover:border-[#B7F34A]/40"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#232A2E] bg-[#121619] text-[#B7F34A]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#A0AAA5]">
                    Email{' '}
                    {siteConfig.links.isEmailPlaceholder && (
                      <span className="text-[#B7F34A]">(Configure in siteConfig)</span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F7F5]">
                    {siteConfig.links.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#A0AAA5]" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#B7F34A]/30 bg-[#171C1F] p-5 transition-all hover:border-[#B7F34A] hover:shadow-glow-sm"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#B7F34A]">
                  Freelance Inquiries{' '}
                  {siteConfig.links.isFiverrPlaceholder && '(URL Configurable)'}
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-[#F5F7F5]">
                  Hire Me on Fiverr
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#B7F34A]" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#232A2E] bg-[#171C1F] p-4 transition-colors hover:border-[#30393E]"
              >
                <div className="flex items-center gap-2.5">
                  <FolderGit2 className="h-4 w-4 text-[#B7F34A]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#F5F7F5]">GitHub</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A0AAA5]" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#232A2E] bg-[#171C1F] p-4 transition-colors hover:border-[#30393E]"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[#B7F34A]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#F5F7F5]">LinkedIn</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A0AAA5]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#232A2E] bg-[#171C1F] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#A0AAA5]"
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
                  className="w-full rounded-xl border border-[#232A2E] bg-[#121619] px-4 py-3 text-sm text-[#F5F7F5] placeholder-[#A0AAA5]/60 outline-none transition-colors focus:border-[#B7F34A]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#A0AAA5]"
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
                  className="w-full rounded-xl border border-[#232A2E] bg-[#121619] px-4 py-3 text-sm text-[#F5F7F5] placeholder-[#A0AAA5]/60 outline-none transition-colors focus:border-[#B7F34A]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-type"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#A0AAA5]"
              >
                Project Type
              </label>
              <select
                id="contact-type"
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                className="w-full rounded-xl border border-[#232A2E] bg-[#121619] px-4 py-3 text-sm text-[#F5F7F5] outline-none transition-colors focus:border-[#B7F34A]"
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
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#A0AAA5]"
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
                className="w-full resize-y rounded-xl border border-[#232A2E] bg-[#121619] px-4 py-3 text-sm text-[#F5F7F5] placeholder-[#A0AAA5]/60 outline-none transition-colors focus:border-[#B7F34A]"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                  feedback.type === 'success'
                    ? 'border-[#B7F34A]/40 bg-[#B7F34A]/10 text-[#F5F7F5]'
                    : feedback.type === 'error'
                      ? 'border-red-400/40 bg-red-400/10 text-red-200'
                      : 'border-[#30393E] bg-[#121619] text-[#A0AAA5]'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F34A]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F34A]" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#B7F34A] px-6 py-3 text-sm font-semibold text-[#0B0D0F] shadow-glow-sm transition-all hover:bg-[#C8F86E] hover:shadow-glow disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Message'}
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>

              {!siteConfig.contactFormEndpoint && (
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 rounded-full border border-[#30393E] bg-[#121619] px-5 py-3 text-sm font-medium text-[#F5F7F5] transition-colors hover:border-[#B7F34A]/50"
                >
                  <Copy className="h-4 w-4 text-[#B7F34A]" aria-hidden="true" />
                  {copied ? 'Copied!' : 'Copy Details'}
                </button>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
