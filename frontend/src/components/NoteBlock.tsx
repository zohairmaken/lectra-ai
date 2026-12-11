import React from 'react';
import { Lightbulb, Info, AlertTriangle, Sparkles, BookOpen, Calculator } from 'lucide-react';
import { cn } from '../lib/utils';

export type NoteBlockVariant = 'note' | 'key-concept' | 'formula' | 'warning' | 'tip';

interface NoteBlockProps {
  variant?: NoteBlockVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const VARIANT_CONFIG: Record<
  NoteBlockVariant,
  {
    icon: React.ReactNode;
    title: string;
    borderClass: string;
    bgClass: string;
    titleClass: string;
  }
> = {
  note: {
    icon: <Info className="w-4 h-4 text-primary" />,
    title: 'Note',
    borderClass: 'border-l-primary',
    bgClass: 'bg-primary-light/35',
    titleClass: 'text-primary-dark',
  },
  'key-concept': {
    icon: <Sparkles className="w-4 h-4 text-accent" />,
    title: 'Key Concept',
    borderClass: 'border-l-accent',
    bgClass: 'bg-accent-light/35',
    titleClass: 'text-accent2',
  },
  formula: {
    icon: <Calculator className="w-4 h-4 text-primary" />,
    title: 'Formula / Equation',
    borderClass: 'border-l-primary-dark',
    bgClass: 'bg-surface2/70',
    titleClass: 'text-text',
  },
  warning: {
    icon: <AlertTriangle className="w-4 h-4 text-warning" />,
    title: 'Important',
    borderClass: 'border-l-warning',
    bgClass: 'bg-warning-light/40',
    titleClass: 'text-warning',
  },
  tip: {
    icon: <Lightbulb className="w-4 h-4 text-success" />,
    title: 'Study Tip',
    borderClass: 'border-l-success',
    bgClass: 'bg-success-light/40',
    titleClass: 'text-success',
  },
};

export function NoteBlock({
  variant = 'note',
  title,
  children,
  className,
}: NoteBlockProps) {
  const config = VARIANT_CONFIG[variant] || VARIANT_CONFIG.note;
  const displayTitle = title || config.title;

  return (
    <div
      className={cn(
        'my-3.5 rounded-r-lg border-l-4 p-4 transition-all text-sm leading-relaxed',
        config.borderClass,
        config.bgClass,
        className
      )}
    >
      <div className="flex items-center gap-2 mb-1.5 font-medium">
        {config.icon}
        <span className={cn('text-xs font-semibold tracking-wide uppercase', config.titleClass)}>
          {displayTitle}
        </span>
      </div>
      <div className="text-text/90 [&>p]:mb-2 [&>p:last-child]:mb-0 [&>pre]:my-2">
        {children}
      </div>
    </div>
  );
}

