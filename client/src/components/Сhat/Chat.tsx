import { Input } from "../ui/input";
import { getComplaintsMessages } from "@/redux/complaints/complaintsSlice";
import {
  ArrowUpIcon,
  MessageCircleDashedIcon,
  XIcon,

} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import useDragDrop from "@/hooks/useDragDrop";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { createComplaintMessage } from "@/redux/complaints/complaintsSlice";
import { closeChat } from "@/redux/complaints/complaintsSlice";
import { UserRole } from "@/redux/user/types";


type props = {
  hideMessageWindow:()=>void
}
export function MessageScrollerDemo({ hideMessageWindow }:props) {

  const dispatch = useAppDispatch();
  const { messages, complaintID, email , type } = useAppSelector((s) => s.complaints);
  const { user } = useAppSelector((s) => s.user);
  const [message, setMessage] = useState('');
  const msgData = type? messages[complaintID]?.[type] ?? [] :[]

  const close = () => dispatch(closeChat());
  const { onMouseDown } = useDragDrop()


  const sendMessage = () => {

    if (!user || message.trim() == "" || type == null) return

    dispatch(createComplaintMessage({
      message,
      complaintID,
      userID: user?.id,
      date: Date.now(),
      isAdmin: user.role == UserRole.ADMIN,
      type,
    }))

    setMessage('')
  }


  const mesageItem = useMemo(() => {
    return msgData.map((m, index) => {

      return (
        <MessageScrollerItem key={index} scrollAnchor className={`w-1/2 h-auto p-2  ${m.isAdmin && user?.role === UserRole.ADMIN ? 'self-end' : 'self-start'}  `} >
          <div className={`p-3 w-full whitespace-pre-wrap wrap-anywhere ${m.isAdmin ? 'bg-cyan-500' : 'bg-emerald-500'} rounded-2xl`}>
            {m.message}
          </div>
        </MessageScrollerItem>
      )
    })
  }, [messages, complaintID])





  useEffect(() => {
    if (!user) return
    dispatch(getComplaintsMessages(complaintID));
  }, [user, complaintID,type])



  return (
    <MessageScrollerProvider>
      <div className="fixed z-10 bottom-2 right-10 flex flex-col gap-4" onPointerDown={onMouseDown}  >
        <Card className="mx-auto h-140 w-full max-w-sm gap-0">
          <CardHeader className="flex items-center justify-between">
            <div className="p-1">
              <CardTitle>Complaint # {complaintID}</CardTitle>
              <CardDescription>{email}</CardDescription>
            </div>
            <div className="flex gap-1">
              <Button type="button" variant="ghost" size="icon" onClick={hideMessageWindow}>
                <ChevronDown />
              </Button>
              <Button type="button" variant="ghost" size="icon" aria-label="Close chat" onClick={close}>
                <XIcon />
              </Button>

            </div>

          </CardHeader>
          <CardContent className="flex-1 overflow-hidden p-0">
            {msgData.length === 0 ? (
              <Empty className="h-full">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <MessageCircleDashedIcon />
                  </EmptyMedia>
                  <EmptyTitle>No messages</EmptyTitle>
                </EmptyHeader>
              </Empty>
            ) : (
              <MessageScroller>
                <MessageScrollerViewport className="message" >
                  <MessageScrollerContent

                    className="p-(--card-spacing) "
                  >
                    {mesageItem}
                  </MessageScrollerContent >
                </MessageScrollerViewport>
                <MessageScrollerButton />
              </MessageScroller>
            )}
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <div className="container flex gap-1"><Input value={message}
              placeholder="message..."
              onChange={(e) => setMessage(e.target.value)} /><Button onClick={sendMessage}>  <ArrowUpIcon /></Button></div>
          </CardFooter>
        </Card>

      </div>
    </MessageScrollerProvider>
  )
}
