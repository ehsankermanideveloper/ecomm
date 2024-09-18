
import { cn } from "@/lib/utils";
import { type FC } from "react";

interface ShowTextMessageProps {
  isMyMessage?: boolean;
  message: string;
}

const ShowTextMessage: FC<ShowTextMessageProps> = ({
  isMyMessage,
  message,
}) => {
  return (
    <div
      className={cn(
        "flex flex-row w-full",
        isMyMessage ? "justify-end" : "justify-start"
      )}
    >
      <span
        className={cn(
          "flex flex-row flex-wrap p-2  rounded-xl",
          isMyMessage
            ? "rounded-br-none bg-slate-400"
            : "rounded-bl-none bg-orange-200"
        )}
      >
        {message}
      </span>
    </div>
  );
};

export default ShowTextMessage;
