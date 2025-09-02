// utils/useShadow.ts
// Hookless utility to avoid react-hooks/exhaustive-deps & order violations.
// Same presets as before; import and spread into style props as needed.

export const shadowPresets = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 4,
  },
} as const;

export type ShadowPreset = keyof typeof shadowPresets;

/**
 * getShadow
 * Returns a stable style object for a given preset.
 * Usage: <View style={getShadow('medium')} />
 */
export function getShadow(preset: ShadowPreset = 'small') {
  return shadowPresets[preset];
}

// Backwards compatibility - hookless version of useShadow
function useShadow(options?: {
  elevation?: number;
  shadowColor?: string;
  shadowOpacity?: number;
  shadowRadius?: number;
  shadowOffset?: { width: number; height: number };
}) {
  const {
    elevation = 5,
    shadowColor = '#000',
    shadowOpacity = 0.1,
    shadowRadius = 3.84,
    shadowOffset = { width: 0, height: 2 },
  } = options || {};

  return {
    shadowColor,
    shadowOpacity,
    shadowRadius,
    shadowOffset,
    elevation,
  };
}

export default useShadow;
