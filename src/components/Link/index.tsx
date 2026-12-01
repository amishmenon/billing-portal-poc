/**
 * Row links are plain anchors. This portal does not use Next.js, Remix, or Inertia.
 */
import * as Headless from '@headlessui/react';
import { forwardRef } from 'react';

/**
 * Types
 */
type LinkProps = { href: string } & React.ComponentPropsWithoutRef<'a'>;

/**
 * Component
 */
export const Link = forwardRef(function Link(props: LinkProps, ref: React.ForwardedRef<HTMLAnchorElement>) {
  return (
    <Headless.DataInteractive>
      <a {...props} ref={ref} />
    </Headless.DataInteractive>
  );
});
