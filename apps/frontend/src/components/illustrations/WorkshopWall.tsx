import { cn } from "@/lib/cn";

/** Hand tools hanging on pegs above a shelf of jars. Left side of the scene. */
export function ToolWall({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 560" className={className} aria-hidden="true">
      {/* Soft shadows the tools cast on the board */}
      <g transform="translate(9 11)" opacity=".28" fill="#031a14" stroke="none">
        <HammerShape flat />
        <SpannerShape flat />
        <SawShape flat />
      </g>
      <HammerShape />
      <SpannerShape />
      <SawShape />
      {[[96, 62], [212, 54], [330, 62], [404, 74]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="7" fill="var(--color-steel)" />
          <circle cx={x - 2} cy={y - 2} r="2.5" fill="#fff" />
        </g>
      ))}

      {/* Shelf */}
      <rect x="16" y="446" width="440" height="20" rx="4" fill="var(--color-wood)" />
      <rect x="16" y="462" width="440" height="9" rx="4" fill="var(--color-wood-dark)" />
      <path d="M70 471v44l38-44ZM402 471v44l-38-44Z" fill="var(--color-ink)" />
      <Jar x={48} fill="var(--color-marigold)" />
      <Jar x={134} fill="var(--color-sky)" tall />
      <Jar x={220} fill="var(--color-rose)" />
      <Plant />
    </svg>
  );
}

type ShapeProps = { flat?: boolean };

function HammerShape({ flat }: ShapeProps) {
  return (
    <g>
      <rect x="86" y="96" width="21" height="210" rx="9" fill={flat ? undefined : "var(--color-wood)"} />
      {!flat && <rect x="86" y="218" width="21" height="88" rx="9" fill="var(--color-tomato)" />}
      <path d="M52 62h62c20 0 34 9 42 30-16-8-28-6-38 8H52a8 8 0 0 1-8-8V70a8 8 0 0 1 8-8Z" fill={flat ? undefined : "var(--color-steel)"} />
      {!flat && <path d="M44 84h80l-6 16H52a8 8 0 0 1-8-8Z" fill="#8fa5a1" />}
    </g>
  );
}

function SpannerShape({ flat }: ShapeProps) {
  return (
    <g>
      <path
        d="M194 38v36l18 12 18-12V38a42 42 0 0 1 2 74v146a38 38 0 1 1-40 0V112a42 42 0 0 1 2-74Z"
        fill={flat ? undefined : "var(--color-steel)"}
      />
      {!flat && (
        <>
          <circle cx="212" cy="290" r="17" fill="var(--color-board)" />
          <rect x="205" y="124" width="14" height="122" rx="7" fill="#8fa5a1" />
        </>
      )}
    </g>
  );
}

function SawShape({ flat }: ShapeProps) {
  return (
    <g>
      <path
        d="M312 166 332 404h24l-3-12 9-5-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6-5-9 9-6 10-24Z"
        fill={flat ? undefined : "var(--color-steel)"}
      />
      <path
        d="M306 52h104a14 14 0 0 1 14 16l-12 92a16 16 0 0 1-16 14h-74a16 16 0 0 1-16-14l-14-92a14 14 0 0 1 14-16Zm24 32 7 54h48l7-54Z"
        fillRule="evenodd"
        fill={flat ? undefined : "var(--color-marigold)"}
      />
    </g>
  );
}

function Jar({ x, fill, tall }: { x: number; fill: string; tall?: boolean }) {
  const top = tall ? 346 : 368;
  return (
    <g>
      <rect x={x} y={top + 12} width="66" height={434 - top} rx="12" fill="#d9efe6" opacity=".32" />
      <path d={`M${x + 5} 404q14-12 28-3t28-3v30a13 13 0 0 1-13 13H${x + 18}a13 13 0 0 1-13-13Z`} fill={fill} />
      <g stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" opacity=".35">
        <path d={`M${x + 16} 418l8 6m8-10 9 3m-2 12 9-5`} />
      </g>
      <rect x={x + 9} y={top + 22} width="6" height="36" rx="3" fill="#fff" opacity=".5" />
      <rect x={x - 3} y={top} width="72" height="16" rx="5" fill="var(--color-shell)" />
    </g>
  );
}

