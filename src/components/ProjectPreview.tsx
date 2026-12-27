import React from 'react';
import { Flame, Gamepad2, GraduationCap, UtensilsCrossed } from 'lucide-react';
import { ProjectPreviewKind } from '../data/portfolioData';

interface ProjectPreviewProps {
  kind: ProjectPreviewKind;
  title: string;
}

/**
 * Abstract, domain-tailored visual previews for projects without local screenshot files.
 * Designed as architectural UI representations rather than fabricated screenshots.
 */
export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ kind, title }) => {
  if (kind === 'ideal') {
    return (
      <div
        aria-label={`${title} abstract architectural preview`}
        className="relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#232A2E] bg-gradient-to-br from-[#121619] via-[#171C1F] to-[#0B0D0F] p-5"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-lg border border-[#232A2E] bg-[#0B0D0F]/80 px-2.5 py-1 text-[11px] font-medium text-[#A0AAA5]">
            <GraduationCap className="h-3.5 w-3.5 text-[#B7F34A]" aria-hidden="true" />
            Educational Platform
          </span>
          <span className="font-mono text-[11px] text-[#B7F34A]/80">
            idealneetacademy.in
          </span>
        </div>

        <div className="my-auto space-y-2.5">
          <div className="h-2.5 w-28 rounded-full bg-[#B7F34A]/30" />
          <div className="h-4 w-4/5 rounded-md bg-[#F5F7F5]/15" />
          <div className="h-3 w-3/5 rounded-md bg-[#A0AAA5]/15" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-[#232A2E] bg-[#0B0D0F]/70 p-2">
            <div className="h-1.5 w-10 rounded bg-[#B7F34A]/50" />
            <div className="mt-1.5 h-1.5 w-14 rounded bg-[#A0AAA5]/25" />
          </div>
          <div className="rounded-lg border border-[#232A2E] bg-[#0B0D0F]/70 p-2">
            <div className="h-1.5 w-12 rounded bg-[#F5F7F5]/30" />
            <div className="mt-1.5 h-1.5 w-10 rounded bg-[#A0AAA5]/25" />
          </div>
          <div className="rounded-lg border border-[#232A2E] bg-[#0B0D0F]/70 p-2">
            <div className="h-1.5 w-9 rounded bg-[#F5F7F5]/30" />
            <div className="mt-1.5 h-1.5 w-12 rounded bg-[#A0AAA5]/25" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'roy') {
    return (
      <div
        aria-label={`${title} abstract architectural preview`}
        className="relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#232A2E] bg-gradient-to-br from-[#171C1F] via-[#121619] to-[#0B0D0F] p-5"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-lg border border-[#232A2E] bg-[#0B0D0F]/80 px-2.5 py-1 text-[11px] font-medium text-[#A0AAA5]">
            <UtensilsCrossed className="h-3.5 w-3.5 text-[#B7F34A]" aria-hidden="true" />
            Restaurant Web App
          </span>
          <span className="font-mono text-[11px] text-[#B7F34A]/80">
            roy-ruby.vercel.app
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-3">
          <div className="col-span-7 space-y-2 rounded-xl border border-[#232A2E] bg-[#0B0D0F]/75 p-3">
            <div className="h-2 w-16 rounded bg-[#B7F34A]/45" />
            <div className="h-3 w-full rounded bg-[#F5F7F5]/15" />
            <div className="h-2 w-3/4 rounded bg-[#A0AAA5]/15" />
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#232A2E] bg-[#0B0D0F]/75 p-3">
            <div className="h-2 w-12 rounded bg-[#F5F7F5]/25" />
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded bg-[#B7F34A]/25" />
              <div className="h-2 w-4/5 rounded bg-[#A0AAA5]/20" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#A0AAA5]">
          <span className="rounded bg-[#0B0D0F]/80 px-2 py-0.5 border border-[#232A2E]">
            Customer View
          </span>
          <span className="rounded bg-[#0B0D0F]/80 px-2 py-0.5 border border-[#232A2E]">
            Reservations &amp; Spaces
          </span>
          <span className="rounded bg-[#0B0D0F]/80 px-2 py-0.5 border border-[#232A2E]">
            Admin
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${title} abstract architectural preview`}
      className="relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#232A2E] bg-gradient-to-br from-[#121619] via-[#151D17] to-[#0B0D0F] p-5"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-lg border border-[#232A2E] bg-[#0B0D0F]/80 px-2.5 py-1 text-[11px] font-medium text-[#A0AAA5]">
          <Gamepad2 className="h-3.5 w-3.5 text-[#B7F34A]" aria-hidden="true" />
          Godot 4.7.2 · 2D Platformer
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#B7F34A]">
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          GDScript
        </span>
      </div>

      {/* Abstract platformer stage silhouette */}
      <div className="relative my-auto h-20 w-full rounded-lg border border-[#232A2E]/80 bg-[#0B0D0F]/70 p-3">
        <div className="flex h-full items-end justify-between gap-3">
          <div className="h-6 w-14 rounded-t-md border border-[#B7F34A]/40 bg-[#B7F34A]/15" />
          <div className="h-10 w-16 rounded-t-md border border-[#30393E] bg-[#171C1F]" />
          <div className="h-4 w-12 rounded-t-md border border-[#30393E] bg-[#171C1F]" />
          <div className="h-12 w-16 rounded-t-md border border-[#B7F34A]/30 bg-[#171C1F]" />
        </div>
        <span className="absolute left-3 top-2 font-mono text-[10px] text-[#A0AAA5]">
          Player: Finn · Stage Progression
        </span>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#A0AAA5]">
        <span>Windows &amp; Android</span>
        <span>Fireball Combat &amp; Checkpoints</span>
      </div>
    </div>
  );
};
