import React, { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";

// Must match the file used in Experice.jsx
const MODEL_URL = "/marcus_aurelius.min.glb";

// Full-screen black loader that counts up with the real download and
// fades out once the 3D model is ready.
const Loader = () => {
  const { progress, active } = useProgress();
  const ready = !active && progress >= 100;

  const [shown, setShown] = useState(0);
  const [gone, setGone] = useState(false);

  const readyRef = useRef(false);
  const downloadRef = useRef(null); // 0..1 once the file size is known

  readyRef.current = ready;

  // 1) Real download progress, measured in bytes.
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(MODEL_URL);
        const total = Number(res.headers.get("content-length")) || 0;
        if (!res.body || !total) return; // size unknown: Loader falls back to a slow creep

        const reader = res.body.getReader();
        let received = 0;

        while (!cancelled) {
          const { done, value } = await reader.read();
          if (done) break;
          received += value.length;
          downloadRef.current = Math.min(received / total, 1);
        }
        downloadRef.current = 1;
      } catch {
        /* ignore: the model still loads normally */
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // 2) Smooth the number so it always counts up instead of jumping.
  useEffect(() => {
    if (gone) return;
    let raf;

    const tick = () => {
      setShown((v) => {
        let target;
        if (readyRef.current) target = 100; // model parsed: finish
        else if (downloadRef.current !== null) target = downloadRef.current * 90; // 0-90% = download
        else target = Math.min(v + 0.25, 85); // size unknown: slow creep

        const next = v + (target - v) * 0.08;
        return Math.abs(target - next) < 0.05 ? target : next;
      });
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [gone]);

  const done = ready && shown >= 99.5;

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
      <p className="font-['Anton',sans-serif] text-[clamp(56px,14vw,160px)] uppercase leading-none text-[#C9A04E]">
        {Math.round(shown)}%
      </p>

      <div className="mt-6 h-[2px] w-[min(280px,60vw)] bg-white/15">
        <div className="h-full bg-[#ECE8DF]" style={{ width: `${shown}%` }} />
      </div>

      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.25em] text-[#ECE8DF]">
        The Stoic Emperor
      </p>
    </div>
  );
};

export default Loader;