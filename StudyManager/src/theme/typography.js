// Study Manager - Typography (Manrope + Inter style)

export const typography = {
  sizes: {
    xs: 10,
    sm: 11,
    md: 13,
    base: 14,
    lg: 15,
    xl: 18,
    '2xl': 22,
    '3xl': 28,
    '4xl': 36,
  },
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
};

export const textStyles = {
  h1: {
    fontSize: typography.sizes['3xl'],
    fontWeight: typography.weights.bold,
    letterSpacing: typography.letterSpacing.tight,
  },
  h2: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.bold,
    letterSpacing: typography.letterSpacing.tight,
  },
  h3: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
  },
  body: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.regular,
  },
  bodySmall: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.regular,
  },
  label: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    letterSpacing: typography.letterSpacing.wider,
    textTransform: 'uppercase',
  },
  caption: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
  },
};
