import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

import { TableSkeleton } from '@/components/skeletons';
import { PAGE_SIZE_OPTIONS } from '@/constants';
import type { SortParams } from '@/lib/api';
import { organizationsQueryOptions } from '@/modules/warehouse/inventory/hooks/useGetOrganizations';
import { OrganizationsPage } from '@/modules/warehouse/inventory/pages';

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
});

function RouteComponent() {
  return <OrganizationsPage />;
}
