import type { LinkProps } from '@tanstack/react-router';
import type { LucideIcon } from 'lucide-react';

export interface NavMenuItem {
  name: string;
  to: LinkProps['to'];
  icon: LucideIcon;
}

export interface NavMenu {
  title?: string;
  items: NavMenuItem[];
}
