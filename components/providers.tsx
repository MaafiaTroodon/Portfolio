"use client";

import { MotionConfig } from "framer-motion";
import { useEffect } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  // Tells the failsafe in app/layout.tsx that the scripts arrived, however late.
  useEffect(() => {
    (window as Window & { __awake?: boolean }).__awake = true;
    document.getElementById("show-all")?.remove();
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
