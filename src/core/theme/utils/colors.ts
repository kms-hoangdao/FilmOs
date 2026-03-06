const toHex = (value: number): string => {
  const hex = value.toString(16);
  return hex.length === 1 ? "0" + hex : hex;
};

export function rgba(hex: string, alpha: number): string {
  const cleanHex = hex.replace("#", "");
  
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  
  const clampedAlpha = Math.max(0, Math.min(1, alpha));
  
  return `rgba(${r}, ${g}, ${b}, ${clampedAlpha})`;
}

export function lighten(hex: string, amount: number): string {
  const cleanHex = hex.replace("#", "");
  
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  
  const clampedAmount = Math.max(0, Math.min(1, amount));
  
  const newR = Math.round(r + (255 - r) * clampedAmount);
  const newG = Math.round(g + (255 - g) * clampedAmount);
  const newB = Math.round(b + (255 - b) * clampedAmount);
  
  return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
}

export function darken(hex: string, amount: number): string {
  const cleanHex = hex.replace("#", "");
  
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  
  const clampedAmount = Math.max(0, Math.min(1, amount));
  
  const newR = Math.round(r * (1 - clampedAmount));
  const newG = Math.round(g * (1 - clampedAmount));
  const newB = Math.round(b * (1 - clampedAmount));
  
  return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
}
