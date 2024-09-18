import {
  AuthorTypeEnum,
  useMessages,
} from "@/queries/ticketing/useTicketingData";

import { useEffect, useRef, type FC } from "react";

import Input from "./Input";
import ShowTextMessage from "./ShowTextMessage";
import { cn } from "@/lib/utils";
import { useTicketId } from "../lib/useTicketId";

interface ShowTicketProps {
  className?: string;
}

const ShowTicket: FC<ShowTicketProps> = ({ className }) => {
  const layoutRef = useRef<HTMLDivElement>(null);
  const { ticketId } = useTicketId();
  const { messages } = useMessages(ticketId);
  

  useEffect(() => {
    if (layoutRef?.current) {
      layoutRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div
      className={cn(
        "flex flex-col h-[100vh] justify-between px-2 gap-1 relative",
        className
      )}
    >
      <div
        ref={layoutRef}
        className="flex flex-col h-full justify-end  overflow-y-auto gap-1 "
      >
        {messages &&
          messages.map((message) => (
            <ShowTextMessage
              message={message?.message}
              isMyMessage={message.authorType === AuthorTypeEnum.SUPPORTER}
            />
          ))}
      </div>

      <div className="sticky bottom-0 w-full">
        <Input className="flex flex-row justify-between w-full gap-2 items-center p-2" />
      </div>
    </div>
  );
};

export default ShowTicket;
