"use client"
import { Input } from "../ui/input";
import { getComplaintsMessages } from "@/features/complaints/complaintsSlice";
import {
  ArrowUpIcon,
  MessageCircleDashedIcon,
  XIcon,

} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,

  CardContent,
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

import { useEffect, useMemo, useState } from "react";
import useDragDrop from "@/hooks/useDragDrop";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { createComplaintMessage } from "@/features/complaints/complaintsSlice";
import { closeChat } from "@/features/complaints/complaintsSlice";

// type props = {
//   id: number,
//   userEmail: string | undefined,
//   onClose: () => void,
// }

export function MessageScrollerDemo() {

  const dispatch = useAppDispatch();
  const { messages, complaintID, email } = useAppSelector((s) => s.complaints);
  const { user } = useAppSelector((s) => s.user);
  const [message, setMessage] = useState('')
  const msgData = Object.values(messages[complaintID]?.client ?? []);
  const close = () => dispatch(closeChat())
  const sendMessage = () => {

    if (!user || message.trim() == "") return

    dispatch(createComplaintMessage({
      message,
      complaintID,
      userID: user?.id,
      date: Date.now(),
      isAdmin: false
    }))

    setMessage('')
  }


  const mesageItem = useMemo(() => {
    return msgData.map((m, index) => {
      const messageId = `${m.userID}-${m.date}-${index}`;
      return (
        <MessageScrollerItem key={messageId} messageId={messageId} scrollAnchor className="w-1/2 self-end">
          <div className="p-2 bg-amber-50 rounded-2xl">{m.message}</div>
        </MessageScrollerItem>
      )
    })
  }, [messages, complaintID])


  const {dragElemRef,onMouseDown} = useDragDrop()

  useEffect(() => {
    if (!user) return
    dispatch(getComplaintsMessages(complaintID));
  }, [user, complaintID])



  return (
    <MessageScrollerProvider>
      <div className="fixed z-10 bottom-2 right-10 flex flex-col gap-4"  onPointerDown={onMouseDown}  >
        <Card className="mx-auto h-140 w-full max-w-sm gap-0">
          <CardHeader className="flex items-center justify-between">
            <div >
              <CardTitle>Complaint # {complaintID}</CardTitle>
              <CardDescription>{email}</CardDescription>
            </div>
            <Button type="button" variant="ghost" size="icon" aria-label="Close chat" onClick={close}>
              <XIcon />
            </Button>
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
