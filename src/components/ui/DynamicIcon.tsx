'use client';

import {
  Atom,
  FileCode2,
  Network,
  BrainCircuit,
  BookOpen,
  Code2,
  Database,
  Layers,
  Palette,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
  type LucideProps,
} from 'lucide-react';
import { type ComponentType } from 'react';

const iconMap: Record<string, ComponentType<LucideProps>> = {
  Atom,
  FileCode2,
  Network,
  BrainCircuit,
  BookOpen,
  Code2,
  Database,
  Layers,
  Palette,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export default function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = iconMap[name] || Sparkles;
  return <IconComponent {...props} />;
}
