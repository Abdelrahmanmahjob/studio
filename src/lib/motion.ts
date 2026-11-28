export const motion = {
  duration: {
    fast: 0.16,
    normal: 0.32,
    slow: 0.7,
  },
  ease: {
    standard: [0.2, 0.65, 0.3, 1] as const,
  },
} as const;
