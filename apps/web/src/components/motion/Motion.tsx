import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

import {
  itemVariants,
  motionEase,
  motionTiming,
  revealTransition,
  revealVariants,
  slideVariants,
  slowTransition,
  staggerVariants,
} from '@/components/motion/motion-config';

type Direction = 'up' | 'down' | 'left' | 'right';

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'animate' | 'transition'> {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  amount?: number;
}

export function Reveal({
  children,
  delay = 0,
  direction = 'up',
  amount = 0.18,
  ...props
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const variants =
    direction === 'up' ? revealVariants : slideVariants[direction === 'down' ? 'down' : direction];
  return (
    <motion.div
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={variants}
      transition={{ ...revealTransition, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className, ...props }: HTMLMotionProps<'div'>) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={staggerVariants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, ...props }: HTMLMotionProps<'div'>) {
  return (
    <motion.div
      className={className}
      variants={itemVariants}
      transition={revealTransition}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({ children, className }: { children: string; className?: string }) {
  const reduceMotion = useReducedMotion();
  const words = children.trim().split(/\s+/);
  return (
    <motion.span
      className={className}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={staggerVariants}
      aria-label={children}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="me-[0.24em] inline-block"
          variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: motionTiming.base, ease: motionEase }}
          aria-hidden="true"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  const revealProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        whileInView: { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
      };
  return (
    <motion.div
      className={className}
      {...revealProps}
      viewport={{ once: true, amount: 0.16 }}
      transition={slowTransition}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={revealTransition}
    >
      {children}
    </motion.div>
  );
}

export function MotionButton({ children, className, ...props }: HTMLMotionProps<'button'>) {
  return (
    <motion.button
      className={className}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: motionTiming.fast, ease: motionEase }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: motionTiming.base, ease: motionEase }}
    >
      {value}
      {suffix}
    </motion.span>
  );
}
