"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { ClientDemo } from "../lib/client-demo";

interface Props {
  demo: ClientDemo;
  title: string;
  /** Plays only while true, so one demo runs (and downloads) at a time. */
  active: boolean;
}

export function ClientDemoVideo({ demo, title, active }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const shouldPlay = active && !reduceMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) {
      // Rejects when autoplay is blocked or a pause interrupts loading; the
      // poster (or current frame) stays on screen either way.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  return (
    <video
      ref={videoRef}
      src={demo.video}
      poster={demo.poster}
      aria-label={`${title} demo video`}
      muted
      loop
      playsInline
      preload="none"
      // Top-anchored so the recorded site's nav bar is never cropped.
      className="size-full object-cover object-top"
    />
  );
}
