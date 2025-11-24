import * as React from 'react';

import coloredLogo from '@/assets/images/colored-logo.png';
import logoIcon from '@/assets/images/logo-icon.png';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar';
import { useSidebar } from '@/components/ui/sidebar';
import { getDirection } from '@/lib/i18n';

import { NavMenu } from './NavMenu';
import { NavUser } from './NavUser';
const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const direction = React.useMemo(() => getDirection(), []);
  const { state, isMobile } = useSidebar();
  return (
    <Sidebar
      collapsible="icon"
      side={direction === 'rtl' ? 'right' : 'left'}
      {...props}
    >
      <SidebarHeader className="px-0">
        <div className="border-sidebar-border flex h-16 items-center justify-center border-b">
          {state === 'collapsed' && !isMobile ? (
            <img src={logoIcon} alt="Saylogix Logo" className="h-full w-full" />
          ) : (
            <img src={coloredLogo} alt="Saylogix Logo" className="h-8 w-auto" />
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMenu />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
