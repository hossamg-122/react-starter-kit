import { Link } from '@tanstack/react-router';
import { t } from 'i18next';
import {
  ArrowDown,
  Box,
  Building2,
  ChartColumn,
  FileText,
  Hand,
  Home,
  MapPin,
  Navigation,
  Network,
  Package,
  PackageCheck,
  Plug,
  Route,
  ShoppingCart,
  Truck,
  Users,
} from 'lucide-react';

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';

import type { NavMenu } from './types';

export function NavMenu() {
  const navMenu: NavMenu[] = [
    {
      items: [
        {
          name: t('navMenu.dashboard'),
          to: '/',
          icon: Home,
        },
      ],
    },
    {
      title: t('navMenu.fulfillment'),
      items: [
        {
          name: t('navMenu.sayLocate'),
          to: '/',
          icon: MapPin,
        },
        {
          name: t('navMenu.onlineOrders'),
          to: '/',
          icon: ShoppingCart,
        },
        {
          name: t('navMenu.b2BOrders'),
          to: '/',
          icon: Box,
        },
      ],
    },
    {
      title: t('navMenu.warehouse'),
      items: [
        {
          name: t('navMenu.inbound'),
          to: '/',
          icon: ArrowDown,
        },
        {
          name: t('navMenu.inventory'),
          to: '/',
          icon: Package,
        },
        {
          name: t('navMenu.picking'),
          to: '/',
          icon: Hand,
        },
        {
          name: t('navMenu.packing'),
          to: '/',
          icon: PackageCheck,
        },
        {
          name: t('navMenu.dispatch'),
          to: '/',
          icon: Truck,
        },
      ],
    },
    {
      title: t('navMenu.delivery'),
      items: [
        {
          name: t('navMenu.firstMile'),
          to: '/',
          icon: Truck,
        },
        {
          name: t('navMenu.midMile'),
          to: '/',
          icon: Route,
        },
        {
          name: t('navMenu.lastMile'),
          to: '/',
          icon: Navigation,
        },
      ],
    },
    {
      title: t('navMenu.analytics'),
      items: [
        {
          name: t('navMenu.reports'),
          to: '/',
          icon: ChartColumn,
        },
      ],
    },
    {
      title: t('navMenu.settings'),
      items: [
        {
          name: t('navMenu.integrations'),
          to: '/',
          icon: Plug,
        },
        {
          name: t('navMenu.network'),
          to: '/',
          icon: Network,
        },
        {
          name: t('navMenu.businessRelationships'),
          to: '/',
          icon: Users,
        },
        {
          name: t('navMenu.templates'),
          to: '/',
          icon: FileText,
        },
        {
          name: t('navMenu.myOrganization'),
          to: '/',
          icon: Building2,
        },
      ],
    },
  ];
  return (
    <>
      {navMenu.map(({ title, items }, i) => (
        <SidebarGroup key={title ?? i}>
          {title && (
            <SidebarGroupLabel className="font-bold">{title}</SidebarGroupLabel>
          )}
          <SidebarMenu>
            {items.map(({ name, to, icon: Icon }) => (
              <SidebarMenuItem key={name}>
                <SidebarMenuButton asChild>
                  <Link to={to} activeProps={{ className: `text-primary` }}>
                    <Icon />
                    <span>{name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </>
  );
}
