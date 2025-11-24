import { createFileRoute } from '@tanstack/react-router';

import { Heading } from '@/components';

export const Route = createFileRoute('/_authenticated/fulfillment/b2b-orders')({
  component: RouteComponent,
});

function RouteComponent() {
  return <Heading level={3}> Hello from b2b orders! </Heading>;
}
