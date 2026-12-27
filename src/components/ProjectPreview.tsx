import React from 'react';
import { Flame, Gamepad2, GraduationCap, UtensilsCrossed } from 'lucide-react';
import { ProjectPreviewKind } from '../data/portfolioData';

interface ProjectPreviewProps {
  kind: ProjectPreviewKind;
  title: string;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ kind, title }) => {
  if (kind === 'ideal') {
    return (
      <div
        aria-label={`${title} educational portal preview`}
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-4"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-700">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            Portal 01 · Education
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            idealneetacademy.in
          </span>
        </div>
        <div className="my-auto space-y-2">
          <div className="h-2.5 w-24 rounded-full bg-sky-400/70" />
          <div className="h-4 w-4/5 rounded bg-indigo-200/70" />
          <div className="h-3 w-3/5 rounded bg-slate-200" />
        </div>
        <div className="flex items-center justify-between text-[10px] font-medium text-slate-500">
          <span>Custom Transitions</span>
          <span>Enquiry &amp; DB</span>
        </div>
      </div>
    );
  }

  if (kind === 'roy') {
    return (
      <div
        aria-label={`${title} restaurant portal preview`}
        className="relative flex h-48 w-full flex-col justify-between overflow-hidden rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-amber-50 p-4"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-rose-600">
            <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
            Portal 02 · Hospitality
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            roy-ruby.vercel.app
          </span>
        </div>
        <div className="my-auto grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-rose-200/80 bg-white/90 p-2.5">
            <div className="h-2 w-14 rounded bg-rose-400/70" />
            <div className="mt-2 h-2.5 w-full rounded bg-slate-200" />
          </div>
          <div className="rounded-lg border border-amber-200/80 bg-white/90 p-2.5">
            <div className="h-2 w-12 rounded bg-amber-400/70" />
            <div className="mt-2 h-2.5 w-4/5 rounded bg-slate-200" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-medium text-slate-500">
          <span>Reservations &amp; Spaces</span>
          <span>Manager &amp; Admin</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${title} 2D fantasy game portal preview`}
      className="relative flex h-48 w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-indigo-300 bg-gradient-to-b from-emerald-50 via-sky-50 to-indigo-100 p-4"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
          <Gamepad2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          Godot 4.7.2 · 2D Game
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-rose-600">
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          GDScript
        </span>
      </div>
      <div className="relative my-auto h-20 rounded-lg border border-emerald-200 bg-white/85 p-2.5">
        <div className="flex h-full items-end justify-between gap-2">
          <div className="h-6 w-10 rounded-t border border-emerald-400 bg-emerald-200/70" />
          <div className="h-10 w-12 rounded-t border border-indigo-300 bg-indigo-100" />
          <div className="h-5 w-9 rounded-t border border-rose-300 bg-rose-100" />
          <div className="h-11 w-12 rounded-t border border-sky-300 bg-sky-100" />
        </div>
        <span className="absolute left-2.5 top-1.5 font-mono text-[9px] font-semibold text-emerald-700">
          Finn · Tree Goblin · Spiky Snail · Frog
        </span>
      </div>
      <div className="flex items-center justify-between text-[10px] font-medium text-slate-600">
        <span>Windows &amp; Android</span>
        <span>Fireball Combat &amp; Checkpoints</span>
      </div>
    </div>
  );
};
