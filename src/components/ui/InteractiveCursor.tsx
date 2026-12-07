"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, input, select, textarea, summary, [role='button']";

export function InteractiveCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let frameId = 0;

    const stopLoop = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const hideVisuals = () => {
      isVisible = false;
      if (dotRef.current) {
        dotRef.current.style.opacity = "0";
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = "0";
      }
    };

    const updateVisuals = () => {
      if (
        document.hidden ||
        !isVisible ||
        reducedMotion.matches ||
        !finePointer.matches
      ) {
        frameId = 0;
        return;
      }

      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      if (dotRef.current) {
        const dotScale = isPressed ? 0.75 : isInteractive ? 1.25 : 1;
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      if (ringRef.current) {
        const ringScale = isPressed ? 0.85 : isInteractive ? 1.55 : 1;
        ringRef.current.style.opacity = isInteractive ? "0.95" : "0.65";
        ringRef.current.style.borderColor = isInteractive
          ? "rgba(37, 99, 235, 0.9)"
          : "rgba(96, 165, 250, 0.65)";
        ringRef.current.style.backgroundColor = isInteractive
          ? "rgba(37, 99, 235, 0.12)"
          : "transparent";
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      }

      frameId = window.requestAnimationFrame(updateVisuals);
    };

    const ensureLoop = () => {
      if (
        !frameId &&
        isVisible &&
        !document.hidden &&
        !reducedMotion.matches &&
        finePointer.matches
      ) {
        frameId = window.requestAnimationFrame(updateVisuals);
      }
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hideVisuals();
        stopLoop();
        return;
      }

      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
      }
      isVisible = true;

      const target = event.target as HTMLElement | null;
      isInteractive = Boolean(target && target.closest(INTERACTIVE_SELECTOR));
      ensureLoop();
    };

    const handleDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      isPressed = true;
      ensureLoop();
    };

    const handleUp = () => {
      isPressed = false;
    };

    const handleLeave = () => {
      hideVisuals();
      stopLoop();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        hideVisuals();
        stopLoop();
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stopLoop();
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] hidden overflow-hidden md:block"
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-7 w-7 rounded-full border border-[#60A5FA]/70 transition-colors duration-150 will-change-transform"
        style={{ opacity: 0 }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.65)] will-change-transform"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