function Plant() {
  return (
    <g>
      <g fill="var(--color-mint)">
        <path d="M368 404c-34-10-50-38-42-66 28 8 44 34 42 66Z" />
        <path d="M368 404c-8-40 8-76 36-90 14 34 2 72-36 90Z" fill="#45b683" />
        <path d="M370 406c8-32 34-50 64-46-4 30-30 48-64 46Z" />
      </g>
      <path d="M330 396h78l-9 42a10 10 0 0 1-10 8h-40a10 10 0 0 1-10-8Z" fill="var(--color-tomato)" />
      <rect x="324" y="390" width="90" height="16" rx="6" fill="#c8401f" />
    </g>
  );
}

/** A clamp lamp over a pinned blueprint. Right side of the scene. */
export function LampWall({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 560" className={cn("overflow-visible", className)} aria-hidden="true">
      <defs>
        <linearGradient id="lamp-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <Blueprint />
      <CableCoil />
      <path d="M62 236-120 560h330L150 196Z" fill="url(#lamp-beam)" />
      <g fill="none" strokeLinecap="round">
        <path d="M424 560 384 330 150 150" stroke="var(--color-ink)" strokeWidth="16" strokeLinejoin="round" />
        <path d="M424 560 384 330 150 150" stroke="var(--color-tomato)" strokeWidth="8" strokeLinejoin="round" />
      </g>
      <circle cx="384" cy="330" r="17" fill="var(--color-marigold)" />
      <circle cx="384" cy="330" r="6" fill="var(--color-ink)" />
      <g transform="rotate(27 130 160)">
        <ellipse cx="128" cy="222" rx="54" ry="15" fill="#fff3c9" />
        <path d="M104 112h48a10 10 0 0 1 10 9l4 27c20 16 30 38 32 72a70 16 0 0 1-140 0c2-34 12-56 32-72l4-27a10 10 0 0 1 10-9Z" fill="var(--color-tomato)" />
        <path d="M154 112c8 0 12 30 12 36 20 16 30 38 32 72 0 6-14 12-34 14 4-44-10-90-10-122Z" fill="#c8401f" />
        <ellipse cx="128" cy="222" rx="56" ry="12" fill="#fff3c9" />
      </g>
    </svg>
  );
}

function Blueprint() {
  return (
    <g transform="rotate(4 330 180)">
      <rect x="230" y="58" width="208" height="250" rx="4" fill="#031a14" opacity=".28" />
      <rect x="222" y="48" width="208" height="250" rx="4" fill="#2c6fb4" />
      <g stroke="#fff" strokeOpacity=".16" strokeWidth="1.5">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={`v${i}`} d={`M${222 + i * 26} 48v250`} />
        ))}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <path key={`h${i}`} d={`M222 ${48 + i * 25}h208`} />
        ))}
      </g>
      <g fill="none" stroke="#eaf5ff" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <rect x="290" y="90" width="72" height="48" rx="13" />
        <rect x="282" y="146" width="88" height="74" rx="13" />
        <path d="M308 108v12M344 108v12M294 162h64v42h-64zM310 162v42M326 162v42M342 162v42" />
        <path d="M250 146v74m-5-74h10m-10 74h10M282 242h88m-88-5v10m88-10v10" strokeWidth="2.5" />
        <path d="M296 268h60" strokeWidth="2.5" strokeDasharray="6 7" />
      </g>
      <circle cx="326" cy="58" r="8" fill="var(--color-tomato)" />
    </g>
  );
}

function CableCoil() {
  return (
    <g fill="none" stroke="var(--color-marigold)" strokeWidth="9" strokeLinecap="round">
      <ellipse cx="282" cy="420" rx="46" ry="52" />
      <ellipse cx="288" cy="424" rx="38" ry="54" stroke="#d99a14" />
      <ellipse cx="278" cy="428" rx="42" ry="50" />
      <circle cx="282" cy="366" r="7" fill="var(--color-steel)" stroke="none" />
    </g>
  );
}
