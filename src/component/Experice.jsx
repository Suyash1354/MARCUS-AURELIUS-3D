import React, { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  Lightformer,
} from "@react-three/drei";

import * as THREE from "three";


const BASE_SCALE = 0.9;
const MODEL_WIDTH = 5.5;
const FIT_WIDTH = 0.85;
const MOBILE_Y = -0.3;
const MOBILE_MAX = 768;
useGLTF.preload("/marcus_aurelius.min.glb");

const Experice = () => {
const { scene } = useGLTF("/marcus_aurelius.min.glb");
  const viewportWidth = useThree((s) => s.viewport.width);
  const canvasWidth = useThree((s) => s.size.width);

  const isMobile = canvasWidth < MOBILE_MAX;

  const fit = Math.min(1, (viewportWidth * FIT_WIDTH) / MODEL_WIDTH);
  const scale = BASE_SCALE * fit;

  const controlsRef = useRef();

// OrbitControls sets touch-action to "none", which blocks page scroll on phones.
// "pan-y" lets vertical swipes scroll the page and sends horizontal drags to the 3D model.
useEffect(() => {
  const el = controlsRef.current?.domElement;
  if (el) el.style.touchAction = "pan-y";
});

  useEffect(() => {
    const cache = new Map();

    scene.traverse((child) => {
      if (!child.isMesh) return;

      const old = child.material;

      if (!cache.has(old)) {
        cache.set(
          old,
          new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#2a1018"),
            normalMap: old.normalMap || null,
            roughness: 0.38,
            metalness: 0.15,
            clearcoat: 0.6,
            clearcoatRoughness: 0.35,
            envMapIntensity: 1.2,
          })
        );
      }

      child.material = cache.get(old);
    });
  }, [scene]);

  useGSAP(() => {
    gsap.fromTo(
      scene.rotation,
      { y: Math.PI / 3 },
      {
        y: Math.PI / 8,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      }
    );
  });

  return (
    <>
     <OrbitControls
  ref={controlsRef}
  enablePan={false}
  enableZoom={false}
  minAzimuthAngle={-Math.PI / 2}
  maxAzimuthAngle={Math.PI / 2}
  minPolarAngle={Math.PI / 2}
  maxPolarAngle={Math.PI / 2}
/>
      {/* Ambient */}
      <ambientLight intensity={0.04} color="#ffffff" />

      {/* Crimson Rim */}
      <directionalLight position={[4, 3, -4]} intensity={6} color="#ff1a3c" />

      {/* White Rim */}
      <directionalLight position={[-4, 2, -3]} intensity={3} color="#ffffff" />

      {/* Front Fill */}
      <directionalLight position={[0, 1, 5]} intensity={0.15} color="#ff4060" />

      {/* Environment */}
      <Environment resolution={256} background={false}>
        <Lightformer
          form="rect"
          intensity={8}
          color="#ff1030"
          position={[4, 2, -3]}
          scale={[6, 2, 1]}
        />

        <Lightformer
          form="rect"
          intensity={4}
          color="#ffffff"
          position={[-5, 1, -2]}
          scale={[5, 3, 1]}
        />
      </Environment>

      <primitive
        object={scene}
        scale={scale}
        position={[0, isMobile ? MOBILE_Y : 0, 0]}
      />
    </>
  );
};

export default Experice;