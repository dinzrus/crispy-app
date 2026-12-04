import { resolveAssetUrl } from '@nocobase/app-client';
import type { ReactElement } from 'react';
import { cn } from 'cn';

/** Decorative brand artwork for the page background; hidden from assistive technology. */
export function BrandWatermark({
  className,
}: {
  readonly className?: string;
}): ReactElement {
  return (
    <img
      aria-hidden='true'
      alt=''
      src={resolveAssetUrl('/assets/logo-mark.png')}
      className={cn(
        'pointer-events-none absolute top-0 right-4 w-48 opacity-[0.05] select-none sm:right-8 sm:w-64',
        className,
      )}
    />
  );
}
