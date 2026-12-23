
"use client";

import { useEffect, useRef, useState } from "react";
import Overlay from "./Overlay";

const FRAME_COUNT = 89;

const getFramePath = (index: number) =>
  `/sequence/frame_${String(index).padStart(2, "0")}_delay-0.067s.webp`;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedPercent, setLoadedPercent] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });

    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.innerWidth < 640;
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      isMobile ? 1.5 : 2
    );

    const images: HTMLImageElement[] = Array.from(
      { length: FRAME_COUNT },
      () => new Image()
    );

    imagesRef.current = images;

    let loaded = 0;
    let currentFrame = 0;
    let targetFrame = 0;
    let rafId = 0;
    let isVisible = true;
    let isDisposed = false;

    const loadIndices = prefersReducedMotion
      ? [0]
      : Array.from({ length: FRAME_COUNT }, (_, i) => i);

    const drawFrame = (index: number) => {
      const img = images[index];

      if (
        !img ||
        !img.complete ||
        img.naturalWidth === 0 ||
        isDisposed
      ) {
        return;
      }

      drawCoverImage(ctx, canvas, img);
    };

    const handleImageLoad = (index: number) => {
      loaded++;

      if (!isDisposed) {
        setLoadedPercent(
          Math.round((loaded / loadIndices.length) * 100)
        );
      }

      if (index === 0) {
        drawFrame(0);
      }
    };

    loadIndices.forEach((index) => {
      const img = images[index];

      img.onload = () => handleImageLoad(index);

      img.onerror = () => {
        loaded++;

        if (!isDisposed) {
          setLoadedPercent(
            Math.round((loaded / loadIndices.length) * 100)
          );
        }
      };

      img.src = getFramePath(index);
    });

    const handleScroll = () => {
      const scrollable =
        container.offsetHeight - window.innerHeight;

      if (scrollable <= 0) {
        targetFrame = 0;
        return;
      }

      const rect = container.getBoundingClientRect();

      const progress = Math.min(
        Math.max(-rect.top / scrollable, 0),
        1
      );

      targetFrame = progress * (FRAME_COUNT - 1);
    };

    const renderLoop = () => {
      if (isDisposed || !isVisible) return;

      const difference = targetFrame - currentFrame;

      if (Math.abs(difference) > 0.01) {
        currentFrame += difference * 0.085;

        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.max(0, Math.round(currentFrame))
        );

        drawFrame(frameIndex);
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const mobile = width < 640;
      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        mobile ? 1.5 : 2
      );

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      drawFrame(
        prefersReducedMotion
          ? 0
          : Math.round(currentFrame)
      );
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        return;
      }

      if (!isDisposed && isVisible && !prefersReducedMotion) {
        handleScroll();
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;

        if (!isVisible) {
          cancelAnimationFrame(rafId);
          return;
        }

        if (!prefersReducedMotion && !document.hidden) {
          handleScroll();
          rafId = requestAnimationFrame(renderLoop);
        }
      },
      { threshold: 0 }
    );

    observer.observe(container);

    handleResize();

    if (!prefersReducedMotion) {
      handleScroll();

      window.addEventListener("scroll", handleScroll, {
        passive: true,
      });

      rafId = requestAnimationFrame(renderLoop);
    }

    window.addEventListener("resize", handleResize);
    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      isDisposed = true;

      cancelAnimationFrame(rafId);
      observer.disconnect();

      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
        img.src = "";
      });

      imagesRef.current = [];
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[300vh] sm:h-[420vh] bg-transparent"
    >
      <div className="sticky top-0 h-screen h-dvh w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          aria-label="Animated portfolio background"
          className="absolute inset-0 block h-full w-full opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-[#09090b]/40" />

        <Overlay containerRef={containerRef} />

        {loadedPercent < 100 && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute bottom-5 right-3 sm:right-5 text-[10px] sm:text-[11px] font-mono text-zinc-300 glass-card px-3 py-1.5 rounded-full"
          >
            Loading scene {loadedPercent}%
          </div>
        )}
      </div>
    </div>
  );
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  img: HTMLImageElement
) {
  const cw = canvas.width;
  const ch = canvas.height;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  if (!iw || !ih) return;

  const scale = Math.max(cw / iw, ch / ih);

  const nw = iw * scale;
  const nh = ih * scale;

  const cx = (cw - nw) * 0.5;
  const cy = (ch - nh) * 0.5;

  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, cx, cy, nw, nh);
}
