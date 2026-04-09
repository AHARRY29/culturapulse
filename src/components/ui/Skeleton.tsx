import React from 'react';
import { clsx } from 'clsx';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export function Skeleton({
  width,
  height,
  rounded = 'md',
  className,
  style,
  ...props
}: SkeletonProps) {
  const roundedClasses = {
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  };

  return (
    <div
      aria-hidden="true"
      className={clsx(
        'animate-pulse bg-white/10',
        roundedClasses[rounded],
        className
      )}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        ...style,
      }}
      {...props}
    />
  );
}

// Skeleton pré-composé pour une carte post social
export function PostSkeleton() {
  return (
    <div className="bg-white/5 rounded-2xl p-4 space-y-3 border border-white/10">
      <div className="flex items-center gap-3">
        <Skeleton width={40} height={40} rounded="full" />
        <div className="flex-1 space-y-2">
          <Skeleton height={14} width="40%" />
          <Skeleton height={11} width="25%" />
        </div>
      </div>
      <Skeleton height={14} />
      <Skeleton height={14} width="85%" />
      <Skeleton height={14} width="60%" />
      <div className="flex gap-4 pt-1">
        <Skeleton height={24} width={60} />
        <Skeleton height={24} width={60} />
      </div>
    </div>
  );
}

// Skeleton pour une carte event
export function EventSkeleton() {
  return (
    <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/10">
      <Skeleton height={180} className="rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton height={18} width="70%" />
        <Skeleton height={13} width="50%" />
        <div className="flex gap-2 pt-1">
          <Skeleton height={26} width={80} rounded="full" />
          <Skeleton height={26} width={60} rounded="full" />
        </div>
      </div>
    </div>
  );
}
