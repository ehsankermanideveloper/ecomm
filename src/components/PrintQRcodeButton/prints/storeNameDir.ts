const LTR_LETTER = /[A-Za-z]/;
const RTL_LETTER = /[\u0590-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

/** Resolves print direction from the first strong letter in the store name. */
export function getStoreNamePrintDir(name: string): "rtl" | "ltr" {
  const trimmed = name.trim();
  for (const char of trimmed) {
    if (LTR_LETTER.test(char)) return "ltr";
    if (RTL_LETTER.test(char)) return "rtl";
  }
  return "rtl";
}

/** OpenType features required for connected Persian/Arabic glyphs in print capture. */
export const PRINT_ARABIC_FONT_FEATURES =
  '"liga" 1, "calt" 1, "rlig" 1, "ccmp" 1';
