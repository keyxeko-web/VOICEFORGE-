import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { S1Intro, S2Present, S3Skeptic, S4Price, S5Verdict, S6Outro } from "./scenes/AllScenes";

// Moc thoi gian (30fps). Tong = 900 frame = 30s
const SC = [
  { C: S1Intro, dur: 120 },
  { C: S2Present, dur: 150 },
  { C: S3Skeptic, dur: 150 },
  { C: S4Price, dur: 150 },
  { C: S5Verdict, dur: 180 },
  { C: S6Outro, dur: 150 },
];

export const Film: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#120a16" }}>
      {/* nhac nen xuyen suot */}
      <Audio src={staticFile("music.wav")} volume={0.5} />
      {SC.map(({ C, dur }, i) => {
        const from = at;
        at += dur;
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <C />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
