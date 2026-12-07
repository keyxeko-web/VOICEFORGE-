import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { fontFamily } from "../fonts";
import { COLORS } from "../theme";

// Bong thoai
export const SpeechBubble: React.FC<{
  text: string;
  x: number;
  y: number;
  width?: number;
  tail?: "left" | "right";
  color?: string;
  textColor?: string;
  fontSize?: number;
  delay?: number;
}> = ({ text, x, y, width = 520, tail = "left", color = "#fff", textColor = "#241019", fontSize = 44, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 12, mass: 0.5 } });
  const scale = interpolate(s, [0, 1], [0.4, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        transform: `scale(${scale})`,
        transformOrigin: tail === "left" ? "left bottom" : "right bottom",
        opacity: s,
      }}
    >
      <div
        style={{
          position: "relative",
          background: color,
          borderRadius: 28,
          padding: "22px 28px",
          fontFamily,
          fontWeight: 700,
          fontSize,
          lineHeight: 1.26,
          color: textColor,
          boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
          border: "3px solid rgba(0,0,0,0.12)",
        }}
      >
        {text}
        <div
          style={{
            position: "absolute",
            bottom: -22,
            [tail === "left" ? "left" : "right"]: 48,
            width: 0,
            height: 0,
            borderLeft: "18px solid transparent",
            borderRight: "18px solid transparent",
            borderTop: `26px solid ${color}`,
          }}
        />
      </div>
    </div>
  );
};

export const _c = COLORS;
