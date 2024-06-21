import type { FC, ReactNode } from "react";

interface pageProps {
  children: ReactNode;
}

const page: FC<pageProps> = ({ children }) => {
  return <>{children}</>;
};
export default page;