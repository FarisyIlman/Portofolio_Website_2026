import Image from 'next/image';
import { AudioLines, BookA, Boxes, ChartLine, ChartNoAxesCombined, ChartScatter, CircuitBoard, FileText, Languages, LayoutDashboard, LockKeyhole, Route, ScanEye, ShieldCheck, Table2, TextSearch, Volume2, Wrench, type LucideIcon } from 'lucide-react';
import { LOGOS } from '@/data/logos';

/** Farisy's mark: an F inside the corners of a detection frame. app/icon.svg is the same drawing. */
export function Mark({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="11" fill="var(--accent)" />
      <g fill="none" stroke="var(--on-accent)" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="2.4" opacity=".6" d="M8 14v-3a3 3 0 0 1 3-3h3M26 8h3a3 3 0 0 1 3 3v3M32 26v3a3 3 0 0 1-3 3h-3M14 32h-3a3 3 0 0 1-3-3v-3" />
        <path strokeWidth="4" d="M16 28V13h9.5M16 20.5h7" />
      </g>
    </svg>
  );
}

/** Tools without a published brand mark get a plain symbol instead. */
const SYMBOLS: Record<string, LucideIcon> = {
  DeepSORT: Boxes,
  OSNet: ScanEye,
  NLP: Languages,
  NLTK: TextSearch,
  Sastrawi: BookA,
  TabNet: Table2,
  Matplotlib: ChartLine,
  Seaborn: ChartNoAxesCombined,
  'OR-Tools': Route,
  NextAuth: LockKeyhole,
  Wazuh: ShieldCheck,
  SVM: ChartScatter,
  MFCC: AudioLines,
  'Edge TTS': Volume2,
  'PDF.js': FileText,
  L298N: CircuitBoard,
  Filament: LayoutDashboard, // its brand mark is a wordmark that can't be read this small
};

export function TechLogo({ name, className = 'size-6' }: { name: string; className?: string }) {
  const logo = LOGOS[name];
  if (logo) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill={logo.color ?? 'currentColor'} aria-hidden>
        <path d={logo.path} />
      </svg>
    );
  }
  const Icon = SYMBOLS[name] ?? Wrench;
  return <Icon className={`${className} text-accent`} aria-hidden />;
}

export function OrgLogo({ src, fills, initials, className = 'size-12' }: { src?: string; fills?: boolean; initials: string; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-2xl ${!src ? 'bg-mist' : fills ? '' : 'bg-white p-1.5'} ${className}`} aria-hidden>
      {src ? (
        <Image src={src} alt="" width={96} height={96} unoptimized={src.endsWith('.svg')} className="size-full object-contain" />
      ) : (
        <span className="text-[0.72rem] font-bold tracking-tight">{initials}</span>
      )}
    </span>
  );
}
