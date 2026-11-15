export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-md bg-surface-border/50 dark:bg-surface-border/20 ${className || ''}`} />
  );
}
