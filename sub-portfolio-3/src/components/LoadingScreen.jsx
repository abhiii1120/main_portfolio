import { useEffect, useState } from "react";
import { useFBX, useGLTF, useProgress, useTexture } from "@react-three/drei";

// Preload all 3D assets across Hero, Projects, and Experience so useProgress tracks them together
useGLTF.preload("/models/hacker-room.glb");
useGLTF.preload("/models/react.glb");
useGLTF.preload("/models/cube.glb");
useGLTF.preload("/models/computer.glb");
useGLTF.preload("/models/luffy_rigged.glb");
useFBX.preload("/models/animations/idle.fbx");
useTexture.preload("/textures/desk/monitor.png");
useTexture.preload("/textures/desk/screen.png");
useTexture.preload("/textures/cube.png");
useTexture.preload("/textures/rings.png");

const LoadingScreen = () => {
  const { active, progress, total } = useProgress();
  const [fadingOut, setFadingOut] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    document.body.style.overflow = removed ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [removed]);

  useEffect(() => {
    if (removed || fadingOut) return;

    const isDone = (total > 0 && progress >= 100 && !active) || (!active && progress === 100);
    if (isDone) {
      const fadeTimer = setTimeout(() => setFadingOut(true), 350);
      return () => clearTimeout(fadeTimer);
    }
  }, [active, progress, total, fadingOut, removed]);

  // Safety fallback so the site is never permanently blocked if an asset stalls
  useEffect(() => {
    const fallbackTimer = setTimeout(() => setFadingOut(true), 12000);
    return () => clearTimeout(fallbackTimer);
  }, []);

  useEffect(() => {
    if (!fadingOut) return;
    const removeTimer = setTimeout(() => setRemoved(true), 500);
    return () => clearTimeout(removeTimer);
  }, [fadingOut]);

  if (removed) return null;

  const displayProgress = Math.min(100, Math.round(progress));

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black-100 px-6 transition-opacity duration-500 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-sm rounded-2xl border border-black-300 bg-black-200 p-8 flex flex-col items-center gap-6 shadow-2xl">
        <div className="relative flex items-center justify-center w-16 h-16">
          <div className="absolute inset-0 rounded-full border-2 border-black-300" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white-800 animate-spin" />
          <span className="text-xs font-semibold text-white-800 font-generalsans">
            {displayProgress}%
          </span>
        </div>

        <div className="text-center space-y-1.5">
          <p className="text-xl font-semibold text-gray_gradient font-generalsans">
            Abhinay Mhatre
          </p>
          <p className="text-sm text-white-600 font-generalsans">
            Preparing 3D workspace &amp; models...
          </p>
        </div>

        <div className="w-full h-1.5 rounded-full bg-black-300 overflow-hidden">
          <div
            className="h-full rounded-full bg-linear-to-r from-[#BEC1CF] to-[#FFFFFF] transition-all duration-300 ease-out"
            style={{ width: `${displayProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
