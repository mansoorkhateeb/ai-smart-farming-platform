'use client';

import { cn } from '@/lib/utils';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%]',
        className
      )}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-700/50 bg-gray-800/50 p-6">
      <Skeleton className="h-6 w-3/4 mb-4" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-5/6 mb-4" />
      <Skeleton className="h-10 w-full" />
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="rounded-xl border border-gray-700/50 bg-gray-800/50 p-4">
      <Skeleton className="h-4 w-1/2 mb-2" />
      <Skeleton className="h-8 w-3/4" />
    </div>
  );
}
