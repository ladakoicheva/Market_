import { useAppSelector } from "@/redux/hooks";
import {
  MessageScrollerItem,
  
} from "@/components/ui/message-scroller";
import { UserRole } from "@/redux/user/types";

type props = {
  isAdmin: boolean,
  text:string,
}

export default function MessageItem({isAdmin,text}:props) {
  const { user } = useAppSelector((s) => s.user);
  
  return (
     <MessageScrollerItem  scrollAnchor className={`w-1/2 h-auto p-2  ${isAdmin && user?.role === UserRole.ADMIN ? 'self-end' : 'self-start'}  `} >
          <div className={`p-3 w-full whitespace-pre-wrap wrap-anywhere ${isAdmin ? 'bg-cyan-500' : 'bg-emerald-500'} rounded-2xl`}>
            {text}
          </div>
        </MessageScrollerItem>
  )
}
