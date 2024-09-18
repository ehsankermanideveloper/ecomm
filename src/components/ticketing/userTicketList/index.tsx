import type { FC } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../../ui/resizable";
import ShowTicket from "../ShowTicket";

import UserInfo from "../userInfo";
import TicketsList from "../showTicketsListUser";


interface AdminTicketsListProps {}

const AdminTicketsList: FC<AdminTicketsListProps> = ({}) => {
  return (
    <>
      <ResizablePanelGroup
        direction="horizontal"
        className="w-full rounded-lg border md:min-w-[450px]"
      >
        <ResizablePanel defaultSize={15}>
          <TicketsList />
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={85}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={7} className="bg-primary-100">
              <UserInfo />
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={93} className="relative">
              <ShowTicket className="w-full h-full overflow-y-auto" />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </>
  );
};
export default AdminTicketsList;
