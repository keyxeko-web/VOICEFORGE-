import React from "react";
import { Composition } from "remotion";
import { Film } from "./Film";
import { Character3D } from "./three/Character3D";
import { FPS, WIDTH, HEIGHT } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ChoMeoAmThuc"
        component={Film}
        durationInFrames={900}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ThreeChar"
        component={Character3D}
        durationInFrames={180}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
