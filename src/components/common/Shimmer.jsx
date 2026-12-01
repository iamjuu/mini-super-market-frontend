import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Skeleton placeholder block with a sweeping shimmer.
 * Size, shape and colour come from className (e.g. "h-4 w-24 rounded-full").
 */
export const Shimmer = ({ className, ...props }) => (
  <div aria-hidden="true" className={cn('shimmer rounded-md', className)} {...props} />
);

/** Product card skeleton matching the storefront / related-product card layout. */
export const ProductCardShimmer = ({ imageClassName = 'h-36', className }) => (
  <div
    className={cn(
      'bg-white rounded-2xl p-2.5 sm:p-3 border border-slate-200/90 shadow-2xs flex flex-col justify-between h-full',
      className
    )}
  >
    <div className="flex-1 flex flex-col">
      <Shimmer className={cn('rounded-xl w-full mb-2', imageClassName)} />
      <div className="flex items-center space-x-1 mb-1.5">
        <Shimmer className="h-3.5 w-16 rounded" />
        <Shimmer className="h-2.5 w-10 rounded" />
      </div>
      <Shimmer className="h-3 w-11/12 rounded mb-1" />
      <Shimmer className="h-3 w-2/3 rounded" />
    </div>
    <div className="pt-2 border-t border-slate-100 mt-2 flex items-center justify-end">
      <Shimmer className="h-6 w-14 rounded-lg" />
    </div>
  </div>
);

export default Shimmer;
