import { parts } from "@/content/parts";
import type { PartId } from "@/content/types";

type RobotProps = {
  /** Parts currently plugged into the chest. */
  installed: ReadonlySet<PartId>;
  className?: string;
};

const SLOT = { x: 205, y: 300, width: 40, height: 148, gap: 8 };

/**
 * The OpenBot robot, sitting down and holding its own lid.
 * The eyes look towards --look-x and --look-y (-1 to 1) when a parent sets them.
 */
export function Robot({ installed, className }: RobotProps) {
  const awake = installed.size > 0;
  const delighted = installed.size === parts.length;

  return (
    <svg
      viewBox="0 0 640 580"
      className={className}
      role="img"
      aria-label={`A robot with its chest open and ${installed.size} of ${parts.length} parts plugged in`}
    >
      <Lid />
      <ScrewdriverArm />

      {/* Antenna and carry handle */}
      <path d="M424 74 462 22" stroke="var(--color-ink)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="464" cy="20" r="13" fill={awake ? "var(--color-marigold)" : "var(--color-steel)"} />
      <path d="M262 66V50a20 20 0 0 1 20-20h76a20 20 0 0 1 20 20v16" fill="none" stroke="var(--color-tomato)" strokeWidth="15" />

      {/* Head */}
      <rect x="294" y="222" width="52" height="40" fill="var(--color-ink)" />
      <path d="M294 236h52M294 248h52" stroke="var(--color-steel)" strokeWidth="4" />
      <rect x="164" y="118" width="34" height="58" rx="10" fill="var(--color-tomato)" />
      <path d="M172 130v34M180 130v34" stroke="#c8401f" strokeWidth="4" strokeLinecap="round" />
      <circle cx="450" cy="147" r="26" fill="var(--color-steel)" />
      <circle cx="453" cy="147" r="12" fill="var(--color-ink)" />
      <rect x="186" y="58" width="268" height="174" rx="46" fill="var(--color-shell-dim)" />
      <path d="M186 104a46 46 0 0 1 46-46h176a46 46 0 0 1 46 46v70a46 46 0 0 1-46 46H244a58 58 0 0 1-58-58Z" fill="var(--color-shell)" />
      <rect x="212" y="84" width="216" height="116" rx="30" fill="var(--color-ink)" />
      <path d="M240 84h66l-54 116h-10a30 30 0 0 1-30-30v-56a30 30 0 0 1 28-30Z" fill="#fff" opacity=".05" />
      <Face awake={awake} delighted={delighted} />

      {/* Body */}
      <rect x="158" y="254" width="324" height="262" rx="42" fill="var(--color-shell-dim)" />
      <path d="M158 296a42 42 0 0 1 42-42h240a42 42 0 0 1 42 42v162a42 42 0 0 1-42 42H216a58 58 0 0 1-58-58Z" fill="var(--color-shell)" />
      <rect x="188" y="280" width="264" height="188" rx="20" fill="var(--color-shell-dim)" />
      <rect x="194" y="286" width="252" height="176" rx="15" fill="var(--color-ink)" />
      {[[175, 276], [465, 276], [175, 472], [465, 472]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill="#a8996f" />
      ))}

      {parts.map((part, index) => (
        <ChestSlot
          key={part.id}
          x={SLOT.x + index * (SLOT.width + SLOT.gap) - 1}
          color={part.color}
          icon={part.icon}
          filled={installed.has(part.id)}
        />
      ))}

      <Foot x={176} />
      <Foot x={352} />
    </svg>
  );
}

