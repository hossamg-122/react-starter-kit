import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

import { TableSkeleton } from '@/components/skeletons';
import { PAGE_SIZE_OPTIONS } from '@/constants';
import type { SortParams } from '@/lib/api';
import { organizationsQueryOptions } from '@/modules/fulfillment/say-locate/hooks/useGetOrganizations';
import { OrganizationsPage } from '@/modules/fulfillment/say-locate/pages';
import { OrganizationStatus } from '@/modules/fulfillment/say-locate/types';

const inventorySearchSchema = z.object({
  offset: z.number().int().nonnegative().catch(0),
  limit: z
    .number()
    .int()
    .positive()
    .max(PAGE_SIZE_OPTIONS[PAGE_SIZE_OPTIONS.length - 1])
    .catch(PAGE_SIZE_OPTIONS[0]),
  sortBy: z
    .string()
    .regex(/^.+\.(asc|desc)$/)
    .optional()
    .catch(undefined) as z.ZodType<SortParams['sortBy'] | undefined>,
  status: z
    .enum([
      OrganizationStatus.ACTIVE,
      OrganizationStatus.INACTIVE,
      OrganizationStatus.SUSPENDED,
    ])
    .optional()
    .catch(undefined),
  name: z.string().optional().catch(undefined),
  slug: z.string().optional().catch(undefined),
  email: z.string().optional().catch(undefined),
  phoneNumber: z.string().optional().catch(undefined),
  taxId: z.string().optional().catch(undefined),
});

export const Route = createFileRoute('/_authenticated/warehouse/inventory')({
  component: RouteComponent,
  validateSearch: inventorySearchSchema,
  loaderDeps: ({ search }) => ({ offset: search.offset, limit: search.limit }),
  loader: ({ context: { queryClient }, deps }) => {
    return queryClient.ensureQueryData(
      organizationsQueryOptions({ limit: deps.limit, offset: deps.offset })
    );
  },
  pendingComponent: () => <TableSkeleton />,
  errorComponent: () => <div>Failed to load inventory organizations.</div>,
});

function RouteComponent() {
  return <OrganizationsPage />;
}
