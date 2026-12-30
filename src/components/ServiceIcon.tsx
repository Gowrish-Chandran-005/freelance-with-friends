import {
  CheckCircle2,
  Code2,
  Focus,
  Layers,
  LayoutTemplate,
  MessageSquare,
  Palette,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import type { ServiceItem } from '../data/services';

export function ServiceIcon({ icon, size = 22 }: { icon: ServiceItem['icon']; size?: number }) {
  switch (icon) {
    case 'code':
      return <Code2 size={size} aria-hidden="true" />;
    case 'layout':
      return <LayoutTemplate size={size} aria-hidden="true" />;
    case 'palette':
      return <Palette size={size} aria-hidden="true" />;
    case 'video':
      return <Video size={size} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={size} aria-hidden="true" />;
  }
}

export function BenefitIcon({
  icon,
  size = 22,
}: {
  icon: 'users' | 'message' | 'focus' | 'layers' | 'check';
  size?: number;
}) {
  switch (icon) {
    case 'users':
      return <Users size={size} aria-hidden="true" />;
    case 'message':
      return <MessageSquare size={size} aria-hidden="true" />;
    case 'focus':
      return <Focus size={size} aria-hidden="true" />;
    case 'layers':
      return <Layers size={size} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 size={size} aria-hidden="true" />;
  }
}
