import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect, useState } from "react";
import { UserRole } from "@/redux/user/types";
import { complaintStatusE, type typeResponseBad } from "@/api/types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AppDispatch } from "@/redux/store";
import { socketConnection } from "./socket";
import type { userI } from "@/redux/user/types";
import type { RootState } from "@/redux/store";
import { Socket } from "socket.io-client";





export const socketConnectFromRedux = createAsyncThunk<
 any,
  userI,
  { dispatch: AppDispatch; rejectValue: typeResponseBad, state: RootState }
>(
  'user/connectSocket',
  async (user, { dispatch, rejectWithValue, getState }) => {
    const socket = socketConnection(getState, dispatch, user)
    return socket
  }

);
export const SocketComponent = () => {

  const complaints = useAppSelector(store => store.complaints)
  const user = useAppSelector(store => store.user.user)
  const dispatch = useAppDispatch()
  const [socket, setSocket] = useState<Socket|null>(null);



  const connectSocket = async (user: userI) => {
    const socket = await dispatch(socketConnectFromRedux(user))
    setSocket(socket.payload)
  }

  // const keys = Object.keys(complaints.messages);
  // if (keys.length === 0) return;
  useEffect(() => { // for connect
    if (socket) return; // работает тогда когда с сокетом уже есть конект 
    if (user === null) return;

    if (user.role === UserRole.ADMIN) connectSocket(user)

  
    const complaintsActive = complaints.complaints.filter(({ status }) => status === complaintStatusE.IN_PROGRESS || status === complaintStatusE.NEW)
    if (complaintsActive.length === 0) return;
    connectSocket(user)


  }, [complaints.complaints, user, socket])



 

  console.log(complaints);
  return null;
}


// coonect client with socket - if has one complain status (in process or new)


// client
// 1 create complain
// 2 send socket.    //?  хранить сокет объект редакс/контекст??         
// 3 beck - read message (add new complain in table and send new complain use socket return back ). ()
// 4 get message from socket to front and add this one to redux 



// Admin send ms client 


//1 send socket to back 
//2 back readMess/ userID  {text:'',id}
//3 back add message to the table 
//4 front get message from socket add to redux

