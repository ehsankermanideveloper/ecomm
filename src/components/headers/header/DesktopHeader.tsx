
import HeadUp from "./HeadUp";
import { MegaMenu } from "@/components/megaMenu";
import useResponsive from "@/lib/useResponsive";

export default function DesktopHeader() {
//   const { isDesktop } = useResponsive();

//   if (!isDesktop) return null;

  return (
    <div className="hidden lg:flex flex-col">
        
      <HeadUp className="sticky  top-0 z-50 w-full border-b bg-white py-4" />
      <MegaMenu />
    </div>
  );
}
