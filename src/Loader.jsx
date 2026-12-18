import React, { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";

// Full-screen black loader that fades out once the 3D model is ready.
const Loader = () => {
  const { progress, active } = useProgress();
  const [gone, setGone] = useState(false);

  const done = !active && progress >= 100;

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 800);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-700 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <p className="font-['Anton',sans-serif] text-[clamp(56px,14vw,160px)] uppercase leading-none text-[#FFFFFF]">
        {Math.round(progress)}%
      </p>

      <div className="mt-6 h-[2px] w-[min(280px,60vw)] bg-white/15">
        <div
          className="h-full bg-[#ECE8DF] transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.25em] text-[#ECE8DF]">
        The Stoic Emperor
      </p>
    </div>
  );
};

export default Loader;