import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Atom,
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  FolderGit2,
  Layout,
  Linkedin,
  Mail,
  Monitor,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import {
  aboutHighlights,
  aboutParagraphs,
  featuredProjects,
  otherProjects,
} from '../../data/portfolioData';
import {
  PlanetId,
  solarServices,
  solarSkills,
  solarWorkflow,
} from '../../data/solarverseData';

interface PlanetPanelContentProps {
  planetId: PlanetId;
  selectedSkill: string | null;
  onSelectSkill: (name: string) => void;
  onSelectProjectId: (id: string) => void;
  onNavigatePlanet: (id: PlanetId) => void;
}

const serviceIconMap = {
  monitor: Monitor,
  layout: Layout,
  atom: Atom,
  refresh: RefreshCw,
  database: Database,
};

const NeptuneContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your name.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 8) {
      setFeedback({ type: 'error', text: 'Please share a short project message.' });
      return;
    }

    if (!siteConfig.contactFormEndpoint) {
      const subject = encodeURIComponent(`Solarverse Inquiry from ${name.trim()}`);
      const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);
      window.location.href = `mailto:${siteConfig.links.email}?subject=${subject}&body=${body}`;
      setFeedback({
        type: 'success',
        text: `Opening your email app to send to ${siteConfig.links.email}.`,
      });
      return;
    }

    try {
      const res = await fetch(siteConfig.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error('Failed');
      setFeedback({ type: 'success', text: 'Signal transmitted! Message sent.' });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setFeedback({ type: 'error', text: 'Unable to send right now. Please use email directly.' });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback({ type: 'error', text: 'Clipboard access blocked.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          aria-label="Your name"
          className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/50 outline-none focus:border-[#36E0D0]"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Your email"
          className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/50 outline-none focus:border-[#36E0D0]"
        />
      </div>
      <textarea
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell me about your idea, timeline, or collaboration..."
        aria-label="Your message"
        className="w-full resize-none rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/50 outline-none focus:border-[#36E0D0]"
      />
      {feedback && (
        <div
          role="status"
          className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-xs ${
            feedback.type === 'success'
              ? 'border-[#36E0D0]/50 bg-[#36E0D0]/15 text-white'
              : 'border-[#FF654F]/50 bg-[#FF654F]/15 text-white'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#36E0D0]" />
          ) : (
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF654F]" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#36E0D0] to-[#35B8FF] px-5 py-2 text-xs font-bold text-[#080D25] shadow-cyan-glow transition-transform hover:scale-[1.03]"
        >
          Send Signal
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:border-[#36E0D0]"
        >
          <Copy className="h-3.5 w-3.5 text-[#36E0D0]" aria-hidden="true" />
          {copied ? 'Copied!' : 'Copy Details'}
        </button>
      </div>
    </form>
  );
};

export const PlanetPanelContent: React.FC<PlanetPanelContentProps> = ({
  planetId,
  selectedSkill,
  onSelectSkill,
  onSelectProjectId,
  onNavigatePlanet,
}) => {
  if (planetId === 'sun') {
    return (
      <div>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FFD43B]/45 bg-[#FFD43B]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD43B]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          SOLARVERSE · SUN STATION
        </div>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#FFB15C]">
          KARUPPASAMI_S · WEB DEVELOPER
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
          I BUILD THINGS FOR THE{' '}
          <span className="bg-gradient-to-r from-[#FFD43B] via-[#FF8C42] to-[#35B8FF] bg-clip-text text-transparent">
            DIGITAL WORLD.
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
          Independent Web Developer turning ideas into colourful, responsive, and interactive
          digital experiences. Travel from planet to planet through this 3D solar system to
          explore my journey, stack, projects, and workflow.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigatePlanet('earth')}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFD43B] to-[#FF8C42] px-6 py-2.5 text-sm font-bold text-[#080D25] shadow-solar-glow transition-transform hover:scale-[1.03]"
          >
            Explore My Universe
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigatePlanet('neptune')}
            className="inline-flex items-center gap-2 rounded-full border border-[#36E0D0]/50 bg-[#36E0D0]/10 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#36E0D0]/20"
          >
            Let&apos;s Collaborate
          </button>
        </div>
      </div>
    );
  }

  if (planetId === 'earth') {
    return (
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#35B8FF]/40 bg-[#35B8FF]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#35B8FF]">
          EARTH · ORBITAL OBSERVATORY
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
          About Karuppasami_S
        </h2>
        <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/85">
          {aboutParagraphs.slice(0, 4).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {aboutHighlights.map((h) => (
            <div
              key={h.id}
              className="rounded-xl border border-white/15 bg-white/5 p-3"
            >
              <p className="font-display text-xs font-bold text-[#36E0D0]">{h.title}</p>
              <p className="mt-1 text-[11px] leading-snug text-white/75">{h.description}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (planetId === 'mercury') {
    const active = solarSkills.find((s) => s.name === selectedSkill) ?? solarSkills[3];
    return (
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#B79CFF]/45 bg-[#7047FF]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B79CFF]">
          MERCURY · HOLO-RING ARRAY
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
          Skills &amp; Technologies
        </h2>
        <p className="mt-1.5 text-sm text-white/80">
          Select an orbiting crystal node or badge to inspect its role in my builds.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {solarSkills.map((skill) => {
            const isSelected = active.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => onSelectSkill(skill.name)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-[#36E0D0] bg-white/20 text-white shadow-cyan-glow'
                    : 'border-white/15 bg-white/5 text-white/85 hover:border-white/40'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: skill.color }}
                />
                {skill.name}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-[#B79CFF]/35 bg-[#7047FF]/15 p-3.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#36E0D0]">
            {active.group}
          </span>
          <p className="mt-0.5 text-sm font-semibold text-white">{active.name}</p>
          <p className="mt-0.5 text-xs text-white/85">{active.note}</p>
        </div>
      </div>
    );
  }

  if (planetId === 'mars') {
    return (
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF654F]/45 bg-[#FF654F]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF654F]">
          MARS · FLOATING SHIPYARD
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
          Featured Projects
        </h2>

        <div className="mt-4 space-y-2.5">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-white/15 bg-white/5 p-3.5 transition-colors hover:border-[#FFB15C]/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FFB15C]">
                    {project.category} · {project.status}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {project.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectProjectId(project.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF654F] to-[#FFB15C] px-3 py-1 text-[11px] font-bold text-[#080D25]"
                  >
                    Case Study
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live site`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#35B8FF]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} GitHub`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#FFD43B]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
              <p className="mt-1.5 text-xs text-white/80">{project.description}</p>
            </div>
          ))}
        </div>

        {/* Secondary Projects */}
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {otherProjects.map((op) => (
            <a
              key={op.id}
              href={op.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/85 transition-colors hover:border-[#35B8FF]/50 hover:text-white"
            >
              <span className="font-semibold">{op.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#35B8FF]" />
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (planetId === 'jupiter') {
    return (
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FFB15C]/45 bg-[#FFB15C]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFB15C]">
          JUPITER · CLOUD INSTALLATIONS
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
          Services I Provide
        </h2>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {solarServices.map((srv) => {
            const Icon = serviceIconMap[srv.icon];
            return (
              <div
                key={srv.id}
                className="rounded-xl border border-white/15 bg-white/5 p-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${srv.color}25`, color: srv.color }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-white">
                    {srv.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  {srv.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (planetId === 'saturn') {
    return (
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#B79CFF]/45 bg-[#B79CFF]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B79CFF]">
          SATURN · RING WORKFLOW
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
          My Working Process
        </h2>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {solarWorkflow.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-white/15 bg-white/5 p-3"
            >
              <span
                className="font-mono text-xs font-bold"
                style={{ color: item.color }}
              >
                {item.step} · {item.title}
              </span>
              <p className="mt-1 text-xs leading-snug text-white/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // NEPTUNE — CONTACT
  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#36E0D0]/45 bg-[#36E0D0]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#36E0D0]">
        NEPTUNE · SIGNAL STATION
      </span>
      <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
        Let&apos;s Build Something Together
      </h2>
      <p className="mt-1.5 text-sm text-white/80">
        Have a project idea or freelance requirement? Transmit a signal directly.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={`mailto:${siteConfig.links.email}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#35B8FF]/40 bg-[#35B8FF]/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#35B8FF]/25"
        >
          <Mail className="h-3.5 w-3.5 text-[#35B8FF]" />
          {siteConfig.links.email}
        </a>
        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-[#FFD43B]"
        >
          <FolderGit2 className="h-3.5 w-3.5 text-[#FFD43B]" />
          GitHub
        </a>
        <a
          href={siteConfig.links.fiverr}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#FF654F]/45 bg-[#FF654F]/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#FF654F]/25"
        >
          Fiverr
          <ArrowUpRight className="h-3.5 w-3.5 text-[#FF654F]" />
        </a>
        <a
          href={siteConfig.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-[#36E0D0]"
        >
          <Linkedin className="h-3.5 w-3.5 text-[#36E0D0]" />
          LinkedIn
        </a>
      </div>

      <NeptuneContactForm />
    </div>
  );
};
