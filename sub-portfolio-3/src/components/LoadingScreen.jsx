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

const COLUMNS = [0, 1, 2, 3, 4, 5];

// Bottom-to-top isometric bricks in the site's monochrome slate/silver palette
const BRICKS = [
  { y: 66, delay: "0s", top: "#4B4D5B", left: "#343542", right: "#1C1C21", stud: "#62646C" },
  { y: 46, delay: "0.12s", top: "#7C7F8D", left: "#535563", right: "#32333E", stud: "#9497A6" },
  { y: 26, delay: "0.24s", top: "#B8BAC4", left: "#858894", right: "#4A4C58", stud: "#D6D9E9" },
  { y: 6, delay: "0.36s", top: "#E4E4E6", left: "#AFB0B6", right: "#62646C", stud: "#FFFFFF" },
];

const IsoBrick = ({ y, delay, top, left, right, stud }) => (
  <g
    style={{
      animation: "iso-brick-wave 2.1s cubic-bezier(0.65, 0, 0.35, 1) infinite",
      animationDelay: delay,
    }}
  >
    <g transform={`translate(60, ${y})`}>
      {/* Left face */}
      <polygon points="-32,18 0,36 0,56 -32,38" fill={left} />
      {/* Right face */}
      <polygon points="32,18 0,36 0,56 32,38" fill={right} />
      {/* Top diamond face */}
      <polygon points="0,0 32,18 0,36 -32,18" fill={top} />
      {/* 4 isometric studs */}
      {[
        [0, 9],
        [-13, 16.5],
        [13, 16.5],
        [0, 24],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <ellipse cx={cx} cy={cy + 2.2} rx="5.2" ry="3" fill={left} />
          <ellipse cx={cx} cy={cy} rx="5.2" ry="3" fill={stud} />
        </g>
      ))}
    </g>
  </g>
);

const LoadingScreen = () => {
  const { active, progress, total } = useProgress();
  const [contentOut, setContentOut] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    document.body.style.overflow = removed ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [removed]);

  useEffect(() => {
    if (removed || contentOut) return;

    const isDone =
      (total > 0 && progress >= 100 && !active) || (!active && progress === 100);
    if (isDone) {
      const timer = setTimeout(() => setContentOut(true), 350);
      return () => clearTimeout(timer);
    }
  }, [active, progress, total, contentOut, removed]);

  // Safety fallback so the site is never permanently blocked if an asset stalls
  useEffect(() => {
    const fallbackTimer = setTimeout(() => setContentOut(true), 12000);
    return () => clearTimeout(fallbackTimer);
  }, []);

  useEffect(() => {
    if (!contentOut) return;
    const revealTimer = setTimeout(() => setRevealing(true), 260);
    return () => clearTimeout(revealTimer);
  }, [contentOut]);

  useEffect(() => {
    if (!revealing) return;
    const removeTimer = setTimeout(() => setRemoved(true), 1250);
    return () => clearTimeout(removeTimer);
  }, [revealing]);

  if (removed) return null;

  const displayProgress = Math.min(100, Math.round(progress));

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-auto overflow-hidden">
      {/* Seamless 6-column alternating vertical grid split reveal (no lines) */}
      <div className="grid grid-cols-6 w-full h-full">
        {COLUMNS.map((col) => {
          const isEven = col % 2 === 0;
          const hiddenTransform = isEven
            ? "translateY(100%)"
            : "translateY(-100%)";

          return (
            <div
              key={col}
              className="h-full w-full bg-[#16161B]"
              style={{
                transform: revealing ? hiddenTransform : "translateY(0%)",
                transition: "transform 800ms cubic-bezier(0.77, 0, 0.175, 1)",
                transitionDelay: `${col * 75}ms`,
              }}
            />
          );
        })}
      </div>

      {/* Isometric stacking brick loader before grid split */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 transition-all duration-300 ${
          contentOut ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"
        }`}
      >
        <div className="flex flex-col items-center gap-5">
          <svg
            viewBox="0 0 150 140"
            className="w-36 h-36 overflow-visible"
            aria-label="Loading animation"
          >
            {BRICKS.map((brick, index) => (
              <IsoBrick key={index} {...brick} />
            ))}
          </svg>

          <p className="text-xs uppercase tracking-[0.28em] text-white-500 font-generalsans">
            {displayProgress}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
