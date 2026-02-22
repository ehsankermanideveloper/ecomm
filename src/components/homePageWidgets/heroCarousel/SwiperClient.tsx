"use client";
import { Swiper, SwiperSlide } from "swiper/react";

export function SwiperClient({ children }: { children: React.ReactNode }) {
  return <Swiper>{children}</Swiper>;
}
