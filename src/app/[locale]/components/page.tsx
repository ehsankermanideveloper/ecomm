import { Avatar } from "@/components/avatar";
import type { FC } from "react";

interface pageProps {}

const page: FC<pageProps> = ({}) => {
  return (
    <div className="flex items-center space-x-4">
      <h1>Avatar Component</h1>
     
      <Avatar
        src="https://github.com/shadcn.png"
        alt="User Avatar"
        size="xs"
        status="online"
        badge="left-top"
      />
      <Avatar
        src="https://github.com/shadcn.png"
        alt="User Avatar"
        size="sm"
        status="online"
        badge="left-bottom"
      />
      <Avatar
        src="https://github.com/shadcn.png"
        alt="User Avatar"
        size="md"
        status="offline"
        badge="right-bottom"
      />
      <Avatar
        src="https://github.com/shadcn.png"
        alt="User Avatar"
        size="lg"
        status="online"
        badge="right-top"
      />
      <Avatar
        src="https://github.com/shadcn.png"
        alt="User Avatar"
        size="xl"
        status="offline"
        badge="right-bottom"
      />
      <Avatar
        src="https://github.com/shadcn.png"
        alt="User Avatar"
        size="2xl"
        status="offline"
        badge="right-bottom"
      />
    </div>
  );
};
export default page;
