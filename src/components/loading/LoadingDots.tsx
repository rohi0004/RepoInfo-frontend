export function LoadingDots({ label }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-1.5">
      {label && <span className="text-xs text-text-secondary">{label}</span>}
      <span className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-text-tertiary"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </span>
    </div>
  );
}
