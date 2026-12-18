import type {} from "@react-three/fiber";
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";

const SKIN = "#e8b58f";
const HAIR = "#e5731f";
const SHIRT = "#f2f4f8";
const PANTS = "#2bbf57";
const SHOE = "#f3c623";

const Character: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = frame * 0.42;
  const swing = Math.sin(phase) * 0.6;
  const bob = Math.abs(Math.sin(phase)) * 0.09;
  const turn = frame * 0.016;

  return (
    <group position={[0, bob, 0]} rotation={[0, turn, 0]}>
      {/* than */}
      <mesh castShadow position={[0, 1.1, 0]}>
        <boxGeometry args={[0.72, 1.0, 0.42]} />
        <meshStandardMaterial color={SHIRT} />
      </mesh>

      {/* co */}
      <mesh castShadow position={[0, 1.68, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 0.2, 16]} />
        <meshStandardMaterial color={SKIN} />
      </mesh>

      {/* dau */}
      <group position={[0, 2.0, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial color={SKIN} />
        </mesh>
        {/* toc */}
        <mesh castShadow position={[0, 0.2, 0]}>
          <sphereGeometry args={[0.42, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshStandardMaterial color={HAIR} />
        </mesh>
        {/* mat */}
        <mesh position={[-0.14, 0.02, 0.37]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[0.14, 0.02, 0.37]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      </group>

      {/* tay trai (vai x=-0.48) */}
      <group position={[-0.48, 1.5, 0]} rotation={[-swing, 0, 0]}>
        <mesh castShadow position={[0, -0.35, 0]}>
          <boxGeometry args={[0.18, 0.72, 0.18]} />
          <meshStandardMaterial color={SHIRT} />
        </mesh>
        <mesh castShadow position={[0, -0.76, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial color={SKIN} />
        </mesh>
      </group>
      {/* tay phai */}
      <group position={[0.48, 1.5, 0]} rotation={[swing, 0, 0]}>
        <mesh castShadow position={[0, -0.35, 0]}>
          <boxGeometry args={[0.18, 0.72, 0.18]} />
          <meshStandardMaterial color={SHIRT} />
        </mesh>
        <mesh castShadow position={[0, -0.76, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial color={SKIN} />
        </mesh>
      </group>

      {/* chan trai (hong x=-0.2, y=0.62) */}
      <group position={[-0.2, 0.62, 0]} rotation={[swing, 0, 0]}>
        <mesh castShadow position={[0, -0.33, 0]}>
          <boxGeometry args={[0.24, 0.66, 0.24]} />
          <meshStandardMaterial color={PANTS} />
        </mesh>
        <mesh castShadow position={[0, -0.68, 0.06]}>
          <boxGeometry args={[0.26, 0.14, 0.4]} />
          <meshStandardMaterial color={SHOE} />
        </mesh>
      </group>
      {/* chan phai */}
      <group position={[0.2, 0.62, 0]} rotation={[-swing, 0, 0]}>
        <mesh castShadow position={[0, -0.33, 0]}>
          <boxGeometry args={[0.24, 0.66, 0.24]} />
          <meshStandardMaterial color={PANTS} />
        </mesh>
        <mesh castShadow position={[0, -0.68, 0.06]}>
          <boxGeometry args={[0.26, 0.14, 0.4]} />
          <meshStandardMaterial color={SHOE} />
        </mesh>
      </group>
    </group>
  );
};

const Scene: React.FC = () => {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight
        castShadow
        position={[4, 8, 5]}
        intensity={2.0}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      >
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.1, 40]} />
      </directionalLight>

      {/* nen dat */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[7, 64]} />
        <meshStandardMaterial color="#c6d2e0" />
      </mesh>

      <Character />
    </>
  );
};

export const Character3D: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#8fd0ff 0%,#dff1ff 60%,#eef6ff 100%)" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ position: [0, 2.3, 6.2], fov: 42 }}
        style={{ position: "absolute" }}
      >
        <Scene />
      </ThreeCanvas>
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          padding: 70,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: "system-ui, sans-serif",
            fontWeight: 800,
            fontSize: 44,
            color: "#12304a",
            background: "rgba(255,255,255,0.78)",
            padding: "14px 26px",
            borderRadius: 18,
            textAlign: "center",
          }}
        >
          DỰNG THỬ 3D · Three.js (miễn phí)
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