function Face({ awake, delighted }: { awake: boolean; delighted: boolean }) {
  if (!awake) {
    return (
      <g stroke="var(--color-steel)" strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M262 142q14 10 28 0M350 142q14 10 28 0" />
        <path d="M311 172h18" strokeWidth="7" />
      </g>
    );
  }
  return (
    <g
      className="transition-transform duration-200 ease-out"
      style={{ transform: "translate(calc(var(--look-x, 0) * 11px), calc(var(--look-y, 0) * 8px))" }}
    >
      {delighted ? (
        <path d="M260 146q16-30 32 0M348 146q16-30 32 0" stroke="var(--color-mint)" strokeWidth="11" strokeLinecap="round" fill="none" />
      ) : (
        <g className="animate-blink" fill="var(--color-mint)" style={{ transformOrigin: "320px 134px" }}>
          <rect x="262" y="110" width="28" height="46" rx="14" />
          <rect x="350" y="110" width="28" height="46" rx="14" />
        </g>
      )}
      <path
        d={delighted ? "M302 158q18 24 36 0Z" : "M306 166q14 12 28 0"}
        stroke="var(--color-mint)"
        fill={delighted ? "var(--color-mint)" : "none"}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

type ChestSlotProps = {
  x: number;
  color: string;
  icon: (typeof parts)[number]["icon"];
  filled: boolean;
};

function ChestSlot({ x, color, icon: Icon, filled }: ChestSlotProps) {
  const { y, width, height } = SLOT;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx="7" fill="#123a30" />
      <path d={`M${x + 10} ${y + 10}v14m10-14v14m10-14v14`} stroke="var(--color-marigold)" strokeWidth="4" opacity=".65" />
      <circle cx={x + width / 2} cy={y + height - 16} r="4" fill={color} opacity=".7" />
      {filled && (
        <g className="animate-plug">
          <rect x={x} y={y} width={width} height={height} rx="7" fill={color} />
          <path d={`M${x + 9} ${y + 12}h22m-22 8h22m-22 8h22`} stroke="var(--color-ink)" strokeWidth="3.5" strokeLinecap="round" opacity=".28" />
          <rect x={x + 5} y={y + 46} width={width - 10} height="66" rx="5" fill="var(--color-paper)" />
          <Icon x={x + 9} y={y + 68} width={22} height={22} color="var(--color-ink)" strokeWidth={2.4} />
          <rect x={x + 13} y={y + height - 22} width="14" height="7" rx="3.5" fill="var(--color-ink)" opacity=".35" />
        </g>
      )}
    </g>
  );
}

function Foot({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y="484" width="112" height="86" rx="34" fill="#c8401f" />
      <rect x={x} y="480" width="112" height="82" rx="34" fill="var(--color-tomato)" />
      <rect x={x + 20} y="499" width="72" height="44" rx="18" fill="#c8401f" />
      <path d={`M${x + 38} 508v26m18-26v26m18-26v26`} stroke="var(--color-tomato)" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/** Ribbed hose arm: a dark tube with lighter rings drawn over it. */
function HoseArm({ d }: { d: string }) {
  return (
    <g fill="none" strokeLinecap="butt">
      <path d={d} stroke="var(--color-ink)" strokeWidth="32" strokeLinecap="round" />
      <path d={d} stroke="#3f6a5f" strokeWidth="24" strokeDasharray="7 7" />
    </g>
  );
}

function Lid() {
  return (
    <g>
      <HoseArm d="M176 312C112 306 76 344 84 404" />
      <g transform="rotate(-9 92 470)">
        <rect x="14" y="374" width="156" height="192" rx="26" fill="var(--color-shell-dim)" />
        <rect x="20" y="370" width="156" height="188" rx="26" fill="var(--color-shell)" />
        <rect x="38" y="390" width="120" height="148" rx="14" fill="none" stroke="var(--color-shell-dim)" strokeWidth="5" />
        {[[34, 385], [162, 385], [34, 543], [162, 543]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="var(--color-ink)" />
        ))}
        <rect x="56" y="446" width="84" height="34" rx="6" fill="var(--color-marigold)" transform="rotate(5 98 463)" />
        <text x="98" y="470" textAnchor="middle" fontFamily="var(--font-display)" fontSize="21" fill="var(--color-ink)" transform="rotate(5 98 463)">
          OPEN
        </text>
      </g>
      <rect x="58" y="378" width="56" height="20" rx="9" fill="var(--color-tomato)" />
      <path d="M56 398h60v16a12 12 0 0 1-22 7 12 12 0 0 1-18 0 12 12 0 0 1-20-7Z" fill="var(--color-shell)" stroke="#a8996f" strokeWidth="3.5" />
    </g>
  );
}

function ScrewdriverArm() {
  return (
    <g>
      <HoseArm d="M464 312C540 336 588 316 572 250" />
      <g className="animate-sway" style={{ transformOrigin: "568px 240px" }}>
        <path d="M557 62h16l-3 18v62h-10V80Z" fill="var(--color-steel)" />
        <rect x="552" y="138" width="26" height="14" rx="4" fill="var(--color-ink)" />
        <rect x="546" y="148" width="38" height="92" rx="15" fill="var(--color-marigold)" />
        <path d="M558 162v62M572 162v62" stroke="#d08f0c" strokeWidth="5" strokeLinecap="round" />
        <rect x="538" y="184" width="54" height="42" rx="17" fill="var(--color-shell)" stroke="var(--color-shell-dim)" strokeWidth="3" />
        <path d="M540 205h50" stroke="var(--color-shell-dim)" strokeWidth="4" />
        <rect x="540" y="230" width="58" height="20" rx="9" fill="var(--color-tomato)" />
      </g>
    </g>
  );
}
