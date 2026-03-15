'use client';

import { AspectRatio as PrimitiveAspectRatio } from 'radix-ui';
import type { ComponentProps } from 'react';

export function AspectRatio({ ...props }: ComponentProps<typeof PrimitiveAspectRatio.Root>) {
  return <PrimitiveAspectRatio.Root data-slot='aspect-ratio' className='rounded-xl' {...props} />
}
