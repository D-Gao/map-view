import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const random = (min: number, max: number) => Math.random() * (max - min) + min;

export const getDeviceCapabilities = () => {
  if (typeof window === 'undefined') return { supported: false };

  const canvas = document.createElement('canvas');
  const gl = (canvas.getContext('webgl') ||
    canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;

  if (!gl) return { supported: false };

  const highp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
  const supportsHighp = !!highp && highp.precision > 0;
  const maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;

  // Logic: If texture size is 4096 or less, or no highp, it's a legacy/low-end device
  const isLowPower = maxTextureSize <= 4096 || !supportsHighp;

  return {
    supported: true,
    precision: supportsHighp ? ('highp' as const) : ('mediump' as const),
    powerPreference: isLowPower ? ('low-power' as const) : ('high-performance' as const), // DYNAMIC
    shadowRes: isLowPower ? 1024 : 4096,
    antialias: !isLowPower,
  };
};
