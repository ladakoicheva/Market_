import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { openChat } from '@/redux/complaints/complaintsSlice';
import type { AppDispatch } from '@/redux/store';
import { UserRole } from '@/redux/user/types';

const types = Object.values(UserRole) 

type props ={
  dispatch: AppDispatch,
  email: string,
  complaintID: number
}

export default function AdminActions({ dispatch, email, complaintID }:props) {

  return types.map((type) => <DropdownMenuItem
    key={type}
    onClick={() => dispatch(openChat({ complaintID, email, isOpen: true, type }))}>
    Chat {type}
  </DropdownMenuItem>
  )
}
