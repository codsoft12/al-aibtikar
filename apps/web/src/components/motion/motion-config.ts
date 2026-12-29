import type { Transition, Variants } from 'framer-motion';

export const motionEase = [0.22, 1, 0.36, 1] as const;

export const motionTiming = {
  fast: 0.28,
  base: 0.55,
  slow: 0.8,
  stagger: 0.08,
} as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const slideVariants = {
  left: { hidden: { opacity: 0, x: -36 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 36 }, visible: { opacity: 1, x: 0 } },
  down: { hidden: { opacity: 0, y: -24 }, visible: { opacity: 1, y: 0 } },
} satisfies Record<string, Variants>;

export const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: motionTiming.stagger, delayChildren: 0.08 } },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export const revealTransition: Transition = {
  duration: motionTiming.base,
  ease: motionEase,
};

export const slowTransition: Transition = {
  duration: motionTiming.slow,
  ease: motionEase,
};
