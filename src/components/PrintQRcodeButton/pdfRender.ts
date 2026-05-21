import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import {
  FONT_FAMILY_PRINT_CAPTURE,
  ensurePrintCaptureFontFacesIn,
  loadPrintCaptureFonts,
} from "./printCaptureFonts";
import { applyTextRasterToPrintRoot } from "./applyTextRasterToPrintRoot";
import {
  getStoreNamePrintDir,
  PRINT_ARABIC_FONT_FEATURES,
} from "./prints/storeNameDir";

/** A6 portrait — must match the print canvas size used by `PrintQRCode`. */
const PDF_WIDTH_MM = 148;
const PDF_HEIGHT_MM = 210;

const MIN_CAPTURE_SCALE = 2;
const MAX_CAPTURE_SCALE = 3;
const PRINT_CANVAS_BACKGROUND = "#3C44FF";
const FONT_SETTLE_MS = 350;
const PRINT_FOCUS_RETURN_MS = 2_000;
const PRINT_HARD_TIMEOUT_MS = 120_000;

function showOffScreen(el: HTMLElement): () => void {
  el.classList.remove("hidden");
  el.classList.add("flex");
  Object.assign(el.style, {
    position: "fixed",
    left: "-10000px",
    top: "0",
    opacity: "1",
    visibility: "visible",
    pointerEvents: "none",
    zIndex: "-1",
  });

  return () => {
    el.style.cssText = "";
    el.classList.remove("flex");
    el.classList.add("hidden");
  };
}

function waitForNextFrame(): Promise<void> {
  return new Promise((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function waitForImages(root: HTMLElement): Promise<void> {
  const images = Array.from(root.querySelectorAll("img"));
  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        })
    )
  ).then(() => undefined);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function getCaptureScale(): number {
  return clamp(
    window.devicePixelRatio || MIN_CAPTURE_SCALE,
    MIN_CAPTURE_SCALE,
    MAX_CAPTURE_SCALE
  );
}

function applyPrintCaptureFontsToClone(clonedDoc: Document): void {
  ensurePrintCaptureFontFacesIn(clonedDoc);

  const root = clonedDoc.querySelector("[data-print-qr-root]");
  if (!(root instanceof HTMLElement)) return;

  root.style.overflow = "visible";
  root.style.fontFamily = FONT_FAMILY_PRINT_CAPTURE;

  const logoHost = root.querySelector<HTMLElement>("[data-print-logo]");
  if (logoHost) {
    logoHost.style.overflow = "visible";
    logoHost.style.height = "49px";
    logoHost.style.width = "152px";
    const logoSvg = logoHost.querySelector("svg");
    if (logoSvg instanceof SVGSVGElement) {
      logoSvg.setAttribute("width", "152");
      logoSvg.setAttribute("height", "49");
      logoSvg.style.display = "block";
      logoSvg.style.width = "152px";
      logoSvg.style.height = "49px";
      logoSvg.style.overflow = "visible";
    }
  }

  root.querySelectorAll<HTMLElement>("*").forEach((node) => {
    node.style.fontFamily = FONT_FAMILY_PRINT_CAPTURE;
    node.style.fontStretch = "normal";
  });

  root.querySelectorAll<HTMLElement>("[data-print-capture-text]").forEach((node) => {
    node.style.fontFeatureSettings = PRINT_ARABIC_FONT_FEATURES;
    node.style.fontVariantLigatures = "common-ligatures contextual";
    node.style.textRendering = "optimizeLegibility";
  });

  root
    .querySelectorAll<HTMLElement>("[data-print-capture-badge]")
    .forEach((node) => {
      const height = node.dataset.printBadgeHeight;
      if (!height) return;

      node.style.display = "inline-flex";
      node.style.alignItems = "center";
      node.style.justifyContent = "center";
      node.style.boxSizing = "border-box";
      node.style.height = `${height}px`;
      node.style.paddingTop = "0";
      node.style.paddingBottom = "0";
      node.style.lineHeight = "normal";
      node.style.transform = "none";

      const labelImg = node.querySelector("img");
      if (labelImg instanceof HTMLImageElement) {
        labelImg.style.display = "block";
        labelImg.style.margin = "0";
      }
    });

  const linkBlock = root.querySelector<HTMLElement>("[data-print-store-link-block]");
  if (linkBlock) {
    linkBlock.style.display = "flex";
    linkBlock.style.flexDirection = "column";
    linkBlock.style.alignItems = "center";
    linkBlock.style.gap = "8px";
  }

  root.querySelectorAll<HTMLElement>("[data-print-mixed-text]").forEach((node) => {
    node.removeAttribute("dir");
    node.style.unicodeBidi = "isolate";
    node.style.direction = "";

    const bdi = node.querySelector("bdi");
    if (bdi instanceof HTMLElement) {
      const raw = bdi.textContent?.trim() ?? "";
      bdi.setAttribute("dir", getStoreNamePrintDir(raw));
      bdi.style.display = "block";
      bdi.style.width = "100%";
      bdi.style.textAlign = "center";
      bdi.style.fontFeatureSettings = PRINT_ARABIC_FONT_FEATURES;
      bdi.style.fontVariantLigatures = "common-ligatures contextual";
    }
  });
}

export async function renderQrPdf(el: HTMLElement): Promise<jsPDF> {
  const restoreOffScreen = showOffScreen(el);
  const restoreRasterFns: Array<() => void> = [];

  try {
    await waitForNextFrame();
    await loadPrintCaptureFonts();
    await waitForNextFrame();
    await delay(FONT_SETTLE_MS);

    restoreRasterFns.push(...applyTextRasterToPrintRoot(el));
    await waitForNextFrame();
    await waitForImages(el);

    const canvas = await html2canvas(el, {
      scale: getCaptureScale(),
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: PRINT_CANVAS_BACKGROUND,
      onclone: applyPrintCaptureFontsToClone,
    });

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: [PDF_WIDTH_MM, PDF_HEIGHT_MM],
    });
    pdf.addImage(
      canvas.toDataURL("image/png"),
      "PNG",
      0,
      0,
      PDF_WIDTH_MM,
      PDF_HEIGHT_MM
    );

    return pdf;
  } finally {
    restoreRasterFns.reverse().forEach((restore) => restore());
    restoreOffScreen();
  }
}

export function buildPdfFilename(storeName?: string): string {
  const slug =
    storeName
      ?.replace(/[/\\?%*:|"<>]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 48) || "store";
  return `qr-code-${slug}.pdf`;
}

function createHiddenIframe(src: string): HTMLIFrameElement {
  const iframe = document.createElement("iframe");
  Object.assign(iframe.style, {
    position: "fixed",
    right: "0",
    bottom: "0",
    width: "0",
    height: "0",
    border: "0",
  });
  iframe.setAttribute("aria-hidden", "true");
  iframe.src = src;
  return iframe;
}

export function printPdfInHiddenIframe(pdf: jsPDF): void {
  pdf.autoPrint();
  const blobUrl = URL.createObjectURL(pdf.output("blob"));
  const iframe = createHiddenIframe(blobUrl);

  const cleanup = () => {
    URL.revokeObjectURL(blobUrl);
    iframe.remove();
  };

  iframe.onload = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } catch {
      // The OpenAction in the PDF will still trigger the print dialog.
    }
  };

  document.body.appendChild(iframe);

  const onFocus = () => {
    window.removeEventListener("focus", onFocus);
    window.setTimeout(cleanup, PRINT_FOCUS_RETURN_MS);
  };
  window.addEventListener("focus", onFocus);
  window.setTimeout(cleanup, PRINT_HARD_TIMEOUT_MS);
}
