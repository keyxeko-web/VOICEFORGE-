import React from "react";
import { Composition } from "remotion";
import { Film } from "./Film";
import { Character3D } from "./three/Character3D";
import { ShadowPuppet } from "./shadow/ShadowPuppet";
import { NgheDonTurbofan } from "./nghedon/NgheDonTurbofan";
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
      <Composition
        id="ShadowPuppet"
        component={ShadowPuppet}
        durationInFrames={150}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ShadowPuppetBare"
        component={ShadowPuppet}
        durationInFrames={1}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ bare: true }}
      />
      <Composition
        id="NgheDonTurbofan"
        component={NgheDonTurbofan}
        durationInFrames={300}
        fps={30}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
