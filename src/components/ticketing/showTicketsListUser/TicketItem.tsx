import { Ticket } from "@/queries/ticketing/useTicketingData";
import { ProfileCircle } from "iconsax-react";
import type { FC } from "react";
import { showNameOfUser } from "../lib/showNameOfUser";
import { cn } from "@/lib/utils";

interface TicketItemProps {
  className?: string;
  data?: Ticket;
}

const TicketItem: FC<TicketItemProps> = ({ className, data }) => {
  return (
    <div
      className={cn(
        "w-full flex flex-row gap-2 p-2 cursor-pointer ",
        className
      )}
    >
      <ProfileCircle size={"2rem"} color="#000" />
      <div className="flex flex-col">
        <span className="text-black text-base font-semibold">
          {showNameOfUser(data?.creator)}
        </span>
        <span className="text-black/50 text-xs font-normal">{data?.title}</span>
      </div>
    </div>
  );
};
export default TicketItem;
