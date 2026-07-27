import React from 'react';

export const ShimmerBar = ({ className = '' }) => (
  <div className={`relative overflow-hidden rounded-md bg-[#111118] ${className}`}>
    <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-[#1A1A24] to-transparent" />
  </div>
);

export const HeroSkeleton = () => (
  <div className="flex flex-col items-center justify-center space-y-6 pt-24 pb-16 text-center">
    <ShimmerBar className="h-28 w-28 rounded-2xl" />
    <ShimmerBar className="h-12 w-3/4 max-w-xl" />
    <ShimmerBar className="h-6 w-2/3 max-w-md" />
    <div className="flex gap-4 pt-4">
      <ShimmerBar className="h-12 w-36 rounded-full" />
      <ShimmerBar className="h-12 w-36 rounded-full" />
    </div>
  </div>
);

export const BentoSkeleton = () => (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
    <ShimmerBar className="h-80 md:col-span-2 rounded-2xl" />
    <ShimmerBar className="h-80 rounded-2xl" />
    <ShimmerBar className="h-64 rounded-2xl" />
    <ShimmerBar className="h-64 md:col-span-2 rounded-2xl" />
  </div>
);
