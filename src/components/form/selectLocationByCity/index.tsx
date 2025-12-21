
'use client'
import useResponsive from "@/lib/useResponsive";
import CityBoundMapDesktop from "./CityBoundMapDesktop";
import CityBoundMapMobile from "./CityBoundMapMobile";
import { CityBoundMapProps } from "./type";

export default function CityBoundMap(props: CityBoundMapProps) {
  const { isDesktop } = useResponsive();

  if (isDesktop) return <CityBoundMapDesktop {...props} />;
  return <CityBoundMapMobile {...props} />;
}
