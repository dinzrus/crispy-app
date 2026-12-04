import { resolveAssetUrl } from '@nocobase/app-client';
import type { ComponentPropsWithoutRef, ReactElement } from 'react';
import { cn } from 'cn';

/**
 * The restaurant's badge inside a progress ring. The ring, not the mark, conveys progress: the artwork stays still so
 * it remains recognizable at every size, including the 16px one inside a submit button.
 */
export function BrandLoadingMark({
  className,
  ...props
}: ComponentPropsWithoutRef<'svg'>): ReactElement {
  return (
    <svg
      aria-hidden='true'
      focusable='false'
      viewBox='0 0 64 64'
      className={cn('size-12 shrink-0 text-primary', className)}
      fill='none'
      {...props}
    >
      <circle
        cx='32'
        cy='32'
        r='30'
        stroke='currentColor'
        strokeWidth='2'
        opacity='.12'
      />
      <g className='origin-center motion-safe:animate-spin'>
        <path
          d='M32 2a30 30 0 0 1 30 30'
          stroke='currentColor'
          strokeWidth='3'
          strokeLinecap='round'
        />
      </g>
      <image
        href={resolveAssetUrl('/assets/logo-mark.png')}
        x='8'
        y='8'
        width='48'
        height='48'
      />
    </svg>
  );
}
