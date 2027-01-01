/** The OpenBot mark: a bot's head with its lid popped open. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -6 48 52" className={className} aria-hidden="true">
      <rect x="7" y="3.5" width="34" height="9" rx="4.5" fill="var(--color-tomato, #ff6242)" transform="rotate(-14 7 12)" />
      <rect x="5" y="17" width="38" height="27" rx="10" fill="var(--color-marigold, #ffbd2e)" />
      <rect x="14" y="25" width="6" height="11" rx="3" fill="var(--color-ink, #0b241d)" />
      <rect x="28" y="25" width="6" height="11" rx="3" fill="var(--color-ink, #0b241d)" />
    </svg>
  );
}
