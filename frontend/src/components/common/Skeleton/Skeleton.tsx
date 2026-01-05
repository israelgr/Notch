import { CSSProperties } from 'react';
import styles from './Skeleton.module.scss';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';
export type SkeletonAnimation = 'pulse' | 'wave' | 'none';

export interface SkeletonProps {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  width?: string | number;
  height?: string | number;
  className?: string;
  style?: CSSProperties;
}

function Skeleton({
  variant = 'text',
  animation = 'pulse',
  width,
  height,
  className = '',
  style,
}: SkeletonProps) {
  const skeletonClasses = [
    styles.skeleton,
    styles[variant],
    styles[animation],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inlineStyles: CSSProperties = {
    ...style,
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  return (
    <div
      className={skeletonClasses}
      style={inlineStyles}
      aria-hidden="true"
      role="presentation"
    />
  );
}

export default Skeleton;
