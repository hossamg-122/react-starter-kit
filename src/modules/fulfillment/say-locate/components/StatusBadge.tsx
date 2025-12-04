import clsx from 'clsx';

import { Badge } from '@/components';

import { OrganizationStatus } from '../types';

export const StatusBadge = ({
  status,
  className,
}: {
  status: OrganizationStatus;
  className?: string;
}) => {
  let colorClass = '';

  switch (status) {
    case OrganizationStatus.ACTIVE:
      colorClass = 'bg-green-500';
      break;
    case OrganizationStatus.INACTIVE:
      colorClass = 'bg-red-500';
      break;
    case OrganizationStatus.SUSPENDED:
      colorClass = 'bg-yellow-500';
      break;
    default:
      colorClass = 'bg-gray-500';
  }

  return <Badge className={clsx(colorClass, className)}>{status}</Badge>;
};
