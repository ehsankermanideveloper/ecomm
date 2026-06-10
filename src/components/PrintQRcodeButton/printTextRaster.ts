import { FONT_FAMILY_PRINT_CAPTURE } from "./printCaptureFonts";

export interface RasterizedPrintText {
  dataUrl: string;
  width: number;
  height: number;
}

/** Draws a single line of text with the browser text shaper (connected Arabic). */
export function rasterizeTextForPrint(options: {
  text: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  dir: "rtl" | "ltr";
  fontFamily?: string;
  scale?: number;
  paddingX?: number;
}): RasterizedPrintText {
  const scale = options.scale ?? 2;
  const paddingX = options.paddingX ?? 4;
  const fontFamily = options.fontFamily ?? FONT_FAMILY_PRINT_CAPTURE;
  const font = `${options.fontWeight} ${options.fontSize}px ${fontFamily}`;

  const measureCanvas = document.createElement("canvas");
  const measureCtx = measureCanvas.getContext("2d");
  if (!measureCtx) {
    return { dataUrl: "", width: 0, height: 0 };
  }

  measureCtx.font = font;
  measureCtx.direction = options.dir === "rtl" ? "rtl" : "ltr";
  const textWidth = measureCtx.measureText(options.text).width;
  const width = Math.ceil(textWidth + paddingX * 2);
  const height = Math.ceil(options.fontSize * 1.35);

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return { dataUrl: "", width: 0, height: 0 };
  }

  ctx.scale(scale, scale);
  ctx.font = font;
  ctx.fillStyle = options.color;
  ctx.direction = options.dir === "rtl" ? "rtl" : "ltr";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(options.text, width / 2, height / 2);

  return {
    dataUrl: canvas.toDataURL("image/png"),
    width,
    height,
  };
}
