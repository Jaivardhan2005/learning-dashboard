'use client';

interface SkeletonTileProps {
  className?: string;
  colSpan?: string;
  rowSpan?: string;
}

export default function SkeletonTile({
  className = '',
  colSpan = '',
  rowSpan = '',
}: SkeletonTileProps) {
  return (
    <div className={`skeleton-tile ${colSpan} ${rowSpan} ${className}`}>
      <div className="skeleton-line skeleton-line--title" />
      <div className="skeleton-line skeleton-line--subtitle" />
      <div className="skeleton-line skeleton-line--bar" />
    </div>
  );
}
