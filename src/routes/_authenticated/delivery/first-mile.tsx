import { createFileRoute } from '@tanstack/react-router';

import { Heading } from '@/components';

export const Route = createFileRoute('/_authenticated/delivery/first-mile')({
  component: RouteComponent,
});

function RouteComponent() {
  return <Heading level={3}> Hello from first mile! </Heading>;
}
