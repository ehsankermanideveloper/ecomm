
import { headers } from "next/headers";
import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";


export default function Header() {
  const pathname =
    headers().get("x-pathname") || ""; // یا prop از layout

  if (pathname.includes("/landing/seller")) {
    return null;
  }

  return (
    <>
  
      <DesktopHeader  />
      <MobileHeader pathname={pathname} />
    </>
  );
}
