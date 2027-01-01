/** A closed black box with a warranty sticker: the bot you can't open. */
export function SealedBox({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 300" className={className} role="img" aria-label="A sealed box held shut with bolts and tape">
      <ellipse cx="160" cy="278" rx="130" ry="12" fill="var(--color-ink)" opacity=".16" />
      <rect x="44" y="52" width="232" height="226" rx="30" fill="var(--color-ink)" />
      <rect x="44" y="52" width="232" height="210" rx="30" fill="#234a3f" />
      <rect x="64" y="72" width="192" height="170" rx="16" fill="none" stroke="var(--color-ink)" strokeWidth="5" />
      {[[64, 72], [256, 72], [64, 242], [256, 242], [160, 72], [160, 242]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="11" fill="var(--color-steel)" />
          <path d={`M${x - 5} ${y - 5}l10 10m0-10-10 10`} stroke="var(--color-ink)" strokeWidth="3" />
        </g>
      ))}
      <path d="M112 136h30M178 136h30M132 182q28-16 56 0" stroke="var(--color-steel)" strokeWidth="9" strokeLinecap="round" fill="none" />
      <g transform="rotate(-9 160 212)">
        <rect x="18" y="196" width="284" height="32" fill="var(--color-marigold)" />
        <path d="M30 228l20-32h22l-20 32Zm52 0 20-32h22l-20 32Zm52 0 20-32h22l-20 32Zm52 0 20-32h22l-20 32Zm52 0 20-32h22l-20 32Z" fill="var(--color-ink)" />
      </g>
    </svg>
  );
}
