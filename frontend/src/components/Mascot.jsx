import React from "react";
import "./mascot.css";

const CONFIG = {
  idle: { eyes: "open", mouth: "smile", brows: "normal", armL: 8, armR: -8 },
  greeting: { eyes: "open", mouth: "big", brows: "up", armL: 8, armR: -145, armRAnim: "m-wave" },
  happy: { eyes: "happy", mouth: "big", brows: "up", armL: 140, armR: -140, jump: "m-jump-happy", fx: "sparkles" },
  correct: { eyes: "happy", mouth: "big", brows: "up", armL: 30, armR: -120, jump: "m-jump-small", fx: "sparkles", thumb: true },
  wrong: { eyes: "open", mouth: "worried", brows: "worried", armL: 24, armR: -24, look: [-2, 3], tilt: "m-tilt-wrong", fx: "sweat" },
  thinking: { eyes: "open", mouth: "flat", brows: "think", armL: -125, armR: -8, look: [4, -4], tilt: "m-tilt-think", fx: "bubble" },
  learning: { eyes: "open", mouth: "smile", brows: "normal", armL: -42, armR: 42, look: [0, 4], fx: "book" },
  celebrating: { eyes: "happy", mouth: "big", brows: "up", armL: 155, armR: -155, armLAnim: "m-cheer", armRAnim: "m-cheer", jump: "m-jump-big", fx: "confetti" },
  levelup: { eyes: "happy", mouth: "big", brows: "up", armL: 160, armR: -160, armLAnim: "m-cheer", armRAnim: "m-cheer", jump: "m-jump-level", fx: "levelup" },
  sleeping: { eyes: "closed", mouth: "sleep", brows: "calm", armL: 8, armR: -8, sleep: true, fx: "zzz" },
  pointing: { eyes: "open", mouth: "smile", brows: "up", armL: 8, armR: -72, look: [4, 0], pointing: true },
  encouraging: { eyes: "open", mouth: "smile", brows: "up", armL: 40, armR: -140, armRAnim: "m-wave-soft", armLAnim: "m-cheer", fx: "heart" },
};

export const MASCOT_STATES = Object.keys(CONFIG);

const GREEN = "#16A36A";
const NAVY = "#172B4D";
const YELLOW = "#FFC857";
const SKIN = "#FFE6D5";
const SKIN_SHADE = "#F4C9B2";
const HIJAB = "#BDE6D0";
const HIJAB_DARK = "#8FCDB0";
const HIJAB_LIGHT = "#E6F7EE";
const DRESS = "#FFE3A3";
const DRESS_DARK = "#F2C76B";
const FRAME = "#3E5C8E";
const HAIR_BROW = "#8A6A55";
const LIP = "#D9627A";
const EYE_Y = 92;

const BROWS = {
  normal: ["M74 73 Q83 68 92 72", "M108 72 Q117 68 126 73"],
  up: ["M74 70 Q83 63 92 69", "M108 69 Q117 63 126 70"],
  worried: ["M74 74 L92 67", "M108 67 L126 74"],
  think: ["M74 73 Q83 70 92 73", "M108 66 Q117 60 126 66"],
  calm: ["M74 74 Q83 72 92 74", "M108 74 Q117 72 126 74"],
};

const CONFETTI_COLORS = [GREEN, YELLOW, "#38BDF8", "#F472B6", NAVY];
const CONFETTI_POS = [[-60, -70], [60, -80], [-30, -90], [30, -95], [-80, -30], [80, -40], [0, -100], [-45, -55], [50, -60]];
const SPARKLE_STARS = [[30, 70, 1, 0], [172, 58, 1.2, 0.4], [162, 120, 0.8, 0.8], [38, 122, 0.9, 0.6]];
const LEVELUP_STARS = [[24, 50, 1.5, 0, YELLOW], [178, 44, 1.7, 0.3, YELLOW], [14, 130, 1.1, 0.6, YELLOW], [186, 134, 1.2, 0.9, "#fff"]];
const ZZZ_ITEMS = [["Z", 140, 62, 20, 0], ["z", 158, 44, 15, 0.8], ["z", 170, 30, 11, 1.6]];

function Star({ x, y, s = 1, delay = 0, color = YELLOW }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className="m-twinkle" style={{ animationDelay: `${delay}s` }} d="M0 -8 L2.4 -2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4 -2.4Z" fill={color} />
    </g>
  );
}

