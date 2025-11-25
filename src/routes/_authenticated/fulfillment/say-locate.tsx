import { createFileRoute } from '@tanstack/react-router';

import { Heading } from '@/components';

export const Route = createFileRoute('/_authenticated/fulfillment/say-locate')({
  component: RouteComponent,
});

function RouteComponent() {
  return <Heading level={3}> Hello from say locate! </Heading>;
}
