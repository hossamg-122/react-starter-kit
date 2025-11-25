import { Link } from '@tanstack/react-router';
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
import { useTranslation } from 'react-i18next';

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';

import type { NavMenu } from './types';

export function NavMenu() {
  const { t } = useTranslation();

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
          to: '/fulfillment/say-locate',
          icon: MapPin,
        },
        {
          name: t('navMenu.onlineOrders'),
          to: '/fulfillment/online-orders',
          icon: ShoppingCart,
        },
        {
          name: t('navMenu.b2BOrders'),
          to: '/fulfillment/b2b-orders',
          icon: Box,
        },
      ],
    },
    {
      title: t('navMenu.warehouse'),
      items: [
        {
          name: t('navMenu.inbound'),
          to: '/warehouse/inbound',
          icon: ArrowDown,
        },
        {
          name: t('navMenu.inventory'),
          to: '/warehouse/inventory',
          icon: Package,
        },
        {
          name: t('navMenu.picking'),
          to: '/warehouse/picking',
          icon: Hand,
        },
        {
          name: t('navMenu.packing'),
          to: '/warehouse/packing',
          icon: PackageCheck,
        },
        {
          name: t('navMenu.dispatch'),
          to: '/warehouse/dispatch',
          icon: Truck,
        },
      ],
    },
    {
      title: t('navMenu.delivery'),
      items: [
        {
          name: t('navMenu.firstMile'),
          to: '/delivery/first-mile',
          icon: Truck,
        },
        {
          name: t('navMenu.midMile'),
          to: '/delivery/mid-mile',
          icon: Route,
        },
        {
          name: t('navMenu.lastMile'),
          to: '/delivery/last-mile',
          icon: Navigation,
        },
      ],
    },
    {
      title: t('navMenu.analytics'),
      items: [
        {
          name: t('navMenu.reports'),
          to: '/analytics/reports',
          icon: ChartColumn,
        },
      ],
    },
    {
      title: t('navMenu.settings'),
      items: [
        {
          name: t('navMenu.integrations'),
          to: '/settings/integrations',
          icon: Plug,
        },
        {
          name: t('navMenu.network'),
          to: '/settings/network',
          icon: Network,
        },
        {
          name: t('navMenu.businessRelationships'),
          to: '/settings/business-relationships',
          icon: Users,
        },
        {
          name: t('navMenu.templates'),
          to: '/settings/templates',
          icon: FileText,
        },
        {
          name: t('navMenu.myOrganization'),
          to: '/settings/my-organization',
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
