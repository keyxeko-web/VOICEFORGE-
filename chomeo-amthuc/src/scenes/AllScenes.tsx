import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Dog } from "../components/Dog";
import { Cat } from "../components/Cat";
import { Dish } from "../components/Dish";
import { Sparkles } from "../components/Sparkles";
import { Caption, PopText } from "../components/Caption";
import { SpeechBubble } from "../components/SpeechBubble";
import { CharBox, SlideIn } from "../components/Stage";
import { COLORS } from "../theme";
import { fontFamily } from "../fonts";

const sfx = (name: string) => staticFile(name);

// ---------- S1: MO DAU ----------
export const S1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleS = spring({ frame: frame - 6, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill>
      <Backdrop />
      <Sequence from={4} durationInFrames={40}>
        <Audio src={sfx("ding.wav")} volume={0.7} />
      </Sequence>

      {/* tieu de */}
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `scale(${interpolate(titleS, [0, 1], [0.6, 1])})`,
          opacity: titleS,
        }}
      >
        <div style={{ fontFamily, fontWeight: 800, fontSize: 52, color: COLORS.cream, letterSpacing: 2 }}>
          GIẢI MÃ ẨM THỰC
        </div>
        <div style={{ fontFamily, fontWeight: 800, fontSize: 92, color: COLORS.gold, WebkitTextStroke: "5px #241019", paintOrder: "stroke" }}>
          THƯỢNG LƯU
        </div>
        <div style={{ fontFamily, fontWeight: 700, fontSize: 40, color: COLORS.pink, marginTop: 8 }}>
          — phiên bản 🐶 CHÓ &amp; MÈO 🐱 —
        </div>
      </div>

      {/* nhan vat */}
      <CharBox x={70} y={1120} w={440}>
        <SlideIn from="left">
          <Dog mouth={frame > 40 ? "talk" : "smile"} look={0.3} />
        </SlideIn>
      </CharBox>
      <CharBox x={560} y={1150} w={420}>
        <SlideIn from="right">
          <Cat expr="skeptical" look={-0.3} />
        </SlideIn>
      </CharBox>

      {frame > 46 && (
        <SpeechBubble
          text="Hôm nay, ta cho các ngươi biết thế nào là ĐẲNG CẤP!"
          x={150}
          y={930}
          width={560}
          tail="left"
          color={COLORS.cream}
          delay={46}
        />
      )}
    </AbsoluteFill>
  );
};

// ---------- S2: CHO KHOE MON ----------
export const S2Present: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop warm />
      <Sequence from={2} durationInFrames={20}>
        <Audio src={sfx("whoosh.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={28} durationInFrames={44}>
        <Audio src={sfx("ding.wav")} volume={0.8} />
      </Sequence>

      {frame > 24 && <Sparkles count={16} seed="s2" cx={540} cy={1180} spread={340} />}

      {/* dia an giua */}
      <div style={{ position: "absolute", left: 300, top: 1080, width: 480, height: 312 }}>
        <SlideIn from="bottom" dist={300}>
          <Dish tiny />
        </SlideIn>
      </div>

      <CharBox x={120} y={700} w={520} bob={5}>
        <Dog mouth="proud" look={0} />
      </CharBox>

      <PopText text="MỘT NHÚNG" color={COLORS.gold} size={110} top={260} rotate={-5} delay={18} />
      <Caption text="Một nhúng thôi... nhưng là TINH HOA ✨" color={COLORS.cream} bottom={300} />
    </AbsoluteFill>
  );
};

