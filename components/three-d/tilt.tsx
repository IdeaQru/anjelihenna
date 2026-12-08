"use client";

// Gaya 21st.dev "Tilt Card" / "BeUI Tilt Card" / "Standard Card":
// kartu 3D yang mengikuti kursor (perspective + rotateX/Y + glare), dibuat dengan Framer Motion.
import type { ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

type TiltProps = {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  variants?: Variants;
  max?: number;
  glare?: boolean;
  lift?: number;
};

export function Tilt({
  children,
  className = "",
  wrapperClassName = "",
  variants,
  max = 12,
  glare = true,
  lift = 1.02,
}: TiltProps) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 180, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 180, damping: 18, mass: 0.4 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const gx = useTransform(sx, [0, 1], [0, 100]);
  const gy = useTransform(sy, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.45), rgba(255,255,255,0) 55%)`;

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const leave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      variants={variants}
      style={{ perspective: 1100 }}
      className={wrapperClassName}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={reduce ? undefined : { scale: lift }}
        className={`group relative h-full ${className}`}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
          />
        )}
      </motion.div>
    </motion.div>
  );
}

// Lapisan yang "mengambang" di depan kartu (translateZ)
export function TiltLayer({
  z = 40,
  className = "",
  children,
}: {
  z?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div style={{ transform: `translateZ(${z}px)` }} className={className}>
      {children}
    </div>
  );
}
