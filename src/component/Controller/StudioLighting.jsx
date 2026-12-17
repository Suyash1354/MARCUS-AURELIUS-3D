import React, { useRef, useEffect } from "react";

import { TransformControls, useHelper } from "@react-three/drei";

import { useControls, folder } from "leva";
import * as THREE from "three";

const StudioLighting = () => {
  const rigRef = useRef();
  const lightRef = useRef();
  const targetRef = useRef();

  // Visual light helper
  useHelper(lightRef, THREE.DirectionalLightHelper, 1, "yellow");

  // Lighting controller
  const {
    lightX,
    lightY,
    lightZ,

    rotX,
    rotY,
    rotZ,

    intensity,
    color,
    mode,
  } = useControls("STUDIO LIGHTING", {
    Position: folder({
      lightX: { value: 3, min: -10, max: 10, step: 0.1 },
      lightY: { value: 5, min: -10, max: 10, step: 0.1 },
      lightZ: { value: 3, min: -10, max: 10, step: 0.1 },
    }),

    Rotation: folder({
      rotX: { value: 0, min: -180, max: 180 },
      rotY: { value: 0, min: -180, max: 180 },
      rotZ: { value: 0, min: -180, max: 180 },
    }),

    intensity: {
      value: 2,
      min: 0,
      max: 10,
      step: 0.1,
    },

    color: "#ffffff",

    mode: {
      options: {
        Move: "translate",
        Rotate: "rotate",
      },
    },
  });

  // Update light position and rotation
  useEffect(() => {
    if (!rigRef.current) return;

    rigRef.current.position.set(lightX, lightY, lightZ);

    rigRef.current.rotation.set(
      THREE.MathUtils.degToRad(rotX),
      THREE.MathUtils.degToRad(rotY),
      THREE.MathUtils.degToRad(rotZ),
    );
  }, [lightX, lightY, lightZ, rotX, rotY, rotZ]);

  // Connect directional light target
  useEffect(() => {
    if (!lightRef.current || !targetRef.current) return;

    lightRef.current.target = targetRef.current;
  }, []);

  return (
    <TransformControls mode={mode}>
      <group ref={rigRef}>
        <directionalLight ref={lightRef} intensity={intensity} color={color} />

        <object3D ref={targetRef} position={[0, 0, -10]} />
      </group>
    </TransformControls>
  );
};

export default StudioLighting;
