"use client";

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <img
        src="/sequence/frame_88_delay-0.067s.webp"
        alt=""
        className="h-full w-full object-cover scale-110 blur-md sm:blur-2xl opacity-40 sm:opacity-45 saturate-150 will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/45 via-[#09090b]/65 to-[#09090b]/85" />
    </div>
  );
}