function Arm({ x, angle, anim, wave, children }) {
  return (
    <g transform={`translate(${x} 152)`}>
      <g className={`m-arm ${anim || ""}`} style={{ "--a": `${angle}deg`, "--w": wave }}>
        <line x1="0" y1="0" x2="0" y2="36" stroke={DRESS} strokeWidth="14" strokeLinecap="round" />
        <line x1="-5.5" y1="8" x2="-5.5" y2="32" stroke={DRESS_DARK} strokeWidth="2" strokeLinecap="round" opacity=".5" />
        <circle cx="0" cy="43" r="8.5" fill={SKIN} />
        {children}
      </g>
    </g>
  );
}

function Eyes({ mode, look: [lx, ly] }) {
  return (
    <g>
      {[83, 117].map((cx) => {
        const dir = cx < 100 ? -1 : 1;
        if (mode === "happy") {
          return <path key={cx} d={`M${cx - 8.5} ${EYE_Y + 3} Q${cx} ${EYE_Y - 12} ${cx + 8.5} ${EYE_Y + 3}`} stroke="#2B1A12" strokeWidth="3.6" strokeLinecap="round" fill="none" />;
        }
        if (mode === "closed") {
          return (
            <g key={cx} stroke="#2B1A12" strokeLinecap="round" fill="none">
              <path d={`M${cx - 8.5} ${EYE_Y} Q${cx} ${EYE_Y + 7} ${cx + 8.5} ${EYE_Y}`} strokeWidth="3.4" />
              <path d={`M${cx + dir * 8} ${EYE_Y + 1} l${dir * 3} 2`} strokeWidth="2" />
            </g>
          );
        }
        return (
          <g key={cx}>
            <g className="m-eye-open">
              <ellipse cx={cx} cy={EYE_Y} rx="9.5" ry="11" fill="#fff" />
              <g className="m-pupil" style={{ transform: `translate(${lx}px, ${ly}px)` }}>
                <circle cx={cx} cy={EYE_Y + 0.5} r="7.2" fill="#6B4429" />
                <circle cx={cx} cy={EYE_Y + 0.5} r="3.7" fill="#2B1A12" />
                <circle cx={cx + 2.6} cy={EYE_Y - 3} r="2.6" fill="#fff" />
                <circle cx={cx - 2.4} cy={EYE_Y + 3.2} r="1.2" fill="#fff" opacity=".85" />
              </g>
            </g>
            <path d={`M${cx - 10} ${EYE_Y - 4} Q${cx} ${EYE_Y - 15} ${cx + 10} ${EYE_Y - 4}`} stroke="#2B1A12" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d={`M${cx + dir * 10} ${EYE_Y - 4} l${dir * 3.5} -2.5`} stroke="#2B1A12" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
}

function Mouth({ mode }) {
  if (mode === "big") {
    return (
      <g>
        <path d="M87 108 Q100 130 113 108 Z" fill="#8E2F46" stroke="#8E2F46" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M90 108.5 Q100 113 110 108.5 L109 112 Q100 116 91 112Z" fill="#fff" />
        <path d="M93 120 Q100 115 107 120 Q100 127 93 120Z" fill="#FF8FA3" />
      </g>
    );
  }
  if (mode === "worried") return <path d="M92 118 Q96 112 100 115 T108 115" stroke={LIP} strokeWidth="3.2" strokeLinecap="round" fill="none" />;
  if (mode === "flat") return <path d="M93 115 Q101 113 108 111" stroke={LIP} strokeWidth="3.2" strokeLinecap="round" fill="none" />;
  if (mode === "sleep") return <ellipse className="m-mouth-sleep" cx="100" cy="114" rx="3.8" ry="3.2" fill={LIP} />;
  return <path d="M90 110 Q100 122 110 110" stroke={LIP} strokeWidth="3.4" strokeLinecap="round" fill="none" />;
}

function Effects({ kind }) {
  if (kind === "sparkles") {
    return <g>{SPARKLE_STARS.map(([x, y, s, d], i) => <Star key={i} x={x} y={y} s={s} delay={d} />)}</g>;
  }
  if (kind === "confetti") {
    return (
      <g>
        {CONFETTI_POS.map(([x, y], i) => (
          <rect key={i} className="m-confetti" x={96 + (i % 3) * 4} y="60" width="7" height="10" rx="1.5" fill={CONFETTI_COLORS[i % CONFETTI_COLORS.length]} style={{ "--x": `${x}px`, "--y": `${y}px`, animationDelay: `${i * 0.12}s` }} />
        ))}
        <Star x={26} y={60} delay={0.2} />
        <Star x={176} y={64} s={1.2} delay={0.5} />
      </g>
    );
  }
  if (kind === "levelup") {
    return (
      <g>
        <circle className="m-ring-pulse" cx="100" cy="120" r="80" fill="none" stroke={YELLOW} strokeWidth="4" />
        <g className="m-ring"><circle cx="100" cy="120" r="92" fill="none" stroke={YELLOW} strokeWidth="2.5" strokeDasharray="4 12" strokeLinecap="round" /></g>
        {LEVELUP_STARS.map(([x, y, s, d, color], i) => <Star key={i} x={x} y={y} s={s} delay={d} color={color} />)}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${30 + i * 60} 150)`}>
            <path className="m-rise" d="M0 8 L8 -4 L16 8 Z" fill={GREEN} style={{ animationDelay: `${i * 0.35}s` }} />
          </g>
        ))}
      </g>
    );
  }
  if (kind === "sweat") return <path className="m-sweat" d="M146 62 Q152 72 146 78 Q140 72 146 62Z" fill="#7DD3FC" stroke="#38BDF8" strokeWidth="1.5" />;
  if (kind === "bubble") {
    return (
      <g>
        <circle className="m-bubble-dot" cx="150" cy="62" r="3.5" fill="#fff" stroke="#CBD5E1" />
        <circle className="m-bubble-dot" cx="158" cy="50" r="5.5" fill="#fff" stroke="#CBD5E1" style={{ animationDelay: ".2s" }} />
        <ellipse cx="172" cy="28" rx="24" ry="17" fill="#fff" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="172" y="36" textAnchor="middle" fontSize="22" fontWeight="800" fill={GREEN}>?</text>
      </g>
    );
  }
  if (kind === "zzz") {
    return (
      <g fill={NAVY} fontWeight="800" fontFamily="Inter, sans-serif">
        {ZZZ_ITEMS.map(([t, x, y, fs, d], i) => (
          <text key={i} className="m-float" x={x} y={y} fontSize={fs} style={d ? { animationDelay: `${d}s` } : undefined}>{t}</text>
        ))}
      </g>
    );
  }
  if (kind === "heart") {
    return (
      <g transform="translate(34 56)">
        <path className="m-heart" d="M0 4 C-10 -6 -6 -14 0 -8 C6 -14 10 -6 0 4Z" fill="#F43F5E" />
      </g>
    );
  }
  return null;
}

function Book() {
  return (
    <g transform="translate(100 189) rotate(-3)">
      <rect x="-30" y="-17" width="60" height="38" rx="5" fill={NAVY} />
      <rect x="-27" y="-14" width="26" height="31" rx="3" fill="#fff" />
      <rect x="1" y="-14" width="26" height="31" rx="3" fill="#F1F5F9" />
      <g stroke="#94A3B8" strokeWidth="2" strokeLinecap="round">
        <line x1="-23" y1="-6" x2="-6" y2="-6" />
        <line x1="-23" y1="0" x2="-6" y2="0" />
        <line x1="5" y1="-6" x2="22" y2="-6" />
      </g>
      <text x="14" y="10" textAnchor="middle" fontSize="9" fontWeight="800" fill={GREEN} fontFamily="monospace">{"</>"}</text>
      <rect className="m-page" x="1" y="-14" width="26" height="31" rx="3" fill="#fff" stroke="#E2E8F0" />
    </g>
  );
}

export default function Mascot({ state = "idle", size = 140, direction = "right", className = "", label }) {
  const c = CONFIG[state] || CONFIG.idle;
  const look = c.look || [0, 0];
  const flip = direction === "left" && state === "pointing";

  return (
    <svg
      className={`mascot ms-${state} ${className}`}
      viewBox="0 0 200 232"
      width={size}
      height={(size * 232) / 200}
      role="img"
      aria-label={label || `Pip the Python teacher mascot, ${state}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <ellipse className={`m-shadow ${c.jump ? "m-shadow-jump" : ""}`} cx="100" cy="226" rx="40" ry="5" fill={NAVY} opacity=".14" />
      {c.fx === "levelup" && <Effects kind="levelup" />}

      <g className={c.jump || ""}>
        <g className={c.tilt || ""} style={{ transformOrigin: "100px 220px" }}>
          <g className={c.sleep ? "m-sleep-breathe" : "m-body"}>
            <rect x="78" y="204" width="9" height="12" rx="4" fill={SKIN} />
            <rect x="113" y="204" width="9" height="12" rx="4" fill={SKIN} />
            <ellipse cx="81" cy="219" rx="11" ry="5.5" fill={FRAME} />
            <ellipse cx="119" cy="219" rx="11" ry="5.5" fill={FRAME} />
            <path d="M68 148 Q100 140 132 148 L152 208 Q100 218 48 208Z" fill={DRESS} />
            <path d="M48 208 Q100 218 152 208" stroke={DRESS_DARK} strokeWidth="5" fill="none" strokeLinecap="round" />
            <g stroke={DRESS_DARK} strokeWidth="2.5" strokeLinecap="round" opacity=".55">
              <path d="M80 190 Q78 200 74 208" />
              <path d="M120 190 Q122 200 126 208" />
            </g>
            <circle cx="132" cy="196" r="2.2" fill="#fff" opacity=".8" />
            <circle cx="140" cy="202" r="1.8" fill="#fff" opacity=".8" />
          </g>

          <g className={`m-head ${c.sleep ? "m-sleep-head" : ""}`} style={c.sleep ? { animation: "none" } : undefined}>
            <path d="M100 16 C146 16 158 56 156 94 C155 122 168 138 162 168 Q100 186 38 168 C32 138 45 122 44 94 C42 56 54 16 100 16Z" fill={HIJAB} />
            <g stroke={HIJAB_DARK} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".75">
              <path d="M54 134 Q62 152 56 170" />
              <path d="M146 134 Q138 152 144 170" />
              <path d="M74 148 Q76 162 72 176" />
              <path d="M126 148 Q124 162 128 176" />
            </g>
            <path d="M68 30 Q100 18 132 30" stroke={HIJAB_LIGHT} strokeWidth="5" strokeLinecap="round" fill="none" opacity=".9" />
            <path d="M44 100 Q38 124 52 138" stroke={HIJAB_LIGHT} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".6" />

            <ellipse cx="100" cy="90" rx="41" ry="43" fill={HIJAB_DARK} />
            <ellipse cx="100" cy="90" rx="38" ry="40.5" fill={SKIN} />
            <path d="M61 78 Q100 32 139 78 Q142 36 100 33 Q58 36 61 78Z" fill={HIJAB} />
            <path d="M61 78 Q100 32 139 78" stroke={HIJAB_LIGHT} strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="100" cy="90" rx="38.5" ry="41" fill="none" stroke={HIJAB_LIGHT} strokeWidth="2.5" opacity=".9" />
            <path d="M68 114 Q100 138 132 114" stroke={SKIN_SHADE} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />

            <g stroke={HAIR_BROW} strokeWidth="3" strokeLinecap="round" fill="none">
              {BROWS[c.brows].map((d, i) => <path key={i} d={d} />)}
            </g>

            <g fill="#fff" fillOpacity=".22" stroke={FRAME} strokeWidth="3">
              <circle cx="83" cy={EYE_Y} r="15.5" />
              <circle cx="117" cy={EYE_Y} r="15.5" />
            </g>
            <path d="M98 90 Q100 86 102 90" stroke={FRAME} strokeWidth="2.8" fill="none" strokeLinecap="round" />
            {[71, 105].map((x) => <path key={x} d={`M${x} 83 Q${x + 3} 79 ${x + 7} 78`} stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".85" />)}
            {[67.5, 132.5].map((cx) => <circle key={cx} cx={cx} cy="86" r="2.4" fill={YELLOW} />)}

            <Eyes mode={c.eyes} look={look} />

            <path d="M98 104 Q100 107 102 104" stroke="#E2A98F" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            {[71, 129].map((cx) => <ellipse key={cx} cx={cx} cy="108" rx="6.5" ry="4.5" fill="#FFB3C0" opacity=".6" />)}

            <Mouth mode={c.mouth} />

            <g transform="translate(100 160)">
              <circle r="10" fill={YELLOW} stroke="#E0A830" strokeWidth="1.5" />
              <text y="3.6" textAnchor="middle" fontSize="10" fontWeight="800" fill={NAVY} fontFamily="Inter, sans-serif">Py</text>
            </g>
          </g>

          <Arm x={64} angle={c.armL} anim={c.armLAnim} wave={c.armLAnim === "m-cheer" ? "-14deg" : "-26deg"} />
          <Arm x={136} angle={c.armR} anim={c.pointing ? "m-point" : c.armRAnim} wave={c.armRAnim === "m-cheer" || c.armRAnim === "m-wave-soft" ? "14deg" : "26deg"}>
            {c.thumb && (
              <g transform="translate(0 43) rotate(120)">
                <circle r="10" fill={SKIN} />
                <rect x="-3.8" y="-21" width="7.6" height="14" rx="3.8" fill={SKIN} />
              </g>
            )}
            {c.pointing && <line x1="0" y1="47" x2="0" y2="60" stroke={SKIN} strokeWidth="6.5" strokeLinecap="round" />}
          </Arm>

          {c.fx === "book" && <Book />}
        </g>
      </g>

      {c.fx && c.fx !== "levelup" && c.fx !== "book" && <Effects kind={c.fx} />}
    </svg>
  );
}
