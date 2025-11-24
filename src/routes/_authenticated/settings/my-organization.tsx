import { createFileRoute } from '@tanstack/react-router';

import { Heading } from '@/components';

export const Route = createFileRoute(
  '/_authenticated/settings/my-organization'
)({
  component: RouteComponent,
});

function RouteComponent() {
  return <Heading level={3}> Hello from my organization! </Heading>;
}
