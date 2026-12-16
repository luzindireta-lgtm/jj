import { CanvasTexture, Color, RepeatWrapping, SRGBColorSpace } from "three";

export interface RoomPalette {
  wood: string; woodLight: string; woodDark: string; metal: string; silver: string;
  black: string; amber: string; warm: string; fill: string; paper: string;
}

export function readRoomPalette(): RoomPalette {
  const css = getComputedStyle(document.documentElement);
  const read = (name: string) => css.getPropertyValue(`--room-${name}`).trim();
  return { wood: read("wood"), woodLight: read("wood-light"), woodDark: read("wood-dark"), metal: read("metal"), silver: read("silver"), black: read("black"), amber: read("amber"), warm: read("warm"), fill: read("fill"), paper: read("paper") };
}

// Deterministic fine-grain surface maps; no third-party runtime texture requests.
export function surfaceTexture(palette: RoomPalette, kind: "wood" | "metal") {
  const canvas = document.createElement("canvas");
  canvas.width = 1024; canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Texturas indisponíveis");
  const image = ctx.createImageData(canvas.width, canvas.height);
  const dark = new Color(kind === "wood" ? palette.woodDark : palette.metal).convertLinearToSRGB();
  const light = new Color(kind === "wood" ? palette.woodLight : palette.silver).convertLinearToSRGB();
  let seed = 731;
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      seed = (seed * 16807) % 2147483647;
      const noise = seed / 2147483647;
      const warp = Math.sin(x / 108) * 9 + Math.sin(x / 47 + y / 103) * 3;
      const grain = Math.sin((y + warp) * 0.67) * 0.14 + Math.sin((y + warp) * 3.9) * 0.065;
      const t = kind === "wood" ? Math.max(0, Math.min(1, 0.43 + grain + noise * 0.18)) : 0.48 + Math.sin(y * 4.1) * 0.07 + noise * 0.09;
      const i = (y * canvas.width + x) * 4;
      image.data[i] = (dark.r + (light.r - dark.r) * t) * 255;
      image.data[i + 1] = (dark.g + (light.g - dark.g) * t) * 255;
      image.data[i + 2] = (dark.b + (light.b - dark.b) * t) * 255;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}