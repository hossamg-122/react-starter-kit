import { useNavigate, useSearch } from '@tanstack/react-router';

import { cleanEmptyParams } from '@/lib/cleanEmptyParams';

export function useFilters() {
  const navigate = useNavigate();
  const filters = useSearch({ strict: false });

  const setFilters = (partialFilters: Partial<typeof filters>) =>
    navigate({
      to: '.',
      search: (prev) => cleanEmptyParams({ ...prev, ...partialFilters }),
    });
  const resetFilters = () => navigate({ to: '.', search: {} });

  return { filters, setFilters, resetFilters };
}
