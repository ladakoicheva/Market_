import { io } from "socket.io-client";
import { UserRole } from "../redux/user/types";
import { baseUrl } from "../config";
import type { AppDispatch, RootState } from "../redux/store";
import type { userI } from "../redux/user/types";
import { updateCreateComplaint } from "../redux/complaints/complaintsSlice";
import type { complaint } from "../api/types";
import { updateStatusChange } from "../redux/complaints/complaintsSlice";
import type { ComplaintMessagesPayload, ComplaintStatusUpdate } from "@/redux/complaints/types";
import { updateMessages } from "../redux/complaints/complaintsSlice";

export const socketConnection = (getState: () => RootState, dispatch: AppDispatch, user: userI) => {

  const socket = io(baseUrl)

  socket.on('connect', () => {
    if (user.role === UserRole.ADMIN) socket.emit('connectAdmin', user.id);
    console.log('connected')
  })

  socket.on('sendAllAdminsComplaint', (message: complaint) => {
    dispatch(updateCreateComplaint(message));
    console.log('accepted and sent  message to admin ')
  })

  socket.on('sendAdminsMessage', (message: ComplaintMessagesPayload) => {
  
    dispatch(updateMessages(message));
    
  })

  socket.on('sendClientMessage', (message: ComplaintMessagesPayload) => {
    
    dispatch(updateMessages(message));
  })



  socket.on('sendStatusChange', (message: ComplaintStatusUpdate) => {
    
    dispatch(updateStatusChange(message))
  })

  socket.on('connect_error', (error) => {
    console.error('Ошибка подключения сокета:', error.message);
  });

  return socket

}

// const sendAdminsMessage = sendAllAdmins('sendAdminsMessage')
// const sendClientMessage = sendOneUser('sendClientMessage')