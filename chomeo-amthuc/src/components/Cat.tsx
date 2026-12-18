import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

type Expr = "skeptical" | "shock" | "eat" | "meh" | "talk";

export const Cat: React.FC<{
  expr?: Expr;
  blink?: boolean;
  look?: number;
}> = ({ expr = "skeptical", blink = true, look = 0 }) => {
  const frame = useCurrentFrame();

  const blinkPhase = frame % 82;
  let eyeOpen = blink && blinkPhase > 4 ? 1 : blink ? 0.12 : 1;
  if (expr === "skeptical" || expr === "meh") eyeOpen = Math.min(eyeOpen, 0.55); // lim dim nghi ngo
  if (expr === "shock") eyeOpen = 1.25;

  const talk = Math.abs(Math.sin(frame * 0.6));
  const mouthOpen =
    expr === "talk" ? 3 + talk * 14 : expr === "shock" ? 22 : expr === "eat" ? 10 : 0;

  const pupilX = look * 5;
  const browY = expr === "skeptical" ? -8 : expr === "shock" ? -16 : 0;

  return (
    <svg viewBox="0 0 300 360" width="100%" height="100%" style={{ overflow: "visible" }}>
      <ellipse cx="150" cy="346" rx="88" ry="13" fill="rgba(0,0,0,0.28)" />

      {/* than */}
      <path
        d="M78 332 Q76 236 150 230 Q224 236 222 332 Q196 348 150 348 Q104 348 78 332 Z"
        fill={COLORS.catBody}
        stroke={COLORS.catBodyDark}
        strokeWidth="4"
      />
      <path d="M114 332 Q150 304 186 332 Q150 348 114 332 Z" fill={COLORS.catBelly} />

      {/* khan an quy toc quanh co */}
      <path d="M118 236 Q150 250 182 236 L176 252 Q150 262 124 252 Z" fill={COLORS.pink} />

      {/* tai meo nhon */}
      <path d="M92 70 L72 150 L132 118 Z" fill={COLORS.catBody} stroke={COLORS.catBodyDark} strokeWidth="4" />
      <path d="M208 70 L228 150 L168 118 Z" fill={COLORS.catBody} stroke={COLORS.catBodyDark} strokeWidth="4" />
      <path d="M96 86 L84 140 L124 120 Z" fill={COLORS.pink} />
      <path d="M204 86 L216 140 L176 120 Z" fill={COLORS.pink} />

      {/* dau */}
      <ellipse cx="150" cy="150" rx="94" ry="82" fill={COLORS.catBody} stroke={COLORS.catBodyDark} strokeWidth="4" />
      <ellipse cx="150" cy="168" rx="58" ry="46" fill={COLORS.catBelly} />

      {/* long may nghi ngo */}
      <path
        d={`M98 ${120 + browY} q22 -10 40 2`}
        fill="none"
        stroke={COLORS.catBodyDark}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d={`M162 ${122 + browY} q20 -12 42 -2`}
        fill="none"
        stroke={COLORS.catBodyDark}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* mat */}
      <g>
        <ellipse cx="120" cy="150" rx="18" ry={18 * eyeOpen} fill="#fff" stroke="#2c3240" strokeWidth="2" />
        <ellipse cx={120 + pupilX} cy="152" rx={5} ry={9 * (eyeOpen > 0.25 ? 1 : 0)} fill="#1c2230" />
        <ellipse cx="180" cy="150" rx="18" ry={18 * eyeOpen} fill="#fff" stroke="#2c3240" strokeWidth="2" />
        <ellipse cx={180 + pupilX} cy="152" rx={5} ry={9 * (eyeOpen > 0.25 ? 1 : 0)} fill="#1c2230" />
      </g>

      {/* mui */}
      <path d="M142 176 h16 l-8 10 Z" fill={COLORS.pink} stroke="#b56" strokeWidth="1.5" />

      {/* rau */}
      <g stroke="#cfd6e2" strokeWidth="2.5" strokeLinecap="round">
        <line x1="96" y1="182" x2="48" y2="172" />
        <line x1="96" y1="190" x2="46" y2="194" />
        <line x1="204" y1="182" x2="252" y2="172" />
        <line x1="204" y1="190" x2="254" y2="194" />
      </g>

      {/* mieng */}
      {mouthOpen > 1 ? (
        <ellipse cx="150" cy={196 + mouthOpen / 2} rx={14} ry={mouthOpen} fill="#7a1f2b" stroke="#2c3240" strokeWidth="3" />
      ) : (
        <path
          d={expr === "meh" ? "M128 202 q22 -6 44 0" : "M126 200 q24 10 48 0"}
          fill="none"
          stroke="#2c3240"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};
