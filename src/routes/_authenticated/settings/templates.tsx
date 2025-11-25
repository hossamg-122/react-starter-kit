import { createFileRoute } from '@tanstack/react-router';

import { Heading } from '@/components';

export const Route = createFileRoute('/_authenticated/settings/templates')({
  component: RouteComponent,
});

function RouteComponent() {
  return <Heading level={3}> Hello from templates! </Heading>;
}
