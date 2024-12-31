'use client'
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  CreateMessageRequestType,
  useMessages,
  useTicketingData,
} from "@/queries/ticketing/useTicketingData";

import { Send } from "iconsax-react";
import { useEffect, type FC } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useTicketId } from "../lib/useTicketId";


interface InputProps {
  onSuccess?: () => void;
  className?: string;
}

const Input: FC<InputProps> = ({ onSuccess, className }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateMessageRequestType>();
  const { ticketId } = useTicketId();

  const { createMessage } = useMessages(ticketId);

  const onSubmit: SubmitHandler<CreateMessageRequestType> = (data) => {
    createMessage.mutate(data);
  };

  useEffect(() => {
    if (createMessage?.isSuccess) {
      reset();
      if (onSuccess) onSuccess();
    }
  }, [createMessage?.isSuccess]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("", className)}>
      <Textarea
        className="bg-white"
        {...register("message", {
          required: "Message is required",
        })}
        placeholder="Type your message here."
      />
      <Button disabled={createMessage?.isPending} type="submit">
        <Send />
      </Button>
    </form>
  );
};
export default Input;