// ---------- S3: MEO NGHI NGO ----------
export const S3Skeptic: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 30], [0.9, 1.08], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Backdrop />
      <Sequence from={2} durationInFrames={20}>
        <Audio src={sfx("whoosh.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={22} durationInFrames={14}>
        <Audio src={sfx("pop.wav")} volume={0.7} />
      </Sequence>

      {/* meo zoom gan */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center" }}>
        <div style={{ width: 620, height: 744, transform: `scale(${zoom})` }}>
          <Cat expr="skeptical" look={0.15} />
        </div>
      </div>

      {frame > 20 && (
        <SpeechBubble
          text="Nhúng xíu vầy mà HAI TRIỆU?? 🤨"
          x={120}
          y={360}
          width={620}
          tail="right"
          color="#fff"
          fontSize={52}
          delay={20}
        />
      )}
      <Caption text="Mèo: thượng lưu hay là... cú lừa? 🧐" bottom={260} />
    </AbsoluteFill>
  );
};

// ---------- S4: GIA TIEN DAP XUONG ----------
export const S4Price: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: frame - 10, fps, config: { damping: 8, mass: 0.8 } });
  const shake = frame > 10 && frame < 26 ? Math.sin(frame * 2.2) * 8 : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
      <Backdrop />
      <Sequence from={10} durationInFrames={50}>
        <Audio src={sfx("boom.wav")} volume={0.9} />
      </Sequence>

      <CharBox x={70} y={1150} w={420} rot={-3}>
        <Dog mouth="oh" look={0.2} hat={false} />
      </CharBox>
      <CharBox x={580} y={1170} w={400}>
        <Cat expr="meh" look={-0.3} />
      </CharBox>

      {/* bang gia */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `scale(${interpolate(slam, [0, 1], [2.4, 1])})`,
          opacity: interpolate(frame, [8, 14], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ fontFamily, fontWeight: 700, fontSize: 48, color: COLORS.cream }}>HÓA ĐƠN</div>
        <div
          style={{
            fontFamily,
            fontWeight: 800,
            fontSize: 150,
            color: COLORS.red,
            WebkitTextStroke: "7px #241019",
            paintOrder: "stroke",
          }}
        >
          2.000.000đ
        </div>
      </div>

      {frame > 40 && (
        <SpeechBubble
          text="Ơ... nguyên liệu nhập khẩu mà! 😅"
          x={120}
          y={980}
          width={520}
          tail="left"
          color={COLORS.cream}
          delay={40}
        />
      )}
    </AbsoluteFill>
  );
};

// ---------- S5: MEO AN & PHAN XET ----------
export const S5Verdict: React.FC = () => {
  const frame = useCurrentFrame();
  const eat = frame > 20 && frame < 40;
  return (
    <AbsoluteFill>
      <Backdrop warm />
      <Sequence from={20} durationInFrames={14}>
        <Audio src={sfx("pop.wav")} volume={0.8} />
      </Sequence>
      <Sequence from={70} durationInFrames={40}>
        <Audio src={sfx("ding.wav")} volume={0.6} />
      </Sequence>

      <CharBox x={300} y={760} w={500} bob={4}>
        <Cat expr={eat ? "eat" : frame >= 40 ? "meh" : "talk"} look={0} />
      </CharBox>

      {frame < 60 ? (
        <Caption text="Mèo đớp gọn một phát... 😋" bottom={320} />
      ) : (
        <>
          <PopText text="KHÔNG ĐÁNG!" color={COLORS.red} size={120} top={300} rotate={-6} delay={60} />
          <Caption text="“Ngon thật... nhưng KHÔNG đáng tiền.”" color={COLORS.cream} bottom={300} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- S6: KET & KEU GOI ----------
export const S6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 8, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill>
      <Backdrop />
      <Sequence from={6} durationInFrames={30}>
        <Audio src={sfx("ding.wav")} volume={0.7} />
      </Sequence>

      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `scale(${interpolate(pop, [0, 1], [0.5, 1])})`,
          opacity: pop,
        }}
      >
        <div style={{ fontFamily, fontWeight: 800, fontSize: 70, color: COLORS.gold, WebkitTextStroke: "5px #241019", paintOrder: "stroke" }}>
          THƯỢNG LƯU
        </div>
        <div style={{ fontFamily, fontWeight: 800, fontSize: 56, color: COLORS.cream }}>hay</div>
        <div style={{ fontFamily, fontWeight: 800, fontSize: 90, color: COLORS.red, WebkitTextStroke: "6px #241019", paintOrder: "stroke" }}>
          CÚ LỪA? 🤔
        </div>
      </div>

      <CharBox x={110} y={1120} w={420}>
        <Dog mouth="smile" look={0.3} />
      </CharBox>
      <CharBox x={560} y={1140} w={410} flip>
        <Cat expr="talk" look={0.3} />
      </CharBox>

      <Caption text="Góc nhìn của bạn? Bình luận nhé 🐾 — THÍCH & ĐĂNG KÝ!" bottom={360} />
    </AbsoluteFill>
  );
};
