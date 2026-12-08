import type { Variants } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease } },
};

// Reveal 3D: panel "terangkat" dari bidang miring ke depan
export const rise3d: Variants = {
  hidden: { opacity: 0, y: 50, rotateX: -28, transformPerspective: 1000 },
  show: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000, transition: { duration: 0.8, ease } },
};

// Reveal 3D: berayun masuk dari samping seperti pintu
export const swing3d: Variants = {
  hidden: { opacity: 0, x: -40, rotateY: -40, transformPerspective: 900 },
  show: { opacity: 1, x: 0, rotateY: 0, transformPerspective: 900, transition: { duration: 0.75, ease } },
};

export const letter3d: Variants = {
  hidden: { opacity: 0, y: 60, rotateX: -90, transformPerspective: 600 },
  show: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 600, transition: { duration: 0.7, ease } },
};

export const stagger = (delay = 0.12): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: delay, delayChildren: 0.05 } },
});

export const viewport = { once: true, amount: 0.2 } as const;
