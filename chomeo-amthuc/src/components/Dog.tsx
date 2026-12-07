import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../theme";

type Mouth = "smile" | "talk" | "proud" | "oh";

export const Dog: React.FC<{
  mouth?: Mouth;
  blink?: boolean;
  hat?: boolean;
  look?: number; // -1..1 huong nhin mat
}> = ({ mouth = "smile", blink = true, hat = true, look = 0 }) => {
  const frame = useCurrentFrame();

  // nhap nhay mat moi ~70 frame
  const blinkPhase = frame % 70;
  const eyeOpen = blink && blinkPhase > 4 ? 1 : blink ? 0.12 : 1;

  // mieng noi: dao dong khi talk
  const talk = Math.abs(Math.sin(frame * 0.6));
  const mouthOpen =
    mouth === "talk" ? 4 + talk * 16 : mouth === "oh" ? 20 : 0;

  const pupilX = look * 6;

  return (
    <svg viewBox="0 0 300 360" width="100%" height="100%" style={{ overflow: "visible" }}>
      {/* bong do */}
      <ellipse cx="150" cy="346" rx="92" ry="14" fill="rgba(0,0,0,0.28)" />

      {/* than */}
      <path
        d="M72 330 Q70 230 150 225 Q230 230 228 330 Q200 348 150 348 Q100 348 72 330 Z"
        fill={COLORS.dogBody}
        stroke={COLORS.dogBodyDark}
        strokeWidth="4"
      />
      <path d="M110 330 Q150 300 190 330 Q150 348 110 330 Z" fill={COLORS.dogBelly} />

      {/* no co (bowtie) */}
      <g>
        <path d="M150 232 l-34 -16 v32 Z" fill={COLORS.red} />
        <path d="M150 232 l34 -16 v32 Z" fill={COLORS.red} />
        <circle cx="150" cy="232" r="9" fill={COLORS.gold} stroke="#b23" strokeWidth="2" />
      </g>

      {/* tai trai */}
      <path d="M86 92 Q52 110 60 185 Q82 180 100 150 Z" fill={COLORS.dogEar} stroke={COLORS.dogBodyDark} strokeWidth="4" />
      {/* tai phai */}
      <path d="M214 92 Q248 110 240 185 Q218 180 200 150 Z" fill={COLORS.dogEar} stroke={COLORS.dogBodyDark} strokeWidth="4" />

      {/* dau */}
      <ellipse cx="150" cy="140" rx="92" ry="86" fill={COLORS.dogBody} stroke={COLORS.dogBodyDark} strokeWidth="4" />
      {/* mang mat sang mau */}
      <ellipse cx="124" cy="150" rx="34" ry="40" fill={COLORS.dogBelly} />
      <ellipse cx="176" cy="150" rx="34" ry="40" fill={COLORS.dogBelly} />

      {/* mat */}
      <g>
        <ellipse cx="124" cy="146" rx="15" ry={15 * eyeOpen} fill="#fff" stroke="#3a2a12" strokeWidth="2" />
        <circle cx={124 + pupilX} cy="148" r={6 * (eyeOpen > 0.3 ? 1 : 0)} fill="#2a1a08" />
        <ellipse cx="176" cy="146" rx="15" ry={15 * eyeOpen} fill="#fff" stroke="#3a2a12" strokeWidth="2" />
        <circle cx={176 + pupilX} cy="148" r={6 * (eyeOpen > 0.3 ? 1 : 0)} fill="#2a1a08" />
      </g>

      {/* monocle (kinh 1 mat) - sang chanh */}
      <g>
        <circle cx="176" cy="146" r="22" fill="none" stroke={COLORS.gold} strokeWidth="4" />
        <circle cx="176" cy="146" r="22" fill="rgba(255,255,255,0.12)" />
        <path d="M194 160 q10 28 2 50" fill="none" stroke={COLORS.gold} strokeWidth="2.5" />
      </g>

      {/* mui */}
      <ellipse cx="150" cy="176" rx="16" ry="12" fill="#2a1a08" />
      <ellipse cx="145" cy="172" rx="4" ry="3" fill="#6b4a22" />

      {/* mieng */}
      {mouthOpen > 1 ? (
        <path
          d={`M120 196 Q150 ${196 + mouthOpen} 180 196 Q150 ${200 + mouthOpen / 2} 120 196 Z`}
          fill="#7a1f2b"
          stroke="#3a2a12"
          strokeWidth="3"
        />
      ) : (
        <path
          d={mouth === "proud" ? "M118 196 Q150 214 182 196" : "M124 198 Q150 210 176 198"}
          fill="none"
          stroke="#3a2a12"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}

      {/* mu quy toc */}
      {hat && (
        <g transform={`translate(0 ${interpolate(Math.sin(frame * 0.15), [-1, 1], [-2, 2])})`}>
          <rect x="96" y="54" width="108" height="16" rx="8" fill="#241019" />
          <rect x="112" y="6" width="76" height="52" rx="10" fill="#2e131f" />
          <rect x="112" y="40" width="76" height="12" fill={COLORS.gold} />
        </g>
      )}
    </svg>
  );
};
