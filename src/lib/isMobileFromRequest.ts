import { headers } from "next/headers";

export function isMobileFromRequest(): boolean {
  const ua = headers().get("user-agent") ?? "";

  // simple + practical mobile detection
  return /Mobi|Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(ua);
}