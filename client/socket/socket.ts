import { io } from "socket.io-client";
import { UserRole } from "../src/features/user/types";
import { baseUrl } from "../src/config";
import type { AppDispatch, RootState } from "../src/redux/store";
import type { userI } from "../src/features/user/types";
import { updateCreateComplaint } from "../src/features/complaints/complaintsSlice";
import type { complaint } from "../src/api/types";
import { complaintStatusE } from "../src/api/types";
import { updateStatusChange } from "../src/features/complaints/complaintsSlice";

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

  socket.on('sendStatusChange', (message: { status: complaintStatusE, complaintID: number }) => {
    console.log(message)
    dispatch(updateStatusChange(message))
  })

  socket.on('connect_error', (error) => {
    console.error('Ошибка подключения сокета:', error.message);
  });

}