import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { fontFamily } from "../fonts";

// phu de tung cum, *HL* = tu nhan manh
type Beat = { t: number; pre: string; hl: string; post: string };
// moc thoi gian khop voi giong doc (ElevenLabs word timestamps)
const BEATS: Beat[] = [
  { t: 0.0, pre: "", hl: "Nghe đồn…", post: "" },
  { t: 0.86, pre: "chiếc ", hl: "MÁY BAY", post: " 400 tấn" },
  { t: 1.9, pre: "vẫn ", hl: "BAY", post: " được nhờ cỗ máy này" },
  { t: 3.37, pre: "Quạt khổng lồ ", hl: "HÚT KHÍ", post: "" },
  { t: 4.76, pre: "nén — ", hl: "ĐỐT CHÁY", post: "" },
  { t: 5.77, pre: "", hl: "PHỤT", post: " mạnh ra sau" },
  { t: 6.98, pre: "sinh ", hl: "LỰC ĐẨY", post: " ~330 kN" },
  { t: 7.92, pre: "nâng 400 tấn ", hl: "LÊN TRỜI", post: " ✈️" },
];

const GOLD = "#f4b53b";
const CREAM = "#f3ead6";

export const NgheDonTurbofan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  // active caption
  let idx = 0;
  for (let i = 0; i < BEATS.length; i++) if (t >= BEATS[i].t) idx = i;
  const b = BEATS[idx];
  const capIn = spring({ frame: frame - Math.round(BEATS[idx].t * fps), fps, config: { damping: 14, mass: 0.5 } });

  const titleS = spring({ frame, fps, config: { damping: 16 } });
  const fade = interpolate(frame, [0, 10, durationInFrames - 12, durationInFrames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#0e1116" }}>
      <Audio src={staticFile("vo.mp3")} />
      <Audio src={staticFile("music.mp3")} volume={0.42} />
      {/* nen tham + quang am */}
      <AbsoluteFill style={{ background: "radial-gradient(62% 40% at 50% 40%, #20262f 0%, #0e1116 70%)" }} />
      <AbsoluteFill style={{ opacity: fade }}>
        {/* TIEU DE */}
        <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", transform: `translateY(${interpolate(titleS, [0, 1], [-30, 0])}px)`, opacity: titleS }}>
          <div style={{ fontFamily, fontWeight: 800, fontSize: 92, color: GOLD, letterSpacing: 4, textShadow: "0 4px 24px rgba(244,181,59,0.3)" }}>
            NGHE ĐỒN
          </div>
          <div style={{ fontFamily, fontWeight: 700, fontSize: 40, color: CREAM, marginTop: 6, opacity: 0.9 }}>
            Vì sao máy bay 400 tấn vẫn bay được?
          </div>
        </div>

        {/* KHUNG VIDEO DONG CO */}
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 40,
            width: 1000,
            height: 562,
            borderRadius: 28,
            overflow: "hidden",
            border: `3px solid rgba(244,181,59,0.35)`,
            boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
          }}
        >
          <OffthreadVideo src={staticFile("engine.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>

        {/* nhan nho goc khung */}
        <div style={{ position: "absolute", top: 580, left: 70, fontFamily, fontWeight: 700, fontSize: 26, color: "#2a2e35", background: "rgba(255,255,255,0.75)", padding: "6px 14px", borderRadius: 999 }}>
          Động cơ phản lực · mô phỏng thật
        </div>

        {/* PHU DE tung cum */}
        <div style={{ position: "absolute", left: 60, right: 60, top: 1300, textAlign: "center", transform: `scale(${interpolate(capIn, [0, 1], [0.82, 1])})`, opacity: capIn }}>
          <span
            style={{
              display: "inline-block",
              fontFamily,
              fontWeight: 800,
              fontSize: 64,
              lineHeight: 1.25,
              color: CREAM,
              background: "rgba(10,13,18,0.72)",
              padding: "20px 30px",
              borderRadius: 24,
              border: "2px solid rgba(244,181,59,0.3)",
            }}
          >
            {b.pre}
            <span style={{ color: GOLD }}>{b.hl}</span>
            {b.post}
          </span>
        </div>

        {/* CTA cuoi */}
        {t > 8.8 && (
          <div style={{ position: "absolute", bottom: 90, left: 0, right: 0, textAlign: "center", fontFamily, fontWeight: 700, fontSize: 34, color: GOLD, opacity: interpolate(t, [8.8, 9.4], [0, 1], { extrapolateRight: "clamp" }) }}>
            Theo dõi để giải mã cỗ máy tiếp theo →
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
