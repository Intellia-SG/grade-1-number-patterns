import React from 'react';
import { Info, CheckCircle2, AlertTriangle, Lock } from 'lucide-react';

const VARIANTS = {
  info: {
    cls: 'bg-cyan-500/15 border-cyan-400/45 text-cyan-100',
    Icon: Info
  },
  success: {
    cls: 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200',
    Icon: CheckCircle2
  },
  warning: {
    cls: 'bg-amber-500/15 border-amber-400/50 text-amber-200',
    Icon: AlertTriangle
  },
  error: {
    cls: 'bg-rose-500/15 border-rose-400/50 text-rose-200',
    Icon: AlertTriangle
  },
  locked: {
    cls: 'bg-purple-900/60 border-amber-400/50 text-amber-200',
    Icon: Lock
  }
};

export function StatusBanner({ variant = 'info', children, className = '' }) {
  const cfg = VARIANTS[variant] || VARIANTS.info;
  const Icon = cfg.Icon;

  return (
    <div
      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-extrabold ${cfg.cls} ${className}`}
    >
      <Icon size={16} className="shrink-0" />
      <span>{children}</span>
    </div>
  );
}
