import { Canvas } from "@react-three/fiber";
import React from "react";
import Experice from "./component/Experice";
import { Leva } from "leva";
import {
  EffectComposer,
  Bloom,
  Noise,
  Vignette,
} from "@react-three/postprocessing";

const ThreeScene = () => {
  return (
    
    <div className="pointer-events-none absolute inset-0 z-20 h-full min-h-[100svh] w-full">

      <Leva hidden />

      <Canvas
        dpr={[1, 1.5]} // caps pixel ratio so phones don't render at 3x
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <Experice />
        <EffectComposer>
          <Bloom mipmapBlur luminanceThreshold={0.2} intensity={0.8} />
          <Noise opacity={0.12} />
          <Vignette offset={0.3} darkness={0.8} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default ThreeScene;