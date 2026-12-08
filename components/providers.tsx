"use client";

import { MotionConfig } from "framer-motion";

// reducedMotion="user" → menghormati prefers-reduced-motion di semua animasi
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
