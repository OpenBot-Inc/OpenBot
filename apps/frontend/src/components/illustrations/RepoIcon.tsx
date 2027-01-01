/** A branching fork, used for links to the repository. */
export function RepoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="5" cy="4" r="2" />
      <circle cx="15" cy="4" r="2" />
      <circle cx="10" cy="16" r="2" />
      <path d="M5 6v1.5A2.5 2.5 0 0 0 7.5 10h5A2.5 2.5 0 0 0 15 7.5V6M10 10v4" />
    </svg>
  );
}
