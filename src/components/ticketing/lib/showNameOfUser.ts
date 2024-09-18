import { TicketUser } from "@/queries/ticketing/useTicketingData";



export const showNameOfUser = (user:TicketUser) => {
    const nameOfUser = `${user?.firstName} ${user?.lastName}`;
  if (nameOfUser.length > 2) return nameOfUser;
  if (user?.email) return user.email;
  if (user?.phone) return user.phone;
  return 'loading...'
};