import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

// Dat 1 nhan vat (svg 300x360) tai vi tri, co nhun nhay idle
export const CharBox: React.FC<{
  x: number;
  y: number;
  w: number;
  flip?: boolean;
  bob?: number;
  rot?: number;
  children: React.ReactNode;
}> = ({ x, y, w, flip = false, bob = 6, rot = 0, children }) => {
  const frame = useCurrentFrame();
  const h = (w / 300) * 360;
  const dy = Math.sin(frame * 0.12) * bob;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + dy,
        width: w,
        height: h,
        transform: `${flip ? "scaleX(-1)" : ""} rotate(${rot}deg)`,
      }}
    >
      {children}
    </div>
  );
};

// Vao-ra man hinh (truot + mo dan) dung cho bat ki child
export const SlideIn: React.FC<{
  from: "left" | "right" | "bottom" | "top";
  dist?: number;
  dur?: number;
  children: React.ReactNode;
}> = ({ from, dist = 400, dur = 14, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, dur], [0, 1], { extrapolateRight: "clamp" });
  const e = 1 - Math.pow(1 - p, 3);
  const off = (1 - e) * dist;
  const tx = from === "left" ? -off : from === "right" ? off : 0;
  const ty = from === "top" ? -off : from === "bottom" ? off : 0;
  return <div style={{ transform: `translate(${tx}px,${ty}px)`, opacity: e }}>{children}</div>;
};
